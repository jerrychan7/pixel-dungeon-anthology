// 对应 [SeedPouch.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/SeedPouch.java#SeedPouch,grab,price,info)。

import type { Item } from '@logic/items/Item';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Bag } from '@logic/items/bags/Bag';
import { PlantSeed } from '@logic/plants/Plant';

export class SeedPouch extends Bag {
  constructor() {
    super();
    this.nameValue = 'seed pouch';
    this.imageValue = ItemSpriteSheet.POUCH;

    this.size = 8;
  }

  override grab(item: Item): boolean {
    return item instanceof PlantSeed;
  }

  override price(): number {
    return 50;
  }

  override info(): string {
    return 'This small velvet pouch allows you to store any number of seeds in it. Very convenient.';
  }
}
