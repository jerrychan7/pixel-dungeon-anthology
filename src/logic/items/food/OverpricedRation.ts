// 对应 [OverpricedRation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/OverpricedRation.java#OverpricedRation,info,price)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Hunger } from '@logic/actors/buffs/Hunger';
import { Food } from '@logic/items/food/Food';
import { t } from '@logic/items/food/i18n';

const NAME = () => t('OverpricedRation.name');
const EATEN = () => t('OverpricedRation.eaten');

export class OverpricedRation extends Food {
  constructor() {
    super();
    this.nameText = NAME;
    this.imageValue = ItemSpriteSheet.OVERPRICED;
    this.energy = Hunger.STARVING - Hunger.HUNGRY;
    this.message = EATEN;
  }

  override info(): string {
    return t('OverpricedRation.info');
  }

  override price(): number {
    return 20 * this.quantityValue;
  }
}
