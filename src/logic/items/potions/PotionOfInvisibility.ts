// 对应 [PotionOfInvisibility.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfInvisibility.java#PotionOfInvisibility,apply,desc,price)。
// 原版的 melt 和 ALPHA 只被精灵调用，归画面，不在这里。

import { t } from '@logic/items/potions/i18n';
import type { Hero } from '@logic/actors/hero/Hero';
import { Assets } from '@content/Assets';
import { Buff } from '@logic/actors/buffs/Buff';
import { Invisibility } from '@logic/actors/buffs/Invisibility';
import { GLog } from '@logic/GLog';
import { Potion } from '@logic/items/potions/Potion';
import { notify } from '@logic/outside';

// 放在模块里，同一种药水的两个对象拿到同一个函数，逐字段比较时才相等。
const NAME = () => t('PotionOfInvisibility.name');

export class PotionOfInvisibility extends Potion {
  constructor() {
    super();
    this.nameText = NAME;
  }

  protected override isBeneficial(): boolean {
    return true;
  }

  protected override apply(hero: Hero): void {
    this.setKnown();
    Buff.affect(hero, Invisibility, Invisibility.DURATION);
    GLog.i(() => t('PotionOfInvisibility.apply'));
    notify({ kind: 'sound', name: Assets.SND_MELD });
  }

  override desc(): string {
    return t('PotionOfInvisibility.desc');
  }

  override price(): number {
    return this.isKnown() ? 40 * this.quantityValue : super.price();
  }
}
