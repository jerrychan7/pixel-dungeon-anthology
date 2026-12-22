// 对应 [ChargrilledMeat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/ChargrilledMeat.java#ChargrilledMeat,cook,info,price)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Hunger } from '@logic/actors/buffs/Hunger';
import { Food } from '@logic/items/food/Food';
import type { MysteryMeat } from '@logic/items/food/MysteryMeat';

export class ChargrilledMeat extends Food {
  constructor() {
    super();
    this.nameValue = 'chargrilled meat';
    this.imageValue = ItemSpriteSheet.STEAK;
    this.energy = Hunger.STARVING - Hunger.HUNGRY;
  }

  // 数量和原来的相同，不改原来的。
  static cook(ingredient: MysteryMeat): ChargrilledMeat {
    const result = new ChargrilledMeat();
    result.quantityValue = ingredient.quantity();
    return result;
  }

  override info(): string {
    return 'It looks like a decent steak.';
  }

  override price(): number {
    return 5 * this.quantityValue;
  }
}
