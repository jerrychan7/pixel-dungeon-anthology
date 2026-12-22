// 对应 [Mace.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/Mace.java#Mace,desc)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { MeleeWeapon } from '@logic/items/weapon/melee/MeleeWeapon';

export class Mace extends MeleeWeapon {
  constructor() {
    super(3, 1, 0.8);
    this.nameValue = 'mace';
    this.imageValue = ItemSpriteSheet.MACE;
  }

  override desc(): string {
    return 'The iron head of this weapon inflicts substantial damage.';
  }
}
