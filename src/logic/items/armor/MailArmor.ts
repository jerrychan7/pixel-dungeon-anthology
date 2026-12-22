// 对应 [MailArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/MailArmor.java#MailArmor,desc)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Armor } from '@logic/items/armor/Armor';

export class MailArmor extends Armor {
  constructor() {
    super(3);
    this.nameValue = 'mail armor';
    this.imageValue = ItemSpriteSheet.ARMOR_MAIL;
  }

  override desc(): string {
    return 'Interlocking metal links make for a tough but flexible suit of armor.';
  }
}
