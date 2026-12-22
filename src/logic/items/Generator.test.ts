// 覆盖：[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#categoryProbs,reset,random,randomArmor,randomWeapon,Category,superClass)。

import type { GeneratedClasses } from '@logic/items/Generator';
import type { ItemClass } from '@logic/items/Item';
import { itemChances } from '@content/item-chances';
import { ItemCategory } from '@content/ItemCategory';
import { Dungeon } from '@logic/Dungeon';
import { Armor } from '@logic/items/armor/Armor';
import { ClothArmor } from '@logic/items/armor/ClothArmor';
import { PlateArmor } from '@logic/items/armor/PlateArmor';
import { Food } from '@logic/items/food/Food';
import { Generator } from '@logic/items/Generator';
import { Gold } from '@logic/items/Gold';
import { Item } from '@logic/items/Item';
import { PotionOfHealing } from '@logic/items/potions/PotionOfHealing';
import { RingOfHaggler } from '@logic/items/rings/RingOfHaggler';
import { ScrollOfRecharging } from '@logic/items/scrolls/ScrollOfRecharging';
import { WandOfMagicMissile } from '@logic/items/wands/WandOfMagicMissile';
import { Dagger } from '@logic/items/weapon/melee/Dagger';
import { Random } from '@logic/outside';
import { FirebloomSeed } from '@logic/plants/Firebloom';
import { newItemWorld } from '@logic/testing/item-world';
import { NotRegisteredError } from '@shared/NotRegisteredError';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

function every<Id extends string, T extends Item>(
  chances: readonly { readonly id: Id }[],
  cl: ItemClass<T>,
): Readonly<Record<string, ItemClass<T>>> {
  return Object.fromEntries(chances.map(({ id }) => [id, cl]));
}

function isComplete(classes: object): classes is GeneratedClasses {
  return ItemCategory.values.every((category) => category in classes);
}

// 每个大类里的各个编号都用同一个类，只看抽取的规则。
function registerSamples(overrides: object = {}): void {
  const classes: object = {
    WEAPON: every(itemChances.WEAPON, Dagger),
    ARMOR: every(itemChances.ARMOR, ClothArmor),
    POTION: every(itemChances.POTION, PotionOfHealing),
    SCROLL: every(itemChances.SCROLL, ScrollOfRecharging),
    WAND: every(itemChances.WAND, WandOfMagicMissile),
    RING: every(itemChances.RING, RingOfHaggler),
    SEED: every(itemChances.SEED, FirebloomSeed),
    FOOD: every(itemChances.FOOD, Food),
    GOLD: every(itemChances.GOLD, Gold),
    MISC: every(itemChances.MISC, Item),
    ...overrides,
  };
  if (!isComplete(classes)) {
    throw new TypeError('少了大类');
  }
  Generator.register(classes);
}

afterEach(() => {
  vi.restoreAllMocks();
});

beforeEach(() => {
  newItemWorld();
});

// 换成固定的抽取结果，记下每次的权重。
function spyChances(...picks: readonly (number | ItemCategory)[]): unknown[] {
  const seen: unknown[] = [];
  let i = 0;
  vi.spyOn(Random, 'chances').mockImplementation((chances: unknown) => {
    seen.push(chances instanceof Map ? Object.fromEntries(chances) : chances);
    i += 1;
    return picks[i - 1] ?? 0;
  });
  return seen;
}

test('没有登记、没有 reset 时抛错', () => {
  Generator.reset();
  expect(() => Generator.randomOf('GOLD')).toThrow(NotRegisteredError);
  newItemWorld();
  registerSamples();
  expect(() => Generator.randomOf('GOLD')).toThrow(/reset/);
});

describe('登记以后', () => {
  beforeEach(() => {
    registerSamples();
    Generator.reset();
  });

  test('每个大类造出自己的物品，并且属于那个大类', () => {
    for (const category of ItemCategory.values) {
      expect(Generator.randomOf(category).category()).toBe(category);
    }
  });

  test('先按现在的权重抽大类，再抽具体的类；每造一件，大类的权重减半', () => {
    const seen = spyChances('GOLD', 0, 0, 'MISC', 1);
    expect(Generator.random()).toBeInstanceOf(Gold);
    expect(seen[0]).toMatchObject({ WEAPON: 15, FOOD: 0, GOLD: 50, MISC: 5 });
    expect(seen[1]).toEqual([1]);
    // 指定大类时也减半。
    Generator.randomOf('GOLD');
    Generator.random();
    expect(seen[3]).toMatchObject({ GOLD: 12.5, MISC: 5 });
    expect(seen[4]).toEqual([2, 1]);
  });

  test('reset 恢复权重', () => {
    Generator.randomOf('GOLD');
    Generator.reset();
    const seen = spyChances('GOLD');
    Generator.random();
    expect(seen[0]).toMatchObject({ GOLD: 50 });
  });

  test('造出来以后调用物品自己的 random；直接指定类时不改权重', () => {
    const random = vi.spyOn(Gold.prototype, 'random');
    expect(Generator.randomOf('GOLD')).toBeInstanceOf(Gold);
    expect(random).toHaveBeenCalledTimes(1);
    Generator.reset();
    expect(Generator.randomItem(Gold)).toBeInstanceOf(Gold);
    expect(random).toHaveBeenCalledTimes(2);
    const seen = spyChances('GOLD');
    Generator.random();
    expect(seen[0]).toMatchObject({ GOLD: 50 });
  });
});

describe('武器和护甲抽两件', () => {
  beforeEach(() => {
    registerSamples({
      ARMOR: {
        ...every(itemChances.ARMOR, ClothArmor),
        'items.armor.PlateArmor': PlateArmor,
      },
    });
    Generator.reset();
  });

  test('留下力量要求更接近的；先造两件，再依次随机', () => {
    const order: string[] = [];
    vi.spyOn(ClothArmor.prototype, 'random').mockImplementation(function random(this: ClothArmor) {
      order.push('cloth');
      return this;
    });
    const plate = Object.getOwnPropertyDescriptor(PlateArmor.prototype, 'random');
    expect(plate).toBeUndefined();
    // 板甲随机升级以后力量要求会变，这里固定住。
    vi.spyOn(Armor.prototype, 'random').mockImplementation(function random(this: Armor) {
      return this;
    });
    // 英雄的力量是 10：布甲要 9，板甲要 17。
    spyChances(0, 4);
    expect(Generator.randomArmor()).toBeInstanceOf(ClothArmor);
    spyChances(4, 0);
    expect(Generator.randomOf('ARMOR')).toBeInstanceOf(ClothArmor);
    // 多了 8 瓶力量药水，就更接近板甲。
    Dungeon.potionOfStrength = 8;
    spyChances(0, 4);
    expect(Generator.randomArmor()).toBeInstanceOf(PlateArmor);
    spyChances(4, 0);
    expect(Generator.randomArmor()).toBeInstanceOf(PlateArmor);
    // 正好在中间时要第二件。
    Dungeon.potionOfStrength = 3;
    spyChances(0, 4);
    expect(Generator.randomArmor()).toBeInstanceOf(PlateArmor);
    spyChances(4, 0);
    expect(Generator.randomArmor()).toBeInstanceOf(ClothArmor);
  });

  test('武器也抽两次', () => {
    const seen = spyChances(0, 0);
    expect(Generator.randomOf('WEAPON')).toBeInstanceOf(Dagger);
    expect(seen.filter((chances) => Array.isArray(chances) && chances.length === 18)).toHaveLength(
      2,
    );
  });
});

test.todo(
  '在 register/ 里登记全部编号对应的类：等武器、护甲、法杖、戒指、药水、卷轴、种子、炸弹、蜂蜜罐都移植以后加上',
);
