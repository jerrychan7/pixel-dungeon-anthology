// 对应 [ScrollHolder.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/ScrollHolder.java#ScrollHolder,grab,price,info)。

import type { Item } from '@logic/items/Item';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Bag } from '@logic/items/bags/Bag';
import { Scroll } from '@logic/items/scrolls/Scroll';

export class ScrollHolder extends Bag {
  constructor() {
    super();
    this.nameValue = 'scroll holder';
    this.imageValue = ItemSpriteSheet.HOLDER;

    this.size = 12;
  }

  override grab(item: Item): boolean {
    return item instanceof Scroll;
  }

  override price(): number {
    return 50;
  }

  override info(): string {
    return (
      'You can place any number of scrolls into this tubular container. ' +
      'It saves room in your backpack and protects scrolls from fire.'
    );
  }
}
