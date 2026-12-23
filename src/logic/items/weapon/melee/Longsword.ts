// 对应 [Longsword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/Longsword.java#Longsword,desc)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { MeleeWeapon } from '@logic/items/weapon/melee/MeleeWeapon';
import { t } from '@logic/items/weapon/melee/i18n';

const NAME = () => t('Longsword.name');

export class Longsword extends MeleeWeapon {
  constructor() {
    super(4, 1, 1);
    this.nameText = NAME;
    this.imageValue = ItemSpriteSheet.LONG_SWORD;
  }

  override desc(): string {
    return t('Longsword.info');
  }
}
