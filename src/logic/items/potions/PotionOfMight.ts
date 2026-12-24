// 对应 [PotionOfMight.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfMight.java#PotionOfMight,apply,desc,price)。

import { t } from '@logic/items/potions/i18n';
import type { Hero } from '@logic/actors/hero/Hero';
import { Badges } from '@logic/Badges';
import { GLog } from '@logic/GLog';
import { PotionOfStrength } from '@logic/items/potions/PotionOfStrength';

// 放在模块里，同一种药水的两个对象拿到同一个函数，逐字段比较时才相等。
const NAME = () => t('PotionOfMight.name');

export class PotionOfMight extends PotionOfStrength {
  constructor() {
    super();
    this.nameText = NAME;
  }

  protected override apply(hero: Hero): void {
    this.setKnown();

    hero.STRValue += 1;
    hero.HT += 5;
    hero.HP += 5;
    hero.sprite.showStatus('positive', t('PotionOfMight.status'));
    GLog.p(() => t('PotionOfMight.apply'));

    Badges.validateStrengthAttained();
  }

  override desc(): string {
    return t('PotionOfMight.desc');
  }

  override price(): number {
    return this.isKnown() ? 200 * this.quantityValue : super.price();
  }
}
