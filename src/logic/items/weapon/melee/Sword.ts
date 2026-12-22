// 对应 [Sword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/Sword.java#Sword,desc)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { MeleeWeapon } from '@logic/items/weapon/melee/MeleeWeapon';

export class Sword extends MeleeWeapon {
  constructor() {
    super(3, 1, 1);
    this.nameValue = 'sword';
    this.imageValue = ItemSpriteSheet.SWORD;
  }

  override desc(): string {
    return 'The razor-sharp length of steel blade shines reassuringly.';
  }
}
