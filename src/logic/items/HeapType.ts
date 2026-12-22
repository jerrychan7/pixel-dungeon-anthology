// 对应 [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#Type,HEAP,FOR_SALE,CHEST,LOCKED_CHEST,CRYSTAL_CHEST,TOMB,SKELETON,MIMIC,HIDDEN)。
// 单独一个文件：Level、RegularLevel 只用到名字，不用为此引用 Heap。

const names = {
  HEAP: 'HEAP',
  FOR_SALE: 'FOR_SALE',
  CHEST: 'CHEST',
  LOCKED_CHEST: 'LOCKED_CHEST',
  CRYSTAL_CHEST: 'CRYSTAL_CHEST',
  TOMB: 'TOMB',
  SKELETON: 'SKELETON',
  MIMIC: 'MIMIC',
  HIDDEN: 'HIDDEN',
} as const;

export type HeapType = keyof typeof names;

const values: readonly HeapType[] = Object.values(names);

export const HeapType = { ...names, values };
