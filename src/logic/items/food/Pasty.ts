// 对应 [Pasty.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/Pasty.java#Pasty,info,price)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Hunger } from '@logic/actors/buffs/Hunger';
import { Food } from '@logic/items/food/Food';

export class Pasty extends Food {
  constructor() {
    super();
    this.nameValue = 'pasty';
    this.imageValue = ItemSpriteSheet.PASTY;
    this.energy = Hunger.STARVING;
  }

  override info(): string {
    return 'This is authentic Cornish pasty with traditional filling of beef and potato.';
  }

  override price(): number {
    return 20 * this.quantityValue;
  }
}
