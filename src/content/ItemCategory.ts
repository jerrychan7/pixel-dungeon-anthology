// 对应 [Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#Category,WEAPON,ARMOR,POTION,SCROLL,WAND,RING,SEED,FOOD,GOLD,MISC,order) 的名字和次序。
// 权重在 item-chances.ts；原版的 superClass 换成物品自己的 category 方法。

// 按原版的声明次序排列，背包里的物品按这个次序排。
const names = {
  WEAPON: 'WEAPON',
  ARMOR: 'ARMOR',
  POTION: 'POTION',
  SCROLL: 'SCROLL',
  WAND: 'WAND',
  RING: 'RING',
  SEED: 'SEED',
  FOOD: 'FOOD',
  GOLD: 'GOLD',
  MISC: 'MISC',
} as const;

export type ItemCategory = keyof typeof names;

const values: readonly ItemCategory[] = Object.values(names);

// 在次序里的位置，小的排在前面。
function order(category: ItemCategory): number {
  return values.indexOf(category);
}

export const ItemCategory = { ...names, values, order };
