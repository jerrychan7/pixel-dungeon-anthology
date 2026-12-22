// 对应 [WandHolster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/WandHolster.java#WandHolster,grab,collect,onDetach,price,info)。

import type { Item } from '@logic/items/Item';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Bag } from '@logic/items/bags/Bag';
import { Wand } from '@logic/items/wands/Wand';

export class WandHolster extends Bag {
  constructor() {
    super();
    this.nameValue = 'wand holster';
    this.imageValue = ItemSpriteSheet.HOLSTER;

    this.size = 12;
  }

  override grab(item: Item): boolean {
    return item instanceof Wand;
  }

  override collect(container: Bag): boolean {
    if (!super.collect(container)) {
      return false;
    }
    if (this.owner !== null) {
      for (const wand of this.wands()) {
        wand.charge(this.owner);
      }
    }
    return true;
  }

  // 和原版一样没有调用父类，主人留着没清。
  override onDetach(): void {
    for (const wand of this.wands()) {
      wand.stopCharging();
    }
  }

  private wands(): Wand[] {
    return this.items.map((item) => {
      if (!(item instanceof Wand)) {
        throw new TypeError(`法杖袋里的 ${item.name()} 不是法杖。`);
      }
      return item;
    });
  }

  override price(): number {
    return 50;
  }

  override info(): string {
    return (
      'This slim holder is made of leather of some exotic animal. ' +
      `It allows to compactly carry up to ${this.size} wands.`
    );
  }
}
