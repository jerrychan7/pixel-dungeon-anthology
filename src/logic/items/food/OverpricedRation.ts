// 对应 [OverpricedRation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/OverpricedRation.java#OverpricedRation,info,price)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Hunger } from '@logic/actors/buffs/Hunger';
import { Food } from '@logic/items/food/Food';

export class OverpricedRation extends Food {
  constructor() {
    super();
    this.nameValue = 'overpriced food ration';
    this.imageValue = ItemSpriteSheet.OVERPRICED;
    this.energy = Hunger.STARVING - Hunger.HUNGRY;
    this.message = 'That food tasted ok.';
  }

  override info(): string {
    return 'It looks exactly like a standard ration of food but smaller.';
  }

  override price(): number {
    return 20 * this.quantityValue;
  }
}
