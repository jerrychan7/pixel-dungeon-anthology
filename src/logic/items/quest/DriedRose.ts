// 对应 [DriedRose.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/DriedRose.java#DriedRose,isUpgradable,isIdentified,info)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Item } from '@logic/items/Item';
import { t } from '@logic/items/quest/i18n';

const NAME = () => t('DriedRose.name');

export class DriedRose extends Item {
  constructor() {
    super();
    this.nameText = NAME;
    this.imageValue = ItemSpriteSheet.ROSE;

    this.unique = true;
  }

  override isUpgradable(): boolean {
    return false;
  }

  override isIdentified(): boolean {
    return true;
  }

  override info(): string {
    return t('DriedRose.info');
  }
}
