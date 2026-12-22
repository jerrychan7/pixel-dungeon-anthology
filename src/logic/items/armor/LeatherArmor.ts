// 对应 [LeatherArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/LeatherArmor.java#LeatherArmor,desc)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Armor } from '@logic/items/armor/Armor';

export class LeatherArmor extends Armor {
  constructor() {
    super(2);
    this.nameValue = 'leather armor';
    this.imageValue = ItemSpriteSheet.ARMOR_LEATHER;
  }

  override desc(): string {
    return (
      'Armor made from tanned monster hide. Not as light as cloth armor but provides better ' +
      'protection.'
    );
  }
}
