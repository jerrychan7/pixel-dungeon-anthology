// 对应 [Spear.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/Spear.java#Spear,desc)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { MeleeWeapon } from '@logic/items/weapon/melee/MeleeWeapon';
import { t } from '@logic/items/weapon/melee/i18n';

const NAME = () => t('Spear.name');

export class Spear extends MeleeWeapon {
  constructor() {
    super(2, 1, 1.5);
    this.nameText = NAME;
    this.imageValue = ItemSpriteSheet.SPEAR;
  }

  override desc(): string {
    return t('Spear.info');
  }
}
