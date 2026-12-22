// 对应 [Keyring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Keyring.java#Keyring,grab,price,info)。

import type { Item } from '@logic/items/Item';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Bag } from '@logic/items/bags/Bag';
import { Key } from '@logic/items/keys/Key';

export class Keyring extends Bag {
  constructor() {
    super();
    this.nameValue = 'key ring';
    this.imageValue = ItemSpriteSheet.KEYRING;

    this.size = 12;
  }

  override grab(item: Item): boolean {
    return item instanceof Key;
  }

  override price(): number {
    return 50;
  }

  override info(): string {
    return (
      'This is a copper key ring, that lets you keep all your keys ' +
      'separately from the rest of your belongings.'
    );
  }
}
