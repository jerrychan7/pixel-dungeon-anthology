// 对应 [DwarfToken.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/DwarfToken.java#DwarfToken,isUpgradable,isIdentified,info,price)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Item } from '@logic/items/Item';
import { t } from '@logic/items/quest/i18n';

const NAME = () => t('DwarfToken.name');

export class DwarfToken extends Item {
  constructor() {
    super();
    this.nameText = NAME;
    this.imageValue = ItemSpriteSheet.TOKEN;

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
    return t('DwarfToken.info');
  }

  override price(): number {
    return this.quantityValue * 100;
  }
}
