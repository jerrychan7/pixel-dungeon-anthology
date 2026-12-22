// 对应 [Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#Generator,categoryProbs,reset,random,randomArmor,randomWeapon)。
// 大类的名字和次序在 src/content/ItemCategory.ts，两张权重表在 src/content/item-chances.ts。
// 编号对应的类由 register 收下，这里不引用任何具体的物品。

import type { Armor } from '@logic/items/armor/Armor';
import type { Food } from '@logic/items/food/Food';
import type { Gold } from '@logic/items/Gold';
import type { Item, ItemClass } from '@logic/items/Item';
import type { Potion } from '@logic/items/potions/Potion';
import type { Ring } from '@logic/items/rings/Ring';
import type { Scroll } from '@logic/items/scrolls/Scroll';
import type { Wand } from '@logic/items/wands/Wand';
import type { Weapon } from '@logic/items/weapon/Weapon';
import type { PlantSeed } from '@logic/plants/Plant';
import { categoryChances, itemChances } from '@content/item-chances';
import { ItemCategory } from '@content/ItemCategory';
import { classOf } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { Random } from '@logic/outside';
import { onReset } from '@logic/reset';
import { at, present } from '@shared/at';
import { NotRegisteredError } from '@shared/NotRegisteredError';

// 每个大类造出来的是什么。
export interface GeneratedItems {
  WEAPON: Weapon;
  ARMOR: Armor;
  POTION: Potion;
  SCROLL: Scroll;
  WAND: Wand;
  RING: Ring;
  SEED: PlantSeed;
  FOOD: Food;
  GOLD: Gold;
  MISC: Item;
}

// 概率表里的每个编号对应的类。漏一个，类型检查就报错。
export type GeneratedClasses = {
  readonly [C in ItemCategory]: Readonly<
    Record<(typeof itemChances)[C][number]['id'], ItemClass<GeneratedItems[C]>>
  >;
};

type ClassesOfCategory = {
  readonly [C in ItemCategory]: ReadonlyMap<string, ItemClass<GeneratedItems[C]>>;
};

function toMap<T extends Item>(
  classes: Readonly<Record<string, ItemClass<T>>>,
): ReadonlyMap<string, ItemClass<T>> {
  return new Map(Object.entries(classes));
}

let registered: ClassesOfCategory | null = null;

// 大类现在的权重，每造一件就减半。空的表示还没有调用过 reset。
const categoryProbs = new Map<ItemCategory, number>();

onReset(() => {
  registered = null;
  categoryProbs.clear();
});

// 按权重挑一个类，造出来，还没有随机等级和数量。
function create<C extends ItemCategory>(category: C): GeneratedItems[C] {
  if (registered === null) {
    throw new NotRegisteredError('Generator：还没有登记各个大类的物品。');
  }
  const chances: readonly { readonly id: string; readonly chance: number }[] =
    itemChances[category];
  const { id } = at(chances, Random.chances(chances.map(({ chance }) => chance)));
  const cl = registered[category].get(id);
  if (cl === undefined) {
    throw new NotRegisteredError(`Generator：${id} 还没有登记。`);
  }
  return new cl();
}

// 造两件，留下力量要求更接近的那件，一样近时要第二件。
function closerToStrength<C extends 'WEAPON' | 'ARMOR'>(category: C): GeneratedItems[C] {
  const curStr = classOf('Hero').STARTING_STR + Dungeon.potionOfStrength;

  const first = create(category);
  const second = create(category);

  first.random();
  second.random();

  return Math.abs(curStr - first.STR) < Math.abs(curStr - second.STR) ? first : second;
}

export class Generator {
  // 每个大类逐个写出来，类型检查才能对上各自的类。
  static register(classes: GeneratedClasses): void {
    registered = {
      WEAPON: toMap(classes.WEAPON),
      ARMOR: toMap(classes.ARMOR),
      POTION: toMap(classes.POTION),
      SCROLL: toMap(classes.SCROLL),
      WAND: toMap(classes.WAND),
      RING: toMap(classes.RING),
      SEED: toMap(classes.SEED),
      FOOD: toMap(classes.FOOD),
      GOLD: toMap(classes.GOLD),
      MISC: toMap(classes.MISC),
    };
  }

  // 恢复大类的权重。每次换层、读档之前调用，权重不进存档。
  static reset(): void {
    for (const category of ItemCategory.values) {
      categoryProbs.set(category, categoryChances[category]);
    }
  }

  static random(): Item {
    return Generator.randomOf(Random.chances(categoryProbs));
  }

  // 原版的 random(Category)。指定大类时，它的权重同样减半。
  static randomOf<C extends ItemCategory>(category: C): GeneratedItems[C];
  static randomOf(category: ItemCategory): Item {
    const prob = present(categoryProbs.get(category), 'Generator 的大类权重，要先调用 reset');
    categoryProbs.set(category, prob / 2);

    switch (category) {
      case ItemCategory.ARMOR:
        return Generator.randomArmor();
      case ItemCategory.WEAPON:
        return Generator.randomWeapon();
      case ItemCategory.POTION:
      case ItemCategory.SCROLL:
      case ItemCategory.WAND:
      case ItemCategory.RING:
      case ItemCategory.SEED:
      case ItemCategory.FOOD:
      case ItemCategory.GOLD:
      case ItemCategory.MISC:
        return create(category).random();
    }
  }

  // 原版的 random(Class)，不改权重。
  static randomItem<T extends Item>(cl: ItemClass<T>): T {
    return new cl().random();
  }

  static randomArmor(): Armor {
    return closerToStrength(ItemCategory.ARMOR);
  }

  static randomWeapon(): Weapon {
    return closerToStrength(ItemCategory.WEAPON);
  }
}
