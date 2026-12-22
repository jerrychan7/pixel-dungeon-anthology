// 对应 [DriedRose.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/DriedRose.java#DriedRose,isUpgradable,isIdentified,info)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Item } from '@logic/items/Item';

export class DriedRose extends Item {
  constructor() {
    super();
    this.nameValue = 'dried rose';
    this.imageValue = ItemSpriteSheet.ROSE;

    this.unique = true;
  }

  override isUpgradable(): boolean {
    return false;
  }

  override isIdentified(): boolean {
    return true;
  }

  override info(): string {
    return 'The rose has dried long ago, but it has kept all its petals somehow.';
  }
}
