// 覆盖：[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#actions,doUnequip,collect,charge,power,identify,status,upgrade,updateLevel,wandUsed,random,storeInBundle,restoreFromBundle,zapper,Charger,act,delay)、[WandOfMagicMissile.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfMagicMissile.java#actions,execute,itemSelector)。

import { beforeEach, describe, expect, test, vi } from 'vitest';
import type { ItemScene } from '@logic/testing/item-scene';
import { Buff } from '@logic/actors/buffs/Buff';
import { Invisibility } from '@logic/actors/buffs/Invisibility';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { itemRef } from '@logic/item-refs';
import { RingOfPower } from '@logic/items/rings/RingOfPower';
import { Charger } from '@logic/items/wands/Wand';
import { WandOfMagicMissile } from '@logic/items/wands/WandOfMagicMissile';
import { WandOfSlowness } from '@logic/items/wands/WandOfSlowness';
import { answerQuestion } from '@logic/questions';
import { aim, openMagicScene, zap } from '@logic/testing/magic-scene';
import { Bundle } from '@platform/Bundle';

let scene: ItemScene;

beforeEach(() => {
  scene = openMagicScene();
});

function carried<T extends WandOfSlowness | WandOfMagicMissile>(wand: T): T {
  wand.collect(scene.hero.belongings.backpack);
  return wand;
}

function charger(): Charger {
  const buff = scene.hero.buff(Charger);
  if (buff === null) {
    throw new Error('没有在充能。');
  }
  return buff;
}

const texts = (): string[] => scene.logs.map((log) => log.text);

describe('充能', () => {
  test('进背包就开始充能，非法师每 40 回合一次，充满为止', () => {
    scene.hero.heroClass = HeroClass.WARRIOR;
    const wand = carried(new WandOfSlowness());
    expect(charger().cooldown()).toBe(40);

    wand.curCharges = 0;
    charger().act();
    charger().act();
    charger().act();
    expect(wand.curCharges).toBe(2);
    expect(charger().cooldown()).toBe(160);
  });

  test('法师按等级加快', () => {
    scene.hero.heroClass = HeroClass.MAGE;
    const wand = new WandOfSlowness();
    wand.setLevel(3);
    carried(wand);
    expect(charger().cooldown()).toBe(20);
  });

  test('停止充能以后状态摘掉', () => {
    const wand = carried(new WandOfSlowness());
    wand.stopCharging();
    expect(scene.hero.buff(Charger)).toBeNull();
  });

  test('升级加上限和一格充能，上限最多 9', () => {
    const wand = new WandOfSlowness();
    wand.curCharges = 0;
    wand.upgrade();
    expect([wand.curCharges, wand.maxCharges]).toEqual([1, 3]);
    for (let i = 0; i < 10; i += 1) {
      wand.upgrade();
    }
    expect(wand.maxCharges).toBe(9);
  });

  test('力量之戒加强度，减到最低是 0；没在充能时不算', () => {
    const wand = new WandOfSlowness();
    wand.upgrade();
    const ring = new RingOfPower();
    ring.upgrade();
    ring.upgrade();
    ring.collect(scene.hero.belongings.backpack);
    ring.doEquip(scene.hero);

    expect(wand.power()).toBe(1);
    carried(wand);
    expect(wand.power()).toBe(3);
  });

  test('降级的力量之戒不会让强度变成负数', () => {
    const wand = carried(new WandOfSlowness());
    const ring = new RingOfPower();
    ring.degradeBy(3);
    ring.collect(scene.hero.belongings.backpack);
    ring.doEquip(scene.hero);
    expect(wand.power()).toBe(0);
  });
});

describe('施放', () => {
  test('动作里只有法师能装备；充能用完并且知道次数时没有 ZAP', () => {
    const wand = carried(new WandOfSlowness());
    scene.hero.heroClass = HeroClass.WARRIOR;
    expect(wand.actions(scene.hero)).not.toContain('EQUIP');
    scene.hero.heroClass = HeroClass.MAGE;
    expect(wand.actions(scene.hero)).toContain('EQUIP');

    wand.curCharges = 0;
    expect(wand.actions(scene.hero)).toContain('ZAP');
    wand.identify();
    expect(wand.actions(scene.hero)).not.toContain('ZAP');
  });

  test('取消选格子：什么也不发生', () => {
    const wand = new WandOfSlowness();
    aim(scene, wand, null);
    expect(wand.curCharges).toBe(2);
    expect(wand.name()).toContain(' wand');
    expect(wand.name()).not.toBe('Wand of Slowness');
    expect(scene.view.events).toEqual([]);
    expect(scene.hero.cooldown()).toBe(0);
  });

  test('对准自己：只有日志，不认识', () => {
    const wand = new WandOfSlowness();
    aim(scene, wand, scene.center);
    expect(texts()).toEqual(["You can't target yourself"]);
    expect(wand.name()).not.toBe('Wand of Slowness');
  });

  test('飞弹到达以后才扣充能和花时间', () => {
    const wand = new WandOfSlowness();
    aim(scene, wand, scene.center + 3);
    expect(wand.curCharges).toBe(2);
    expect(wand.name()).toBe('Wand of Slowness');
    expect(scene.view.events).toContainEqual(
      expect.objectContaining({ kind: 'magic', from: scene.center }),
    );
    expect(scene.hero.cooldown()).toBe(0);
  });

  test('施放打破隐形', () => {
    Buff.affect(scene.hero, Invisibility, 10);
    vi.spyOn(scene.hero, 'visibleEnemies').mockReturnValue(1);
    aim(scene, new WandOfSlowness(), scene.center + 3);
    expect(scene.hero.buff(Invisibility)).toBeNull();
  });

  test('交还以后扣一格，花一回合', () => {
    const wand = new WandOfSlowness();
    zap(scene, wand, scene.center + 3);
    expect(wand.curCharges).toBe(1);
    expect(scene.hero.cooldown()).toBe(1);
  });

  test('没有充能时空放：花一回合，认出种类和等级', () => {
    const wand = new WandOfSlowness();
    wand.curCharges = 0;
    zap(scene, wand, scene.center + 3);
    expect(scene.hero.cooldown()).toBe(1);
    expect(wand.levelKnown).toBe(true);
    expect(wand.status()).toBe('?/2');
    expect(wand.name()).toBe('Wand of Slowness');
    expect(texts()).toEqual(['your wand fizzles; it must be out of charges for now']);
    expect(scene.view.events.filter((e) => e.kind === 'magic')).toEqual([]);
  });
});

describe('用熟以后鉴定', () => {
  test('第 40 次施放时鉴定', () => {
    const wand = carried(new WandOfSlowness());
    for (let i = 0; i < 39; i += 1) {
      wand.curCharges = 2;
      zap(scene, wand, scene.center + 3);
    }
    expect(wand.isIdentified()).toBe(false);
    wand.curCharges = 2;
    zap(scene, wand, scene.center + 3);
    expect(wand.isIdentified()).toBe(true);
    expect(texts()).toContain('You are now familiar enough with your Wand of Slowness.');
  });

  test('剩下的次数写进存档', () => {
    const wand = carried(new WandOfSlowness());
    zap(scene, wand, scene.center + 3);
    const bundle = new Bundle();
    wand.storeInBundle(bundle);
    expect(bundle.getInt('unfamiliarity')).toBe(39);
    const restored = new WandOfSlowness();
    restored.restoreFromBundle(bundle);
    expect([restored.curCharges, restored.maxCharges]).toEqual([1, 2]);
  });
});

describe('魔弹法杖拆解', () => {
  function disenchant(wand: WandOfMagicMissile): number {
    wand.execute(scene.hero, 'DISENCHANT');
    const question = scene.view.questions.at(-1);
    if (question === undefined) {
      throw new Error('没有请玩家选物品。');
    }
    return question.id;
  }

  test('生来认识，有 3 格；升过级才能拆', () => {
    const wand = new WandOfMagicMissile();
    expect([wand.name(), wand.maxCharges]).toEqual(['Wand of Magic Missile', 3]);
    expect(wand.actions(scene.hero)).not.toContain('DISENCHANT');
    wand.upgrade();
    expect(wand.actions(scene.hero)).toContain('DISENCHANT');
  });

  test('取消：放回背包', () => {
    const wand = carried(new WandOfMagicMissile());
    wand.upgrade();
    const id = disenchant(wand);
    expect(scene.hero.belongings.backpack.items).not.toContain(wand);
    answerQuestion(id, null);
    expect(scene.hero.belongings.backpack.items).toContain(wand);
    expect(scene.hero.cooldown()).toBe(0);
  });

  test('装备着时取消：放回手上', () => {
    const wand = new WandOfMagicMissile();
    wand.upgrade();
    scene.hero.belongings.weapon = wand;
    const id = disenchant(wand);
    expect(scene.hero.belongings.weapon).toBeNull();
    answerQuestion(id, null);
    expect(scene.hero.belongings.weapon).toBe(wand);
  });

  test('选了法杖：它升一级，花两回合，自己没了', () => {
    const wand = carried(new WandOfMagicMissile());
    wand.upgrade();
    const other = carried(new WandOfSlowness());
    answerQuestion(disenchant(wand), { item: itemRef(other) });
    expect(other.level()).toBe(1);
    expect(scene.hero.cooldown()).toBe(2);
    expect(scene.hero.belongings.backpack.items).not.toContain(wand);
  });
});
