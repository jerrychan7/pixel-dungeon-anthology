// 对应 [LeatherArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/LeatherArmor.java#LeatherArmor,desc)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Armor } from '@logic/items/armor/Armor';
import { t } from '@logic/items/armor/i18n';

const NAME = () => t('LeatherArmor.name');

export class LeatherArmor extends Armor {
  constructor() {
    super(2);
    this.nameText = NAME;
    this.imageValue = ItemSpriteSheet.ARMOR_LEATHER;
  }

  override desc(): string {
    return t('LeatherArmor.info');
  }
}
