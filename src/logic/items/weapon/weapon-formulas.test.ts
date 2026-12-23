// 覆盖：[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#STR,ACU,DLY,acuracyFactor,speedFactor,damageRoll,random,glowing)。

import type { ItemScene } from '@logic/testing/item-scene';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { KindOfWeapon } from '@logic/items/KindOfWeapon';
import { Enchantment, Weapon } from '@logic/items/weapon/Weapon';
import { openItemScene } from '@logic/testing/item-scene';
import { pick, useRolls } from '@logic/testing/rolls';

let scene: ItemScene;

beforeEach(() => {
  scene = openItemScene();
});

afterEach(() => {
  vi.restoreAllMocks();
});

// 不改任何默认值的近战武器和投掷武器。
class Plain extends Weapon {
  override min(): number {
    return 1;
  }
  override max(): number {
    return 1;
  }
}

class Thrown extends Plain {
  override isMissile(): boolean {
    return true;
  }
}

function hero(heroClass: HeroClass, str = 10) {
  scene.hero.heroClass = heroClass;
  scene.hero.STRValue = str;
  return scene.hero;
}

test('默认要求力量 10，命中和耗时的系数是 1', () => {
  const weapon = new Plain();
  const warrior = hero(HeroClass.WARRIOR);
  expect([weapon.STR, weapon.acuracyFactor(warrior), weapon.speedFactor(warrior)]).toEqual([
    10, 1, 1,
  ]);
});

describe('力量不够时', () => {
  // 战士用投掷武器多算 3 点负担，女猎手少算 2 点。每点负担命中除以 1.5。
  test.each<[HeroClass, number, number]>([
    [HeroClass.WARRIOR, 10, 1 / 1.5 ** 3],
    [HeroClass.HUNTRESS, 12, 1],
    [HeroClass.HUNTRESS, 13, 1 / 1.5],
    [HeroClass.MAGE, 11, 1 / 1.5],
  ])('%s 投掷要求 %i 力量的武器，命中系数 %f', (heroClass, required, factor) => {
    const weapon = new Thrown();
    weapon.STR = required;
    expect(weapon.acuracyFactor(hero(heroClass))).toBeCloseTo(factor, 10);
  });

  // 每点负担耗时乘 1.2，只有女猎手投掷时少算 2 点。
  test.each<[typeof Plain, HeroClass, number, number]>([
    [Plain, HeroClass.WARRIOR, 11, 1.2],
    [Plain, HeroClass.HUNTRESS, 13, 1.2 ** 3],
    [Thrown, HeroClass.HUNTRESS, 13, 1.2],
    [Thrown, HeroClass.WARRIOR, 11, 1.2],
  ])('%o、%s、要求 %i 力量：耗时系数 %f', (Kind, heroClass, required, factor) => {
    const weapon = new Kind();
    weapon.STR = required;
    expect(weapon.speedFactor(hero(heroClass))).toBeCloseTo(factor, 10);
  });
});

// 原版 Random.IntRange(0, 多出的力量)。
test.each<[number, number, number]>([
  [1, 0, 10],
  [1, 1, 11],
  [3, 0, 10],
])('多出 %i 点力量、取第 %i 个结果时伤害是 %i', (extra, index, damage) => {
  vi.spyOn(KindOfWeapon.prototype, 'damageRoll').mockReturnValue(10);
  const rolls = useRolls(scene.view, [pick(index, extra + 1)]);
  expect(new Plain().damageRoll(hero(HeroClass.WARRIOR, 10 + extra))).toBe(damage);
  expect(rolls.rest()).toEqual([]);
});

test('力量正好时不加伤害，不取随机数', () => {
  vi.spyOn(KindOfWeapon.prototype, 'damageRoll').mockReturnValue(10);
  useRolls(scene.view, []);
  expect(new Plain().damageRoll(hero(HeroClass.WARRIOR))).toBe(10);
});

// 取的值放在换一个上限就会变结果的地方。
test.each<[number, number, boolean]>([
  [0.4, 3, false],
  [0.6, -3, true],
])('生成：最多改 3 级，随机数 %f 时是 %i 级', (roll, level, cursed) => {
  useRolls(scene.view, [0.3, 0.3, 0.3, roll]);
  const weapon = new Plain().random();
  expect([weapon.level(), weapon.cursed]).toEqual([level, cursed]);
});

test('没有自己颜色的附魔发白光，周期 0.6', () => {
  class Dull extends Enchantment {
    override proc(): boolean {
      return false;
    }
  }
  const weapon = new Plain();
  weapon.enchantWith(new Dull());
  expect(weapon.glowing()).toEqual({ color: 0xffffff, period: 0.6 });
});
