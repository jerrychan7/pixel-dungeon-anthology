// 对应 [Glaive.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/Glaive.java#Glaive,desc)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { MeleeWeapon } from '@logic/items/weapon/melee/MeleeWeapon';

export class Glaive extends MeleeWeapon {
  constructor() {
    super(5, 1, 1);
    this.nameValue = 'glaive';
    this.imageValue = ItemSpriteSheet.GLAIVE;
  }

  override desc(): string {
    return 'A polearm consisting of a sword blade on the end of a pole.';
  }
}
