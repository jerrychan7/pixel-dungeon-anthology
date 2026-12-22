// 对应 [ClothArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/ClothArmor.java#ClothArmor,desc)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Armor } from '@logic/items/armor/Armor';

export class ClothArmor extends Armor {
  constructor() {
    super(1);
    this.nameValue = 'cloth armor';
    this.imageValue = ItemSpriteSheet.ARMOR_CLOTH;
  }

  override desc(): string {
    return 'This lightweight armor offers basic protection.';
  }
}
