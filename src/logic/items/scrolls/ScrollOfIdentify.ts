// 对应 [ScrollOfIdentify.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfIdentify.java#ScrollOfIdentify,onItemSelected,desc,price)。

import { Badges } from '@logic/Badges';
import { GLog } from '@logic/GLog';
import { Item } from '@logic/items/Item';
import { InventoryScroll } from '@logic/items/scrolls/InventoryScroll';
import { notify } from '@logic/outside';

export class ScrollOfIdentify extends InventoryScroll {
  constructor() {
    super();
    this.nameValue = 'Scroll of Identify';
    this.inventoryTitle = 'Select an item to identify';
    this.mode = 'unidentified';
  }

  protected override onItemSelected(item: Item): void {
    notify({ kind: 'identified', at: { char: Item.curUser.sprite.ref, part: 'above' } });

    item.identify();
    GLog.i(`It is ${item.toString()}`);

    Badges.validateItemLevelAquired(item);
  }

  override desc(): string {
    return 'Permanently reveals all of the secrets of a single item.';
  }

  override price(): number {
    return this.isKnown() ? 30 * this.quantityValue : super.price();
  }
}
