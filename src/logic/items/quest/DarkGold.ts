// 对应 [DarkGold.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/DarkGold.java#DarkGold,isUpgradable,isIdentified,info,price)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Item } from '@logic/items/Item';

export class DarkGold extends Item {
  constructor() {
    super();
    this.nameValue = 'dark gold ore';
    this.imageValue = ItemSpriteSheet.ORE;

    this.stackable = true;
    this.unique = true;
  }

  override isUpgradable(): boolean {
    return false;
  }

  override isIdentified(): boolean {
    return true;
  }

  override info(): string {
    return (
      "This metal is called dark not because of its color (it doesn't differ from the normal gold), " +
      'but because it melts under the daylight, making it useless on the surface.'
    );
  }

  override price(): number {
    return this.quantityValue;
  }
}
