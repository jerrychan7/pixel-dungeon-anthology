// 对应 [Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#Bag,AC_OPEN,owner,items,size,actions,execute,collect,onDetach,isUpgradable,isIdentified,clear,ITEMS,storeInBundle,restoreFromBundle,contains,grab,iterator,index,nested,hasNext,next,ItemIterator) 的全部成员，除了 ItemIterator 的 remove，没有代码用到它。
// ItemIterator 写成生成器方法。

import type { Char } from '@logic/actors/Char';
import type { Hero } from '@logic/actors/hero/Hero';
import type { Bundle } from '@logic/Bundlable';
import { Badges } from '@logic/Badges';
import { itemRef } from '@logic/item-refs';
import { Item } from '@logic/items/Item';
import { notify } from '@logic/outside';
import { at } from '@shared/at';

const ITEMS = 'inventory';

export class Bag extends Item implements Iterable<Item> {
  static readonly AC_OPEN: string = 'OPEN';

  owner: Char | null = null;

  items: Item[] = [];

  size = 1;

  constructor() {
    super();
    this.imageValue = 11;

    this.defaultAction = Bag.AC_OPEN;
  }

  override isBag(): this is Bag {
    return true;
  }

  override execute(hero: Hero, action: string): void {
    if (action === Bag.AC_OPEN) {
      notify({ kind: 'bagOpened', bag: itemRef(this) });
    } else {
      super.execute(hero, action);
    }
  }

  override collect(container: Bag): boolean {
    if (!super.collect(container)) {
      return false;
    }

    this.owner = container.owner;

    // 遍历途中会从外层取出，先复制。
    const outside = [...container.items];
    for (const item of outside) {
      if (this.grab(item)) {
        item.detachAll(container);
        item.collect(this);
      }
    }

    Badges.validateAllBagsBought(this);

    return true;
  }

  override onDetach(): void {
    this.owner = null;
  }

  override isUpgradable(): boolean {
    return false;
  }

  override isIdentified(): boolean {
    return true;
  }

  // 只清空，不调用各件物品的 onDetach。
  clear(): void {
    this.items.length = 0;
  }

  override storeInBundle(bundle: Bundle): void {
    super.storeInBundle(bundle);
    bundle.put(ITEMS, this.items);
  }

  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);
    for (const item of bundle.getCollection(ITEMS)) {
      if (!(item instanceof Item)) {
        throw new TypeError('存档里的背包有一项不是物品，或者没有恢复成功。');
      }
      item.collect(this);
    }
  }

  contains(item: Item): boolean {
    return this.items.some((own) => own === item || (own.isBag() && own.contains(item)));
  }

  // 肯不肯自动收这件物品，由各种小包覆盖。
  grab(_item: Item): boolean {
    return false;
  }

  // 先给出小包自己，再给出里面的。
  *[Symbol.iterator](): Generator<Item, void> {
    for (let i = 0; i < this.items.length; i += 1) {
      const item = at(this.items, i);
      yield item;
      if (item.isBag()) {
        yield* item;
      }
    }
  }
}
