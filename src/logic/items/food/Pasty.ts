// 对应 [Pasty.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/Pasty.java#Pasty,info,price)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Hunger } from '@logic/actors/buffs/Hunger';
import { Food } from '@logic/items/food/Food';
import { t } from '@logic/items/food/i18n';

const NAME = () => t('Pasty.name');

export class Pasty extends Food {
  constructor() {
    super();
    this.nameText = NAME;
    this.imageValue = ItemSpriteSheet.PASTY;
    this.energy = Hunger.STARVING;
  }

  override info(): string {
    return t('Pasty.info');
  }

  override price(): number {
    return 20 * this.quantityValue;
  }
}
