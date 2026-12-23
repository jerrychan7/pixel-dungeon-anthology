// 对应 [ClothArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/ClothArmor.java#ClothArmor,desc)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Armor } from '@logic/items/armor/Armor';
import { t } from '@logic/items/armor/i18n';

const NAME = () => t('ClothArmor.name');

export class ClothArmor extends Armor {
  constructor() {
    super(1);
    this.nameText = NAME;
    this.imageValue = ItemSpriteSheet.ARMOR_CLOTH;
  }

  override desc(): string {
    return t('ClothArmor.info');
  }
}
