// 对应 [ScaleArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/ScaleArmor.java#ScaleArmor,desc)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Armor } from '@logic/items/armor/Armor';
import { t } from '@logic/items/armor/i18n';

const NAME = () => t('ScaleArmor.name');

export class ScaleArmor extends Armor {
  constructor() {
    super(4);
    this.nameText = NAME;
    this.imageValue = ItemSpriteSheet.ARMOR_SCALE;
  }

  override desc(): string {
    return t('ScaleArmor.info');
  }
}
