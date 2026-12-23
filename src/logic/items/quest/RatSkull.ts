// 对应 [RatSkull.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/RatSkull.java#RatSkull,isUpgradable,isIdentified,info,price)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Item } from '@logic/items/Item';
import { t } from '@logic/items/quest/i18n';

const NAME = () => t('RatSkull.name');

export class RatSkull extends Item {
  constructor() {
    super();
    this.nameText = NAME;
    this.imageValue = ItemSpriteSheet.SKULL;

    this.unique = true;
  }

  override isUpgradable(): boolean {
    return false;
  }

  override isIdentified(): boolean {
    return true;
  }

  override info(): string {
    return t('RatSkull.info');
  }

  override price(): number {
    return 100;
  }
}
