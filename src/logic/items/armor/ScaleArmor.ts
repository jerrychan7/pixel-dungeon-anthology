// 对应 [ScaleArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/ScaleArmor.java#ScaleArmor,desc)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Armor } from '@logic/items/armor/Armor';

export class ScaleArmor extends Armor {
  constructor() {
    super(4);
    this.nameValue = 'scale armor';
    this.imageValue = ItemSpriteSheet.ARMOR_SCALE;
  }

  override desc(): string {
    return 'The metal scales sewn onto a leather vest create a flexible, yet protective armor.';
  }
}
