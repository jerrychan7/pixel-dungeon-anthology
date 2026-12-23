// 对应 [DarkGold.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/DarkGold.java#DarkGold,isUpgradable,isIdentified,info,price)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Item } from '@logic/items/Item';
import { t } from '@logic/items/quest/i18n';

const NAME = () => t('DarkGold.name');

export class DarkGold extends Item {
  constructor() {
    super();
    this.nameText = NAME;
    this.imageValue = ItemSpriteSheet.ORE;

    this.stackable = true;
    this.unique = true;
  }

  override isUpgradable(): boolean {
    return false;
  }

  override isIdentified(): boolean {
    return true;
  }

  override info(): string {
    return t('DarkGold.info');
  }

  override price(): number {
    return this.quantityValue;
  }
}
