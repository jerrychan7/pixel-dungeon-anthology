// 对应 [PotionOfExperience.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfExperience.java#PotionOfExperience,apply,desc,price)。

import { t } from '@logic/items/potions/i18n';
import type { Hero } from '@logic/actors/hero/Hero';
import { Potion } from '@logic/items/potions/Potion';

// 放在模块里，同一种药水的两个对象拿到同一个函数，逐字段比较时才相等。
const NAME = () => t('PotionOfExperience.name');

export class PotionOfExperience extends Potion {
  constructor() {
    super();
    this.nameText = NAME;
  }

  protected override isBeneficial(): boolean {
    return true;
  }

  protected override apply(hero: Hero): void {
    this.setKnown();
    hero.earnExp(hero.maxExp() - hero.exp);
  }

  override desc(): string {
    return t('PotionOfExperience.desc');
  }

  override price(): number {
    return this.isKnown() ? 80 * this.quantityValue : super.price();
  }
}
