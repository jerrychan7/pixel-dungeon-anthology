// 对应 [Quarterstaff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/Quarterstaff.java#Quarterstaff,desc)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { MeleeWeapon } from '@logic/items/weapon/melee/MeleeWeapon';

export class Quarterstaff extends MeleeWeapon {
  constructor() {
    super(2, 1, 1);
    this.nameValue = 'quarterstaff';
    this.imageValue = ItemSpriteSheet.QUARTERSTAFF;
  }

  override desc(): string {
    return 'A staff of hardwood, its ends are shod with iron.';
  }
}
