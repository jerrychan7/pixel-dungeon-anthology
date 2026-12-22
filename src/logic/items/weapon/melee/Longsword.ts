// 对应 [Longsword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/Longsword.java#Longsword,desc)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { MeleeWeapon } from '@logic/items/weapon/melee/MeleeWeapon';

export class Longsword extends MeleeWeapon {
  constructor() {
    super(4, 1, 1);
    this.nameValue = 'longsword';
    this.imageValue = ItemSpriteSheet.LONG_SWORD;
  }

  override desc(): string {
    return 'This towering blade inflicts heavy damage by investing its heft into every cut.';
  }
}
