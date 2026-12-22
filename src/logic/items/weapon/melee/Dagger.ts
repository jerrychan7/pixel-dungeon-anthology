// 对应 [Dagger.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/Dagger.java#Dagger,desc)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { MeleeWeapon } from '@logic/items/weapon/melee/MeleeWeapon';

export class Dagger extends MeleeWeapon {
  constructor() {
    super(1, 1.2, 1);
    this.nameValue = 'dagger';
    this.imageValue = ItemSpriteSheet.DAGGER;
  }

  override desc(): string {
    return 'A simple iron dagger with a well worn wooden handle.';
  }
}
