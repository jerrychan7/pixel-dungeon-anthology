// 对应 [Knuckles.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/Knuckles.java#Knuckles,desc)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { MeleeWeapon } from '@logic/items/weapon/melee/MeleeWeapon';

export class Knuckles extends MeleeWeapon {
  constructor() {
    super(1, 1, 0.5);
    this.nameValue = 'knuckleduster';
    this.imageValue = ItemSpriteSheet.KNUCKLEDUSTER;
  }

  override desc(): string {
    return 'A piece of iron shaped to fit around the knuckles.';
  }
}
