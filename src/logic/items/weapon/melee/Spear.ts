// 对应 [Spear.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/Spear.java#Spear,desc)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { MeleeWeapon } from '@logic/items/weapon/melee/MeleeWeapon';

export class Spear extends MeleeWeapon {
  constructor() {
    super(2, 1, 1.5);
    this.nameValue = 'spear';
    this.imageValue = ItemSpriteSheet.SPEAR;
  }

  override desc(): string {
    return 'A slender wooden rod tipped with sharpened iron.';
  }
}
