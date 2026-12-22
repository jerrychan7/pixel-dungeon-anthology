// 覆盖：[ClassArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/ClassArmor.java#upgrade,storeInBundle,restoreFromBundle,actions,execute,DR,isUpgradable,isIdentified,price)、[WarriorArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/WarriorArmor.java#special,doSpecial,doEquip)、[MageArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/MageArmor.java#special,doSpecial,doEquip)、[RogueArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/RogueArmor.java#special,doSpecial,doEquip)、[HuntressArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/HuntressArmor.java#special,doSpecial,doEquip)。

import type { ItemScene } from '@logic/testing/item-scene';
import type { ClassArmor as ClassArmorType } from './ClassArmor';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { Blindness } from '@logic/actors/buffs/Blindness';
import { Burning } from '@logic/actors/buffs/Burning';
import { Fury } from '@logic/actors/buffs/Fury';
import { Paralysis } from '@logic/actors/buffs/Paralysis';
import { Roots } from '@logic/actors/buffs/Roots';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { Item } from '@logic/items/Item';
import { answerQuestion } from '@logic/questions';
import { itemsArmor } from '@logic/register/items-armor';
import { openItemScene, putMob, TestMob } from '@logic/testing/item-scene';
import { registerStored } from '@logic/testing/register-stored';
import { finishWait } from '@logic/waits';
import { Bundle } from '@platform/Bundle';
import { ClassArmor } from './ClassArmor';
import { Bounce } from './glyphs/Bounce';
import { MailArmor } from './MailArmor';
import { WarriorArmor } from './WarriorArmor';
import { MageArmor } from './MageArmor';
import { RogueArmor } from './RogueArmor';
import { HuntressArmor } from './HuntressArmor';

let scene: ItemScene;

beforeEach(() => {
  scene = openItemScene();
  itemsArmor.register();
  scene.hero.HP = scene.hero.HT = 30;
});

const kinds = [
  [HeroClass.WARRIOR, WarriorArmor, 'HEROIC LEAP'],
  [HeroClass.MAGE, MageArmor, 'MOLTEN EARTH'],
  [HeroClass.ROGUE, RogueArmor, 'SMOKE BOMB'],
  [HeroClass.HUNTRESS, HuntressArmor, 'SPECTRAL BLADES'],
] as const;

describe('职业护甲', () => {
  test.each(kinds)('%s 的护甲沿用原护甲的力量要求、防御和刻印', (heroClass, Kind, action) => {
    scene.hero.heroClass = heroClass;
    const glyph = new Bounce();
    const old = new MailArmor().upgradeBy(2).inscribeWith(glyph);
    const made = ClassArmor.upgrade(scene.hero, old);
    expect(made).toBeInstanceOf(Kind);
    expect([made.STR, made.DR(), made.glyph, made.tier]).toEqual([11, 15, glyph, 6]);
    expect([made.special(), made.defaultAction]).toEqual([action, action]);
    expect([made.isUpgradable(), made.isIdentified(), made.price(), made.cursedKnown]).toEqual([
      false,
      true,
      0,
      true,
    ]);
  });

  test.each(kinds)('只有 %s 能穿', (heroClass, Kind) => {
    scene.hero.heroClass = heroClass === HeroClass.WARRIOR ? HeroClass.MAGE : HeroClass.WARRIOR;
    const armor = new Kind();
    armor.collect(scene.hero.belongings.backpack);
    expect(armor.doEquip(scene.hero)).toBe(false);
    expect(scene.hero.belongings.armor).toBeNull();
    scene.hero.heroClass = heroClass;
    expect(armor.doEquip(scene.hero)).toBe(true);
  });

  test('存档保留力量要求和防御', () => {
    registerStored(itemsArmor.stored());
    scene.hero.heroClass = HeroClass.MAGE;
    const made = ClassArmor.upgrade(scene.hero, new MailArmor().upgradeBy(3));
    const bundle = new Bundle();
    bundle.put('a', made);
    const loaded = Bundle.read(Bundle.write(bundle))?.get('a');
    if (!(loaded instanceof MageArmor)) {
      throw new Error('读回来的不是法袍。');
    }
    expect([loaded.STR, loaded.DR()]).toEqual([10, 15]);
  });

  test('生命不到 3 或者没穿时用不了技能', () => {
    const { hero } = scene;
    const armor = new MageArmor();
    const special = vi.spyOn(armor, 'doSpecial').mockImplementation(() => {});
    armor.execute(hero, 'MOLTEN EARTH');
    hero.belongings.armor = armor;
    hero.HP = 2;
    expect(armor.actions(hero)).not.toContain('MOLTEN EARTH');
    armor.execute(hero, 'MOLTEN EARTH');
    expect(special).not.toHaveBeenCalled();
    expect(scene.logs.map((log) => log.text)).toEqual([
      'You need to be wearing this armor to use its special power!',
      'Your health is too low!',
    ]);
    hero.HP = 3;
    expect(armor.actions(hero)).toContain('MOLTEN EARTH');
    armor.execute(hero, 'MOLTEN EARTH');
    expect(special).toHaveBeenCalledOnce();
  });
});

function wear(armor: ClassArmorType): void {
  scene.hero.belongings.armor = armor;
  armor.execute(scene.hero, armor.special());
}

function pickCell(cell: number | null): void {
  const question = scene.view.questions.at(-1);
  answerQuestion(question?.id ?? 0, cell === null ? null : { cell });
}

function finishEvents(): void {
  for (const event of scene.view.events.slice()) {
    if ('wait' in event && event.wait !== undefined) {
      finishWait(event.wait);
    }
  }
}

describe('战士的跳跃', () => {
  test('扣三分之一生命，落地后周围的角色麻痹', () => {
    const { hero, center } = scene;
    const near = putMob(new TestMob(), center + 4);
    const far = putMob(new TestMob(), center - 4);
    hero.HP = 29;
    const jump = vi.spyOn(hero.sprite, 'jump').mockImplementation((_from, _to, then) => {
      then();
    });
    const turns = vi.spyOn(hero, 'spendAndNext');
    wear(new WarriorArmor());
    pickCell(center + 4);
    expect(jump).toHaveBeenCalledWith(center, center + 3, expect.any(Function));
    expect([hero.HP, hero.pos]).toEqual([20, center + 3]);
    expect(near.buff(Paralysis)).not.toBeNull();
    expect(far.buff(Paralysis)).toBeNull();
    expect(turns).toHaveBeenCalledWith(1);
  });

  test.each([
    ['取消', null],
    ['选自己脚下', 0],
  ])('%s 时什么也不发生', (_, offset) => {
    wear(new WarriorArmor());
    pickCell(offset === null ? null : scene.center + offset);
    expect([scene.hero.HP, scene.hero.pos]).toEqual([30, scene.center]);
  });

  // 生命上限 30，狂怒的界线是它的 0.4，即 12。18 扣掉 6 正好是 12。
  test.each([
    [18, true],
    [19, false],
  ])('生命 %d 的狂战士跳完是否狂怒：%s', (hp, fury) => {
    scene.hero.subClass = HeroSubClass.BERSERKER;
    scene.hero.HP = hp;
    vi.spyOn(scene.hero.sprite, 'jump').mockImplementation(() => {});
    wear(new WarriorArmor());
    pickCell(scene.center + 2);
    expect(scene.hero.buff(Fury) !== null).toBe(fury);
  });
});

test('法师：看得见的怪物着火并定身，扣三分之一生命', () => {
  const mob = putMob(new TestMob(), scene.center + 3);
  const spent = vi.spyOn(scene.hero, 'spend');
  wear(new MageArmor());
  expect(mob.buff(Burning)).not.toBeNull();
  expect(mob.buff(Roots)).not.toBeNull();
  expect(scene.hero.HP).toBe(20);
  expect(spent).toHaveBeenCalledWith(1);
});

describe('盗贼的烟雾弹', () => {
  test('怪物失明并回到游荡，英雄瞬移过去', () => {
    const mob = putMob(new TestMob(), scene.center + 3);
    mob.state = mob.HUNTING;
    const turns = vi.spyOn(scene.hero, 'spendAndNext');
    wear(new RogueArmor());
    pickCell(scene.center - 5);
    expect(mob.buff(Blindness)).not.toBeNull();
    expect(mob.state).toBe(mob.WANDERING);
    expect([scene.hero.pos, scene.hero.HP]).toEqual([scene.center - 5, 20]);
    expect(turns).toHaveBeenCalledWith(1);
  });

  test('目标格上有角色时不发动', () => {
    putMob(new TestMob(), scene.center + 3);
    wear(new RogueArmor());
    pickCell(scene.center + 3);
    expect([scene.hero.pos, scene.hero.HP]).toEqual([scene.center, 30]);
    expect(scene.logs.map((log) => log.text)).toEqual([
      'You can only jump to an empty location in your field of view',
    ]);
  });
});

describe('女猎手的灵刃', () => {
  test('没有敌人时不扣生命', () => {
    wear(new HuntressArmor());
    expect(scene.hero.HP).toBe(30);
    expect(scene.logs.map((log) => log.text)).toEqual(['No enemies in sight']);
  });

  test('每个看得见的怪物挨一下，全部飞到以后才花时间', () => {
    const one = putMob(new TestMob(), scene.center + 3);
    const two = putMob(new TestMob(), scene.center - 3);
    const attack = vi.spyOn(scene.hero, 'attack').mockReturnValue(true);
    const turns = vi.spyOn(scene.hero, 'spendAndNext');
    Item.curUserOrNull = null;
    wear(new HuntressArmor());
    expect(scene.hero.HP).toBe(20);
    expect(turns).not.toHaveBeenCalled();
    finishEvents();
    expect(attack.mock.calls.map(([mob]) => mob)).toEqual([one, two]);
    expect(turns).toHaveBeenCalledOnce();
  });
});
