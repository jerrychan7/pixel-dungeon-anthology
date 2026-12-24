// 对应 [PotionOfLevitation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfLevitation.java#PotionOfLevitation,apply,desc,price)。

import { t } from '@logic/items/potions/i18n';
import type { Hero } from '@logic/actors/hero/Hero';
import { Buff } from '@logic/actors/buffs/Buff';
import { Levitation } from '@logic/actors/buffs/Levitation';
import { GLog } from '@logic/GLog';
import { Potion } from '@logic/items/potions/Potion';

// 放在模块里，同一种药水的两个对象拿到同一个函数，逐字段比较时才相等。
const NAME = () => t('PotionOfLevitation.name');

export class PotionOfLevitation extends Potion {
  constructor() {
    super();
    this.nameText = NAME;
  }

  protected override isBeneficial(): boolean {
    return true;
  }

  protected override apply(hero: Hero): void {
    this.setKnown();
    Buff.affect(hero, Levitation, Levitation.DURATION);
    GLog.i(() => t('PotionOfLevitation.apply'));
  }

  override desc(): string {
    return t('PotionOfLevitation.desc');
  }

  override price(): number {
    return this.isKnown() ? 35 * this.quantityValue : super.price();
  }
}
