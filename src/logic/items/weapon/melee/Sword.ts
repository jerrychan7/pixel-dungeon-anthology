// 对应 [Sword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/Sword.java#Sword,desc)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { MeleeWeapon } from '@logic/items/weapon/melee/MeleeWeapon';
import { t } from '@logic/items/weapon/melee/i18n';

const NAME = () => t('Sword.name');

export class Sword extends MeleeWeapon {
  constructor() {
    super(3, 1, 1);
    this.nameText = NAME;
    this.imageValue = ItemSpriteSheet.SWORD;
  }

  override desc(): string {
    return t('Sword.info');
  }
}
