// 对应 [PlateArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/PlateArmor.java#PlateArmor,desc)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Armor } from '@logic/items/armor/Armor';

export class PlateArmor extends Armor {
  constructor() {
    super(5);
    this.nameValue = 'plate armor';
    this.imageValue = ItemSpriteSheet.ARMOR_PLATE;
  }

  override desc(): string {
    return (
      'Enormous plates of metal are joined together into a suit that provides unmatched ' +
      'protection to any adventurer strong enough to bear its staggering weight.'
    );
  }
}
