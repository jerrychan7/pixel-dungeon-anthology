// 对应 [PotionOfStrength.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfStrength.java#PotionOfStrength,apply,desc,price)。

import { t } from '@logic/items/potions/i18n';
import type { Hero } from '@logic/actors/hero/Hero';
import { Badges } from '@logic/Badges';
import { GLog } from '@logic/GLog';
import { Potion } from '@logic/items/potions/Potion';

// 放在模块里，同一种药水的两个对象拿到同一个函数，逐字段比较时才相等。
const NAME = () => t('PotionOfStrength.name');

export class PotionOfStrength extends Potion {
  constructor() {
    super();
    this.nameText = NAME;
  }

  protected override isBeneficial(): boolean {
    return true;
  }

  protected override apply(hero: Hero): void {
    this.setKnown();

    hero.STRValue += 1;
    hero.sprite.showStatus('positive', t('PotionOfStrength.status'));
    GLog.p(() => t('PotionOfStrength.apply'));

    Badges.validateStrengthAttained();
  }

  override desc(): string {
    return t('PotionOfStrength.desc');
  }

  override price(): number {
    return this.isKnown() ? 100 * this.quantityValue : super.price();
  }
}
