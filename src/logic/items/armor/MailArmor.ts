// 对应 [MailArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/MailArmor.java#MailArmor,desc)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Armor } from '@logic/items/armor/Armor';
import { t } from '@logic/items/armor/i18n';

const NAME = () => t('MailArmor.name');

export class MailArmor extends Armor {
  constructor() {
    super(3);
    this.nameText = NAME;
    this.imageValue = ItemSpriteSheet.ARMOR_MAIL;
  }

  override desc(): string {
    return t('MailArmor.info');
  }
}
