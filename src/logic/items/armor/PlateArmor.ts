// 对应 [PlateArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/PlateArmor.java#PlateArmor,desc)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Armor } from '@logic/items/armor/Armor';
import { t } from '@logic/items/armor/i18n';

const NAME = () => t('PlateArmor.name');

export class PlateArmor extends Armor {
  constructor() {
    super(5);
    this.nameText = NAME;
    this.imageValue = ItemSpriteSheet.ARMOR_PLATE;
  }

  override desc(): string {
    return t('PlateArmor.info');
  }
}
