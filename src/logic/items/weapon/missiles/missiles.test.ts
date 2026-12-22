// 覆盖：[MissileWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/MissileWeapon.java#actions,onThrow,miss,proc,doEquip,isUpgradable,isIdentified,info)、[Boomerang.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Boomerang.java#min,max,isUpgradable,upgrade,maxDurability,proc,miss,circleBack,throwEquiped,cast)、[CurareDart.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/CurareDart.java#min,max,random,price)、[Dart.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Dart.java#min,max,random,price)、[IncendiaryDart.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/IncendiaryDart.java#min,max,random,price)、[Javelin.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Javelin.java#min,max,random,price)、[Shuriken.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Shuriken.java#min,max,random,price)、[Tamahawk.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Tamahawk.java#min,max,random,price)、[CurareDart.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/CurareDart.java#proc)、[IncendiaryDart.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/IncendiaryDart.java#onThrow,proc)、[Javelin.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Javelin.java#proc)、[Tamahawk.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Tamahawk.java#proc)。

import type { ItemScene } from '@logic/testing/item-scene';
import type { MissileWeapon } from './MissileWeapon';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { Bleeding } from '@logic/actors/buffs/Bleeding';
import { Burning } from '@logic/actors/buffs/Burning';
import { Cripple } from '@logic/actors/buffs/Cripple';
import { Paralysis } from '@logic/actors/buffs/Paralysis';
import { SnipersMark } from '@logic/actors/buffs/SnipersMark';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { fillClasses } from '@logic/classes';
import { GameScene } from '@logic/GameScene';
import { Heap } from '@logic/items/Heap';
import { Item } from '@logic/items/Item';
import { actorsBuffs } from '@logic/register/actors-buffs';
import { LevelGrid, writableGrid } from '@logic/levels/LevelGrid';
import { answerQuestion } from '@logic/questions';
import { openItemScene, putMob, TestMob } from '@logic/testing/item-scene';
import { useRolls } from '@logic/testing/rolls';
import { finishWait } from '@logic/waits';
import { Boomerang } from './Boomerang';
import { CurareDart } from './CurareDart';
import { Dart } from './Dart';
import { IncendiaryDart } from './IncendiaryDart';
import { Javelin } from './Javelin';
import { Shuriken } from './Shuriken';
import { Tamahawk } from './Tamahawk';

let scene: ItemScene;
let target: number;

beforeEach(() => {
  scene = openItemScene();
  // 落在地上时要造 Heap。
  fillClasses({ ...actorsBuffs.classes(), Heap });
  target = scene.center + 3;
});

// 名字、类、力量要求、耗时系数、最小和最大伤害、生成的数量下限和上限（不含）、单价。
test.each([
  { name: 'dart', Kind: Dart, str: 10, dly: 1, min: 1, max: 4, low: 5, high: 15, price: 2 },
  {
    name: 'curare dart',
    Kind: CurareDart,
    str: 14,
    dly: 1,
    min: 1,
    max: 3,
    low: 2,
    high: 5,
    price: 12,
  },
  {
    name: 'incendiary dart',
    Kind: IncendiaryDart,
    str: 12,
    dly: 1,
    min: 1,
    max: 2,
    low: 3,
    high: 6,
    price: 10,
  },
  { name: 'javelin', Kind: Javelin, str: 15, dly: 1, min: 2, max: 15, low: 5, high: 15, price: 15 },
  {
    name: 'shuriken',
    Kind: Shuriken,
    str: 13,
    dly: 0.5,
    min: 2,
    max: 6,
    low: 5,
    high: 15,
    price: 15,
  },
  {
    name: 'tomahawk',
    Kind: Tamahawk,
    str: 17,
    dly: 1,
    min: 4,
    max: 20,
    low: 5,
    high: 12,
    price: 20,
  },
] as const)('$name 的数值', ({ name, Kind, str, dly, min, max, low, high, price }) => {
  const weapon = new Kind(3);
  expect([weapon.name(), weapon.STR, weapon.DLY]).toEqual([name, str, dly]);
  expect([weapon.min(), weapon.max(), weapon.quantity(), weapon.price()]).toEqual([
    min,
    max,
    3,
    price * 3,
  ]);
  expect([weapon.stackable, weapon.isUpgradable(), weapon.isIdentified()]).toEqual([
    true,
    false,
    true,
  ]);
  useRolls(scene.view, [0, 0.999]);
  expect(weapon.random().quantity()).toBe(low);
  expect(weapon.random().quantity()).toBe(high - 1);
});

// 让 item 成为正在使用的物品，和扔出去时一样。
function throwing(item: MissileWeapon): void {
  Item.curUserOrNull = scene.hero;
  Item.curItemOrNull = item;
}

function heapItems(cell: number): readonly Item[] {
  const heap = scene.level.heaps.get(cell);
  return heap === null ? [] : [...heap.items];
}

describe('扔出去', () => {
  test('没有目标时落在地上', () => {
    const dart = new Dart();
    throwing(dart);
    dart.onThrow(target);
    expect(heapItems(target)).toEqual([dart]);
  });

  test.each([
    ['打中了就没有了', true, 0],
    ['没打中落在地上', false, 1],
  ])('%s', (_, hit, left) => {
    putMob(new TestMob(), target);
    const shoot = vi.spyOn(scene.hero, 'shoot').mockReturnValue(hit);
    const dart = new Dart();
    throwing(dart);
    dart.onThrow(target);
    expect(shoot).toHaveBeenCalledOnce();
    expect(heapItems(target)).toHaveLength(left);
  });

  test('背包里的一叠扔出去少一个，飞到时才扣', () => {
    const { hero } = scene;
    const darts = new Dart(3);
    darts.collect(hero.belongings.backpack);
    throwing(darts);
    const spent = vi.spyOn(hero, 'spendAndNext');
    darts.cast(hero, target);
    expect(darts.quantity()).toBe(3);
    finish();
    expect(darts.quantity()).toBe(2);
    expect(heapItems(target)[0]?.quantity()).toBe(1);
    expect(spent).toHaveBeenCalledWith(1);
  });

  test.each([
    ['标记的就是目标，耗时减半', true, 0.25],
    ['标记的是别人', false, 0.5],
  ])('%s，标记都会去掉', (_, same, delay) => {
    const { hero } = scene;
    hero.STRValue = 13;
    const mob = putMob(new TestMob(), target);
    const mark = new SnipersMark();
    mark.attachTo(hero);
    mark.object = same ? mob.id() : mob.id() + 1;
    vi.spyOn(hero, 'shoot').mockReturnValue(true);
    const spent = vi.spyOn(hero, 'spendAndNext');
    const stars = new Shuriken(2);
    stars.collect(hero.belongings.backpack);
    throwing(stars);
    stars.cast(hero, target);
    finish();
    expect(spent).toHaveBeenCalledWith(delay);
    expect(hero.buff(SnipersMark)).toBeNull();
  });
});

function finish(): void {
  const event = scene.view.events.findLast((one) => one.kind === 'missile');
  if (event?.kind !== 'missile' || event.wait === undefined) {
    throw new Error('没有飞行事件。');
  }
  finishWait(event.wait);
}

describe('打中时的效果', () => {
  function hit(weapon: MissileWeapon, damage = 7): TestMob {
    const mob = putMob(new TestMob(), target);
    scene.hero.rangedWeapon = weapon;
    weapon.proc(scene.hero, mob, damage);
    return mob;
  }

  test('毒镖麻痹', () => {
    expect(hit(new CurareDart()).buff(Paralysis)).not.toBeNull();
  });

  test('燃烧镖点燃', () => {
    expect(hit(new IncendiaryDart()).buff(Burning)).not.toBeNull();
  });

  test('标枪使人跛行', () => {
    expect(hit(new Javelin()).buff(Cripple)).not.toBeNull();
  });

  test('飞斧流血，强度是这次的伤害', () => {
    const set = vi.spyOn(Bleeding.prototype, 'set');
    expect(hit(new Tamahawk(), 9).buff(Bleeding)).not.toBeNull();
    expect(set).toHaveBeenCalledWith(9);
    set.mockRestore();
  });

  test('扔出去打中时 proc 不扣数量', () => {
    const darts = new Dart(3);
    hit(darts);
    expect(darts.quantity()).toBe(3);
  });

  test('拿在手里打中一次用掉一个，最后一个从手里拿掉', () => {
    const { hero } = scene;
    const darts = new Dart(2);
    hero.belongings.weapon = darts;
    darts.proc(hero, hero, 1);
    expect([darts.quantity(), hero.belongings.weapon]).toEqual([1, darts]);
    darts.proc(hero, hero, 1);
    expect(hero.belongings.weapon).toBeNull();
    expect(hero.belongings.backpack.items).toEqual([]);
  });
});

describe('燃烧镖扔到地上', () => {
  test('可燃的格子起火，镖用掉', () => {
    const addBlob = vi.spyOn(GameScene, 'addBlob').mockImplementation(() => {});
    writableGrid.flamable.fill(true);
    const dart = new IncendiaryDart();
    throwing(dart);
    dart.onThrow(target);
    expect(addBlob).toHaveBeenCalledOnce();
    expect(heapItems(target)).toEqual([]);
    addBlob.mockRestore();
    writableGrid.flamable.fill(false);
  });

  test('不可燃时落在地上；没打中目标时也落在地上', () => {
    expect(LevelGrid.flamable[target]).toBe(false);
    const dart = new IncendiaryDart();
    throwing(dart);
    dart.onThrow(target);
    expect(heapItems(target)).toEqual([dart]);
    putMob(new TestMob(), target + 1);
    vi.spyOn(scene.hero, 'shoot').mockReturnValue(false);
    dart.onThrow(target + 1);
    expect(heapItems(target + 1)).toEqual([dart]);
  });
});

describe('回旋镖', () => {
  test('数值随等级变，力量要求不变；耐久 8 乘（16 减等级）', () => {
    const one = new Boomerang();
    expect([one.min(), one.max(), one.STR, one.stackable, one.isUpgradable()]).toEqual([
      1,
      4,
      10,
      false,
      true,
    ]);
    one.upgradeBy(3);
    expect([one.min(), one.max(), one.STR]).toEqual([4, 10, 10]);
    expect([one.maxDurabilityAt(0), one.maxDurabilityAt(16)]).toEqual([128, 8]);
    while (!one.isBroken()) {
      one.use();
    }
    expect([one.min(), one.max()]).toEqual([1, 4]);
  });

  test('没打中时飞回背包', () => {
    putMob(new TestMob(), target);
    vi.spyOn(scene.hero, 'shoot').mockReturnValue(false);
    const one = new Boomerang();
    throwing(one);
    one.onThrow(target);
    expect(scene.hero.belongings.backpack.items).toEqual([one]);
    expect(heapItems(target)).toEqual([]);
  });

  test('背包满了就掉在脚下', () => {
    scene.hero.belongings.backpack.size = 0;
    putMob(new TestMob(), target);
    vi.spyOn(scene.hero, 'shoot').mockReturnValue(false);
    const one = new Boomerang();
    throwing(one);
    one.onThrow(target);
    expect(heapItems(scene.center)).toEqual([one]);
  });

  test('打中时飞回来；拿在手里扔的回到手里，并退回卸下花的 1 回合', () => {
    const { hero } = scene;
    const mob = putMob(new TestMob(), target);
    const one = new Boomerang();
    hero.belongings.weapon = one;
    vi.spyOn(hero, 'shoot').mockImplementation(() => {
      hero.rangedWeapon = one;
      one.proc(hero, mob, 1);
      hero.rangedWeapon = null;
      return true;
    });
    const spent = vi.spyOn(hero, 'spend');
    throwing(one);
    one.cast(hero, target);
    finish();
    expect(hero.belongings.weapon).toBe(one);
    expect(hero.belongings.backpack.items).toEqual([]);
    expect(spent).toHaveBeenCalledWith(-1);
  });

  test('拿在手里打人时不飞', () => {
    const one = new Boomerang();
    scene.hero.belongings.weapon = one;
    one.proc(scene.hero, scene.hero, 1);
    expect(scene.view.events.filter((event) => event.kind === 'missile')).toEqual([]);
  });
});

describe('装备投掷武器', () => {
  test.each([
    [HeroClass.WARRIOR, false],
    [HeroClass.MAGE, false],
    [HeroClass.ROGUE, true],
    [HeroClass.HUNTRESS, true],
  ])('%s 有没有装备这一项：%s', (heroClass, can) => {
    scene.hero.heroClass = heroClass;
    expect(new Dart().actions(scene.hero).includes('EQUIP')).toBe(can);
  });

  test.each([
    [0, true],
    [1, false],
  ])('先问玩家，选第 %d 项', (option, equipped) => {
    const darts = new Dart(2);
    darts.collect(scene.hero.belongings.backpack);
    expect(darts.doEquip(scene.hero)).toBe(false);
    expect(scene.hero.belongings.weapon).toBeNull();
    const question = scene.view.questions.at(-1);
    answerQuestion(question?.id ?? 0, { option });
    expect(scene.hero.belongings.weapon === darts).toBe(equipped);
  });

  test('女猎手扔飞镖时力量要求少算 2，战士的命中多算 3', () => {
    const { hero } = scene;
    const stars = new Shuriken();
    hero.STRValue = 11;
    hero.heroClass = HeroClass.HUNTRESS;
    expect([stars.acuracyFactor(hero), stars.speedFactor(hero)]).toEqual([1, 0.5]);
    hero.heroClass = HeroClass.WARRIOR;
    expect(stars.acuracyFactor(hero)).toBeCloseTo(1 / 1.5 ** 5, 10);
    expect(stars.speedFactor(hero)).toBeCloseTo(0.5 * 1.2 ** 2, 10);
  });

  test('说明里写平均伤害和力量不足', () => {
    const axes = new Tamahawk(2);
    axes.collect(scene.hero.belongings.backpack);
    expect(axes.info()).toContain('12 points per hit');
    expect(axes.info()).toContain('inadequate strength');
  });
});
