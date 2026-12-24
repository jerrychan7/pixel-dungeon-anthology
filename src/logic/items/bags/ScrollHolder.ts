// 对应 [ScrollHolder.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/ScrollHolder.java#ScrollHolder,grab,price,info)。
// 1.9.2a 的改动见 [ScrollHolder.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/bags/ScrollHolder.java#grab)。

import type { Item } from '@logic/items/Item';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Bag } from '@logic/items/bags/Bag';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { ScrollOfWipeOut } from '@logic/items/scrolls/ScrollOfWipeOut';
import { t } from '@logic/items/bags/i18n';

const NAME = () => t('ScrollHolder.name');

export class ScrollHolder extends Bag {
  constructor() {
    super();
    this.nameText = NAME;
    this.imageValue = ItemSpriteSheet.HOLDER;

    this.size = 12;
  }

  override grab(item: Item): boolean {
    return item instanceof Scroll || item instanceof ScrollOfWipeOut;
  }

  override price(): number {
    return 50;
  }

  override info(): string {
    return t('ScrollHolder.info');
  }
}
