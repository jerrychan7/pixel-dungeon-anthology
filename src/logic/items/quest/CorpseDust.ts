// 对应 [CorpseDust.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/CorpseDust.java#CorpseDust,isUpgradable,isIdentified,info)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Item } from '@logic/items/Item';
import { t } from '@logic/items/quest/i18n';

const NAME = () => t('CorpseDust.name');

export class CorpseDust extends Item {
  constructor() {
    super();
    this.nameText = NAME;
    this.imageValue = ItemSpriteSheet.DUST;

    this.cursed = true;
    this.cursedKnown = true;
    this.unique = true;
  }

  override isUpgradable(): boolean {
    return false;
  }

  override isIdentified(): boolean {
    return true;
  }

  override info(): string {
    return t('CorpseDust.info');
  }
}
