// 对应 [ScrollOfIdentify.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfIdentify.java#ScrollOfIdentify,onItemSelected,desc,price)。

import { Badges } from '@logic/Badges';
import { GLog } from '@logic/GLog';
import { Item } from '@logic/items/Item';
import { InventoryScroll } from '@logic/items/scrolls/InventoryScroll';
import { notify } from '@logic/outside';
import { t } from '@logic/items/scrolls/i18n';

const NAME = () => t('ScrollOfIdentify.name');
const TITLE = () => t('ScrollOfIdentify.title');

export class ScrollOfIdentify extends InventoryScroll {
  constructor() {
    super();
    this.nameText = NAME;
    this.inventoryTitle = TITLE;
    this.mode = 'unidentified';
  }

  protected override onItemSelected(item: Item): void {
    notify({ kind: 'identified', at: { char: Item.curUser.sprite.ref, part: 'above' } });

    item.identify();
    GLog.i(() => t('ScrollOfIdentify.itIs', { item: item.toString() }));

    Badges.validateItemLevelAquired(item);
  }

  override desc(): string {
    return t('ScrollOfIdentify.info');
  }

  override price(): number {
    return this.isKnown() ? 30 * this.quantityValue : super.price();
  }
}
