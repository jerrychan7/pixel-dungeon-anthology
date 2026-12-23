// 覆盖：[KindOfWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/KindOfWeapon.java#doEquip,doUnequip,damageRoll,actions,isEquipped)、[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#acuracyFactor,speedFactor,damageRoll,proc,upgrade,maxDurability,random,enchant,storeInBundle,restoreFromBundle,toString,name)、[MeleeWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/MeleeWeapon.java#min0,max0,min,max,upgrade,safeUpgrade,degrade,typicalSTR,info,price,random)、[ShortSword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/ShortSword.java#actions,execute,itemSelector,max0)。

import type { ItemScene } from '@logic/testing/item-scene';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Badges } from '@logic/Badges';
import { files } from '@logic/outside';
import { itemRef } from '@logic/item-refs';
import { Item } from '@logic/items/Item';
import { Enchantment, WeaponImbue } from '@logic/items/weapon/Weapon';
import { Fire } from '@logic/items/weapon/enchantments/Fire';
import { Poison } from '@logic/items/weapon/enchantments/Poison';
import { Boomerang } from '@logic/items/weapon/missiles/Boomerang';
import { Dart } from '@logic/items/weapon/missiles/Dart';
import { answerQuestion } from '@logic/questions';
import { itemsWeaponEnchantments } from '@logic/register/items-weapon-enchantments';
import { openItemScene } from '@logic/testing/item-scene';
import { registerStored } from '@logic/testing/register-stored';
import { pick, useRolls } from '@logic/testing/rolls';
import { Bundle } from '@platform/Bundle';
import { BattleAxe } from './BattleAxe';
import { Dagger } from './Dagger';
import { Glaive } from './Glaive';
import { Knuckles } from './Knuckles';
import { Longsword } from './Longsword';
import { Mace } from './Mace';
import { Quarterstaff } from './Quarterstaff';
import { ShortSword } from './ShortSword';
import { Spear } from './Spear';
import { Sword } from './Sword';
import { WarHammer } from './WarHammer';

let scene: ItemScene;

beforeEach(() => {
  scene = openItemScene();
  itemsWeaponEnchantments.register();
});

function logged(): string[] {
  return scene.logs.map((log) => log.text);
}

// 名字、类、阶数决定的力量要求、命中系数、耗时系数、0 级的最小和最大伤害、价格。
test.each([
  { name: 'battle axe', Kind: BattleAxe, str: 16, acu: 1.2, dly: 1, min: 4, max: 18, price: 160 },
  { name: 'dagger', Kind: Dagger, str: 10, acu: 1.2, dly: 1, min: 1, max: 8, price: 20 },
  { name: 'glaive', Kind: Glaive, str: 18, acu: 1, dly: 1, min: 5, max: 30, price: 320 },
  { name: 'knuckleduster', Kind: Knuckles, str: 10, acu: 1, dly: 0.5, min: 1, max: 5, price: 20 },
  { name: 'longsword', Kind: Longsword, str: 16, acu: 1, dly: 1, min: 4, max: 22, price: 160 },
  { name: 'mace', Kind: Mace, str: 14, acu: 1, dly: 0.8, min: 3, max: 12, price: 80 },
  { name: 'quarterstaff', Kind: Quarterstaff, str: 12, acu: 1, dly: 1, min: 2, max: 12, price: 40 },
  { name: 'short sword', Kind: ShortSword, str: 11, acu: 1, dly: 1, min: 1, max: 12, price: 20 },
  { name: 'spear', Kind: Spear, str: 12, acu: 1, dly: 1.5, min: 2, max: 18, price: 40 },
  { name: 'sword', Kind: Sword, str: 14, acu: 1, dly: 1, min: 3, max: 16, price: 80 },
  // 按单精度算是 24，按双精度算会是 25。
  { name: 'war hammer', Kind: WarHammer, str: 18, acu: 1.2, dly: 1, min: 5, max: 24, price: 320 },
] as const)('$name 的数值', ({ name, Kind, str, acu, dly, min, max, price }) => {
  const weapon = new Kind();
  expect([weapon.name(), weapon.STR, weapon.ACU, weapon.DLY]).toEqual([name, str, acu, dly]);
  expect([weapon.min(), weapon.max(), weapon.price()]).toEqual([min, max, price]);
});

describe('升级、降级、损坏', () => {
  test('升级减力量要求、加伤害；降级反过来', () => {
    const weapon = new Sword();
    weapon.upgrade();
    weapon.upgrade();
    expect([weapon.level(), weapon.STR, weapon.min(), weapon.max()]).toEqual([2, 12, 5, 22]);
    weapon.degradeBy(3);
    expect([weapon.level(), weapon.STR, weapon.min(), weapon.max()]).toEqual([-1, 15, 2, 13]);
  });

  test('耐久是 5 乘（16 减等级），等级到 16 以后固定是 5；用坏了伤害回到 0 级', () => {
    const weapon = new Sword();
    expect([0, 1, 15, 16, 40].map((lvl) => weapon.maxDurabilityAt(lvl))).toEqual([80, 75, 5, 5, 5]);
    weapon.upgradeBy(2);
    for (let i = 0; i < 70; i += 1) {
      weapon.use();
    }
    expect([weapon.isBroken(), weapon.min(), weapon.max()]).toEqual([true, 3, 16]);
    weapon.upgrade();
    expect([weapon.isBroken(), weapon.durability()]).toEqual([false, 65]);
  });

  test('名字后面带力量要求，损坏时加 broken；没鉴定时都不带', () => {
    const weapon = new Sword();
    expect(weapon.toString()).toBe('sword');
    weapon.identify().upgrade();
    expect(weapon.toString()).toBe('sword+1 :13');
  });

  test('有附魔时普通升级在 1 级以上按 (等级-1)/等级 的可能去掉附魔，0 级不取随机数', () => {
    const weapon = new Sword().enchantWith(new Fire());
    const rolls = useRolls(scene.view, [pick(0, 1), pick(1, 2)]);
    weapon.upgrade();
    expect(rolls.rest()).toHaveLength(2);
    weapon.upgrade();
    expect(weapon.isEnchanted()).toBe(true);
    weapon.upgrade();
    expect([weapon.isEnchanted(), weapon.level(), rolls.rest()]).toEqual([false, 3, []]);
    expect(logged()).toHaveLength(1);
  });

  test('safeUpgrade 保留附魔，没有附魔时不加', () => {
    const weapon = new Sword().upgradeBy(3).enchantWith(new Fire());
    weapon.safeUpgrade();
    expect([weapon.isEnchanted(), weapon.level(), weapon.STR]).toEqual([true, 4, 10]);
    expect(new Sword().safeUpgrade().isEnchanted()).toBe(false);
  });

  test('要求附魔的升级给没有附魔的武器加一个', () => {
    expect(new Sword().upgradeWithEnchantment(true).isEnchanted()).toBe(true);
  });

  test('换附魔一定换成另一种', () => {
    const weapon = new Sword().enchantWith(new Fire());
    const spy = vi.spyOn(Enchantment, 'random');
    spy.mockReturnValueOnce(new Fire()).mockReturnValueOnce(new Poison());
    weapon.enchant();
    expect(weapon.name()).toBe('venomous sword');
    spy.mockRestore();
  });
});

describe('命中、耗时、伤害', () => {
  test.each([
    [20, 1.2, 1],
    [16, 1.2, 1],
    [14, 1.2 / 1.5 ** 2, 1.2 ** 2],
  ])('力量 %d 拿战斧', (str, acu, delay) => {
    scene.hero.STRValue = str;
    const weapon = new BattleAxe();
    expect(weapon.acuracyFactor(scene.hero)).toBeCloseTo(acu, 10);
    expect(weapon.speedFactor(scene.hero)).toBeCloseTo(delay, 10);
  });

  test('精准改造乘 1.5，速度改造乘 0.6', () => {
    const weapon = new Sword();
    scene.hero.STRValue = 14;
    weapon.imbue = WeaponImbue.ACCURACY;
    expect([weapon.acuracyFactor(scene.hero), weapon.speedFactor(scene.hero)]).toEqual([1.5, 1]);
    weapon.imbue = WeaponImbue.SPEED;
    expect([weapon.acuracyFactor(scene.hero), weapon.speedFactor(scene.hero)]).toEqual([1, 0.6]);
  });

  test('多出的力量给非女猎手的近战加伤害', () => {
    scene.hero.STRValue = 13;
    scene.hero.heroClass = HeroClass.WARRIOR;
    // Dagger 是 1 到 8。两个 0.5 得到 1 + 4 = 5；多 3 点力量，取 0 到 3。
    const rolls = useRolls(scene.view, [0.5, 0.5, pick(3, 4)]);
    expect(new Dagger().damageRoll(scene.hero)).toBe(8);
    expect(rolls.rest()).toEqual([]);
  });

  test.each([
    ['女猎手的近战', HeroClass.HUNTRESS, false, 5],
    ['女猎手的投掷', HeroClass.HUNTRESS, true, 8],
    ['战士的投掷', HeroClass.WARRIOR, true, 5],
  ])('%s', (_, heroClass, ranged, damage) => {
    scene.hero.STRValue = 13;
    scene.hero.heroClass = heroClass;
    scene.hero.rangedWeapon = ranged ? new Dart() : null;
    useRolls(scene.view, [0.5, 0.5, pick(3, 4)]);
    expect(new Dagger().damageRoll(scene.hero)).toBe(damage);
  });
});

describe('打中以后', () => {
  test('第 20 次打中时鉴定等级', () => {
    const weapon = new Sword();
    for (let i = 0; i < 19; i += 1) {
      weapon.proc(scene.hero, scene.hero, 1);
    }
    expect(weapon.levelKnown).toBe(false);
    weapon.proc(scene.hero, scene.hero, 1);
    expect(weapon.levelKnown).toBe(true);
    expect(logged()).toEqual([
      'You are now familiar enough with your sword to identify it. It is sword :14.',
    ]);
  });

  test('触发附魔，并且消耗耐久', () => {
    const weapon = new Sword();
    weapon.upgrade();
    const enchantment = new Fire();
    const spy = vi.spyOn(enchantment, 'proc').mockReturnValue(true);
    weapon.enchantWith(enchantment);
    weapon.proc(scene.hero, scene.hero, 7);
    expect(spy).toHaveBeenCalledWith(weapon, scene.hero, scene.hero, 7);
    expect(weapon.durability()).toBe(74);
  });

  test('存档保留熟悉程度、附魔和改造', () => {
    registerStored([
      { id: 'items.weapon.melee.Sword', restorable: true, cl: Sword },
      ...itemsWeaponEnchantments.stored(),
    ]);
    const weapon = new Sword().upgradeBy(2).enchantWith(new Poison());
    weapon.imbue = WeaponImbue.SPEED;
    for (let i = 0; i < 15; i += 1) {
      weapon.proc(scene.hero, scene.hero, 0);
    }
    const bundle = new Bundle();
    bundle.put('w', weapon);
    const loaded = Bundle.read(Bundle.write(bundle))?.get('w');
    if (!(loaded instanceof Sword)) {
      throw new Error('读回来的不是剑。');
    }
    expect([loaded.level(), loaded.STR, loaded.imbue, loaded.name()]).toEqual([
      2,
      12,
      'SPEED',
      'venomous sword',
    ]);
    for (let i = 0; i < 5; i += 1) {
      loaded.proc(scene.hero, scene.hero, 0);
    }
    expect(loaded.levelKnown).toBe(true);
  });
});

describe('生成', () => {
  test('六成可能什么也不改，最后按 1/(10+等级) 附魔', () => {
    const rolls = useRolls(scene.view, [0.4, pick(1, 10)]);
    const weapon = new Sword().random();
    expect([weapon.level(), weapon.cursed, weapon.isEnchanted()]).toEqual([0, false, false]);
    expect(rolls.rest()).toEqual([]);
  });

  test('升级 3 级', () => {
    const rolls = useRolls(scene.view, [0.3, pick(0, 3), pick(0, 3), pick(0, 2), pick(1, 13)]);
    const weapon = new Sword().random();
    expect([weapon.level(), weapon.cursed, rolls.rest()]).toEqual([3, false, []]);
  });

  test('降 1 级并诅咒，再附魔', () => {
    const rolls = useRolls(scene.view, [0.3, pick(1, 3), pick(1, 2), pick(0, 9), 0]);
    const weapon = new Sword().random();
    expect([weapon.level(), weapon.cursed, weapon.name()]).toEqual([-1, true, 'blazing sword']);
    expect(rolls.rest()).toEqual([]);
  });
});

describe('装备', () => {
  test('拿起诅咒的武器：花 1 回合，看得出诅咒，放不下来', () => {
    const { hero } = scene;
    const weapon = new Sword();
    weapon.cursed = true;
    weapon.collect(hero.belongings.backpack);
    const spent = vi.spyOn(hero, 'spendAndNext');
    expect(weapon.doEquip(hero)).toBe(true);
    expect([hero.belongings.weapon, weapon.cursedKnown]).toEqual([weapon, true]);
    expect(hero.belongings.backpack.items).not.toContain(weapon);
    expect(spent).toHaveBeenCalledWith(1);
    expect(weapon.doUnequip(hero, true)).toBe(false);
    expect(hero.belongings.weapon).toBe(weapon);
    expect(weapon.actions(hero)).toContain('UNEQUIP');
  });

  test('换下原来的放回背包；原来的受诅咒时换不了', () => {
    const { hero } = scene;
    const old = new Dagger();
    const next = new Sword();
    hero.belongings.weapon = old;
    next.collect(hero.belongings.backpack);
    old.cursed = true;
    expect(next.doEquip(hero)).toBe(false);
    expect(hero.belongings.backpack.items).toContain(next);
    old.cursed = false;
    expect(next.doEquip(hero)).toBe(true);
    expect(hero.belongings.backpack.items).toEqual([old]);
  });

  test('说明里写力量不足', () => {
    const weapon = new Glaive();
    weapon.identify().collect(scene.hero.belongings.backpack);
    expect(weapon.info()).toContain('inadequate strength');
    expect(weapon.info()).toContain('tier-5 melee weapon');
    expect(weapon.info()).toContain('17 points per hit');
  });
});

describe('短剑重铸', () => {
  function reforge(sword: ShortSword, target: Item | null): void {
    sword.execute(scene.hero, ShortSword.AC_REFORGE);
    const question = scene.view.questions.at(-1);
    if (question === undefined) {
      throw new Error('没有请玩家选物品。');
    }
    answerQuestion(question.id, target === null ? null : { item: itemRef(target) });
  }

  function newSword(): ShortSword {
    const sword = new ShortSword();
    sword.upgrade();
    return sword;
  }

  test('升过级才有重铸这一项', () => {
    expect(new ShortSword().actions(scene.hero)).not.toContain('REFORGE');
    expect(newSword().actions(scene.hero)).toContain('REFORGE');
  });

  test('短剑没了，选中的武器保留附魔升一级，花 2 回合', () => {
    const { hero } = scene;
    const sword = newSword();
    sword.collect(hero.belongings.backpack);
    const target = new Sword().enchantWith(new Fire());
    target.collect(hero.belongings.backpack);
    const spent = vi.spyOn(hero, 'spendAndNext');
    reforge(sword, target);
    expect([target.level(), target.isEnchanted()]).toEqual([1, true]);
    expect(hero.belongings.backpack.items).toEqual([target]);
    expect(spent).toHaveBeenCalledWith(2);
  });

  test.each([
    ['取消', null],
    ['选了回旋镖', new Boomerang()],
  ])('%s：拿在手里的短剑回到手里', (_, target) => {
    const { hero } = scene;
    const sword = newSword();
    hero.belongings.weapon = sword;
    target?.collect(hero.belongings.backpack);
    reforge(sword, target);
    expect(hero.belongings.weapon).toBe(sword);
    expect(target?.level() ?? 0).toBe(0);
    expect(logged()).toEqual(target === null ? [] : ["you can't upgrade a boomerang this way"]);
  });

  test('取消时背包里的短剑回到背包', () => {
    const sword = newSword();
    sword.collect(scene.hero.belongings.backpack);
    reforge(sword, null);
    expect(scene.hero.belongings.backpack.items).toContain(sword);
    expect(scene.hero.belongings.weapon).toBeNull();
  });
});

// 原版读出的熟悉程度是 0 时补成 20，读出 1 时再打中一次就认出来。
test.each<[number, number]>([
  [1, 1],
  [0, 20],
])('存档里的熟悉程度 %i', (stored, loaded) => {
  const bundle = files.newBundle();
  const dagger = new Dagger();
  dagger.storeInBundle(bundle);
  bundle.put('unfamiliarity', stored);
  const read = new Dagger();
  read.restoreFromBundle(bundle);
  const again = files.newBundle();
  read.storeInBundle(again);
  expect(again.getInt('unfamiliarity')).toBe(loaded);
});

test('打中认出来时检查徽章', () => {
  const dagger = new Dagger();
  const validate = vi.spyOn(Badges, 'validateItemLevelAquired');
  for (let i = 0; i < 20; i += 1) {
    dagger.proc(scene.hero, scene.hero, 1);
  }
  expect(validate).toHaveBeenCalledWith(dagger);
});
