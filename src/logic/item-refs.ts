// 画面和界面用编号指一件物品，见 [物品编号](/docs/architecture/logic-core.md#物品编号)。

import type { ItemRef } from '@logic/GameEvent';
import type { Item } from '@logic/items/Item';
import { Dungeon } from '@logic/Dungeon';
import { onReset } from '@logic/reset';

let refs = new WeakMap<Item, ItemRef>();
let last: ItemRef = 0;

onReset(() => {
  refs = new WeakMap();
  last = 0;
});

// 同一件物品总是得到同一个编号。编号不进存档，读档以后是新的物品、新的编号。
export function itemRef(item: Item): ItemRef {
  let ref = refs.get(item);
  if (ref === undefined) {
    last += 1;
    ref = last;
    refs.set(item, ref);
  }
  return ref;
}

// 只在英雄的装备和背包里找，包括背包里的袋子和袋子里的物品。找不到返回 null，表示编号已经失效。
export function itemOf(ref: ItemRef): Item | null {
  for (const item of Dungeon.hero.belongings) {
    if (refs.get(item) === ref) {
      return item;
    }
  }
  return null;
}
