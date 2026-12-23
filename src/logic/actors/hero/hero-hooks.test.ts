// 覆盖：[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#shoot,defenseProc,onMotionComplete,immunities,add,rest,TIME_TO_REST,storeInBundle,restoreFromBundle)、[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#resurrect,charge,discharge,observe)、[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#perks,WAR_PERKS,MAG_PERKS,ROG_PERKS,HUN_PERKS)。

import type { ItemWorld } from '@logic/testing/item-world';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { Burning } from '@logic/actors/buffs/Burning';
import { Paralysis } from '@logic/actors/buffs/Paralysis';
import { Poison } from '@logic/actors/buffs/Poison';
import { Ooze } from '@logic/actors/buffs/Ooze';
import { Roots } from '@logic/actors/buffs/Roots';
import { Weakness } from '@logic/actors/buffs/Weakness';
import { Blindness } from '@logic/actors/buffs/Blindness';
import { Fury } from '@logic/actors/buffs/Fury';
import { Charm } from '@logic/actors/buffs/Charm';
import { Cripple } from '@logic/actors/buffs/Cripple';
import { Bleeding } from '@logic/actors/buffs/Bleeding';
import { Vertigo } from '@logic/actors/buffs/Vertigo';
import { Char } from '@logic/actors/Char';
import { HeroActionMove } from '@logic/actors/hero/HeroAction';
import { Hero } from '@logic/actors/hero/Hero';
import { GLog } from '@logic/GLog';
import { Buff } from '@logic/actors/buffs/Buff';
import { GasesImmunity } from '@logic/actors/buffs/GasesImmunity';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Rat } from '@logic/actors/mobs/Rat';
import { Dungeon } from '@logic/Dungeon';
import { Amulet } from '@logic/items/Amulet';
import { ClothArmor } from '@logic/items/armor/ClothArmor';
import { SeedPouch } from '@logic/items/bags/SeedPouch';
import { Food } from '@logic/items/food/Food';
import { IronKey } from '@logic/items/keys/IronKey';
import { RingOfAccuracy, Accuracy } from '@logic/items/rings/RingOfAccuracy';
import { RingOfEvasion, Evasion } from '@logic/items/rings/RingOfEvasion';
import { RingOfThorns, Thorns } from '@logic/items/rings/RingOfThorns';
import { WandOfBlink } from '@logic/items/wands/WandOfBlink';
import { Dagger } from '@logic/items/weapon/melee/Dagger';
import { Dart } from '@logic/items/weapon/missiles/Dart';
import { EarthrootArmor } from '@logic/plants/Earthroot';
import { registerAll, storedClasses } from '@logic/register-all';
import { registerStored } from '@logic/testing/register-stored';
import { Bundle } from '@platform/Bundle';
import { newItemWorld } from '@logic/testing/item-world';
import { pick, useRolls } from '@logic/testing/rolls';
import { present } from '@shared/at';

let world: ItemWorld;
beforeEach(() => {
  world = newItemWorld();
  registerAll();
  registerStored(storedClasses());
});
afterEach(() => {
  vi.restoreAllMocks();
});

test('投掷：只在这一次攻击里用投掷武器，返回攻击的结果', () => {
  const rat = new Rat();
  const dart = new Dart();
  const attack = vi.spyOn(Char.prototype, 'attack').mockImplementation(() => {
    expect(world.hero.rangedWeapon).toBe(dart);
    return true;
  });
  expect(world.hero.shoot(rat, dart)).toBe(true);
  expect(attack).toHaveBeenCalledWith(rat);
  expect(world.hero.rangedWeapon).toBeNull();
  attack.mockReturnValue(false);
  expect(world.hero.shoot(rat, dart)).toBe(false);
});

describe('被打中时', () => {
  function thorns(): Thorns {
    new Thorns(new RingOfThorns()).attachTo(world.hero);
    return present(world.hero.buff(Thorns), '荆棘');
  }

  // IntRange(0, 10) 取 0 到 10 的整数。
  test('荆棘之戒：按受到的伤害取随机数还给对方，自己受的伤害不变', () => {
    const buff = thorns();
    const rat = new Rat();
    const damage = vi.spyOn(rat, 'damage').mockImplementation(() => {});
    useRolls(world.view, [pick(3, 11)]);
    expect(world.hero.defenseProc(rat, 10)).toBe(10);
    expect(damage).toHaveBeenCalledWith(3, buff);
    damage.mockClear();
    useRolls(world.view, [pick(0, 11)]);
    expect(world.hero.defenseProc(rat, 10)).toBe(10);
    expect(damage).not.toHaveBeenCalled();
  });

  test.each<[number, number, number, number | null]>([
    [5, 8, 3, null],
    [8, 8, 0, null],
    [10, 4, 0, 6],
  ])('地根护甲还能挡 %i 时受到 %i，剩下 %i', (level, damage, left, remaining) => {
    Buff.affect(world.hero, EarthrootArmor).levelValue = level;
    expect(world.hero.defenseProc(new Rat(), damage)).toBe(left);
    expect(world.hero.buff(EarthrootArmor)?.levelValue ?? null).toBe(remaining);
  });

  test('荆棘按挡之前的伤害算，护甲的刻印拿到挡之后的伤害', () => {
    thorns();
    Buff.affect(world.hero, EarthrootArmor).levelValue = 6;
    const armor = new ClothArmor();
    world.hero.belongings.armor = armor;
    const proc = vi.spyOn(armor, 'proc').mockReturnValue(1);
    const rat = new Rat();
    const damage = vi.spyOn(rat, 'damage').mockImplementation(() => {});
    useRolls(world.view, [pick(10, 11)]);
    expect(world.hero.defenseProc(rat, 10)).toBe(1);
    expect(damage.mock.calls[0]?.[0]).toBe(10);
    expect(proc).toHaveBeenCalledWith(rat, world.hero, 4);
  });
});

test('走完一步：先更新视野，再顺便搜索，最后照父类让出回合', () => {
  const order: string[] = [];
  vi.spyOn(Dungeon, 'observe').mockImplementation(() => {
    order.push('observe');
  });
  vi.spyOn(world.hero, 'search').mockImplementation((intentional) => {
    order.push(`search ${intentional}`);
    return false;
  });
  // 父类的这个方法调用 next()，让出回合。
  vi.spyOn(Char.prototype, 'onMotionComplete').mockImplementation(() => {
    order.push('super');
  });
  world.hero.onMotionComplete();
  expect(order).toEqual(['observe', 'search false', 'super']);
});

test('有 GasesImmunity 时免疫它列出的气体', () => {
  expect(world.hero.immunities().size).toBe(0);
  Buff.affect(world.hero, GasesImmunity);
  expect(world.hero.immunities()).toBe(GasesImmunity.IMMUNITIES());
});

describe('复活以后的背包', () => {
  function key(depth: number): IronKey {
    const item = new IronKey();
    item.depth = depth;
    return item;
  }

  test('丢掉没装备的普通物品和指定层的钥匙，留下唯一物品和别层的钥匙', () => {
    const { backpack } = world.hero.belongings;
    const amulet = new Amulet();
    const other = key(2);
    for (const item of [new Food(), new Dagger(), new SeedPouch(), amulet, key(3), other]) {
      item.collect(backpack);
    }
    world.hero.belongings.resurrect(3);
    expect(new Set(backpack.items)).toEqual(new Set([amulet, other]));
  });

  test('装备着的去掉诅咒，武器和戒指重新生效', () => {
    const belongings = world.hero.belongings;
    const wand = new WandOfBlink();
    const activate = vi.spyOn(wand, 'activate');
    const armor = new ClothArmor();
    const ring1 = new RingOfAccuracy();
    const ring2 = new RingOfEvasion();
    belongings.weapon = wand;
    belongings.armor = armor;
    belongings.ring1 = ring1;
    belongings.ring2 = ring2;
    for (const item of [wand, armor, ring1, ring2]) {
      item.cursed = true;
    }
    belongings.resurrect(3);
    expect([wand, armor, ring1, ring2].map((item) => item.cursed)).toEqual([
      false,
      false,
      false,
      false,
    ]);
    expect(activate).toHaveBeenCalledWith(world.hero);
    expect(world.hero.buff(Accuracy)).not.toBeNull();
    expect(world.hero.buff(Evasion)).not.toBeNull();
  });
});

describe('法杖的充能', () => {
  // 一根装备着，一根在背包里。
  function wands(first: number, second: number) {
    const a = new WandOfBlink();
    const b = new WandOfBlink();
    a.curCharges = first;
    b.curCharges = second;
    world.hero.belongings.weapon = a;
    world.hero.belongings.backpack.items.push(b);
    return () => [a.curCharges, b.curCharges];
  }

  test('放电：每根少 1，空的不算', () => {
    const charges = wands(2, 0);
    expect(world.hero.belongings.discharge()).toBe(1);
    expect(charges()).toEqual([1, 0]);
    expect(world.hero.belongings.discharge()).toBe(1);
    expect(world.hero.belongings.discharge()).toBe(0);
    expect(charges()).toEqual([0, 0]);
  });

  test('充能：每根加 1 或者充满，已经满的不算', () => {
    const max = new WandOfBlink().maxCharges;
    const charges = wands(max, 0);
    expect(world.hero.belongings.charge(false)).toBe(1);
    expect(charges()).toEqual([max, 1]);
    expect(world.hero.belongings.charge(true)).toBe(1);
    expect(charges()).toEqual([max, max]);
  });
});

test('观察：装备全部认出来，背包里的只知道有没有诅咒', () => {
  const belongings = world.hero.belongings;
  const equipped = [new Dagger(), new ClothArmor(), new RingOfAccuracy(), new RingOfEvasion()];
  const [weapon, armor, ring1, ring2] = equipped;
  Object.assign(belongings, { weapon, armor, ring1, ring2 });
  const spare = new Dagger();
  spare.collect(belongings.backpack);
  belongings.observe();
  expect(equipped.map((item) => item.isIdentified())).toEqual([true, true, true, true]);
  expect([spare.cursedKnown, spare.levelKnown]).toEqual([true, false]);
});

test.each<[HeroClass, readonly string[]]>([
  [
    HeroClass.WARRIOR,
    [
      'Warriors start with 11 points of Strength.',
      'Warriors start with a unique short sword. This sword can be later "reforged" to upgrade another melee weapon.',
      'Warriors are less proficient with missile weapons.',
      'Any piece of food restores some health when eaten.',
      'Potions of Strength are identified from the beginning.',
    ],
  ],
  [
    HeroClass.MAGE,
    [
      'Mages start with a unique Wand of Magic Missile. This wand can be later "disenchanted" to upgrade another wand.',
      'Mages recharge their wands faster.',
      'When eaten, any piece of food restores 1 charge for all wands in the inventory.',
      'Mages can use wands as a melee weapon.',
      'Scrolls of Identify are identified from the beginning.',
    ],
  ],
  [
    HeroClass.ROGUE,
    [
      'Rogues start with a Ring of Shadows+1.',
      'Rogues identify a type of a ring on equipping it.',
      'Rogues are proficient with light armor, dodging better while wearing one.',
      'Rogues are proficient in detecting hidden doors and traps.',
      'Rogues can go without food longer.',
      'Scrolls of Magic Mapping are identified from the beginning.',
    ],
  ],
  [
    HeroClass.HUNTRESS,
    [
      'Huntresses start with 15 points of Health.',
      'Huntresses start with a unique upgradeable boomerang.',
      'Huntresses are proficient with missile weapons and get a damage bonus for excessive strength when using them.',
      'Huntresses gain more health from dewdrops.',
      'Huntresses sense neighbouring monsters even if they are hidden behind obstacles.',
    ],
  ],
])('%s 的特点说明', (cl, perks) => {
  expect(HeroClass.perks(cl)).toEqual(perks);
});

// 只有着火、瘫痪、中毒、眩晕会打断正在做的事。
test.each([
  [Burning, 'You catch fire!', true],
  [Paralysis, 'You are paralysed!', true],
  [Poison, 'You are poisoned!', true],
  [Ooze, 'Caustic ooze eats your flesh. Wash away it!', false],
  [Roots, "You can't move!", false],
  [Weakness, 'You feel weakened!', false],
  [Blindness, 'You are blinded!', false],
  [Fury, 'You become furious!', false],
  [Charm, 'You are charmed!', false],
  [Cripple, 'You are crippled!', false],
  [Bleeding, 'You are bleeding!', false],
  [Vertigo, 'Everything is spinning around you!', true],
])('得上 %o 时报告 %s，是否打断：%s', (BuffClass, text, interrupts) => {
  const log: string[] = [];
  GLog.update.add({
    onSignal: (message) => {
      log.push(message.text);
    },
  });
  const action = new HeroActionMove(world.hero.pos + 5);
  world.hero.curAction = action;
  world.hero.add(new BuffClass());
  expect(log).toContain(text);
  expect(world.hero.curAction).toBe(interrupts ? null : action);
});

test('新英雄还不能接受操作；休息一次花 1 回合', () => {
  expect(new Hero().ready).toBe(false);
  const spend = vi.spyOn(world.hero, 'spend');
  world.hero.rest(false);
  expect(spend).toHaveBeenCalledWith(1);
});

// 升一级以后命中和回避各加 1，和刚造出来的英雄不同。
test('存档带着生命、位置、命中和回避', () => {
  const { hero } = world;
  hero.earnExp(hero.maxExp());
  hero.HP = 7;
  const bundle = new Bundle();
  hero.storeInBundle(bundle);
  const read = new Hero();
  Dungeon.hero = read;
  read.restoreFromBundle(present(Bundle.read(Bundle.write(bundle)), '容器'));
  expect([read.HP, read.HT, read.pos, read.attackSkill(null), read.defenseSkill(read)]).toEqual([
    7,
    25,
    hero.pos,
    11,
    6,
  ]);
});
