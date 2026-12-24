// 对应 [PotionOfMindVision.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfMindVision.java#PotionOfMindVision,apply,desc,price)。

import { t } from '@logic/items/potions/i18n';
import type { Hero } from '@logic/actors/hero/Hero';
import { Buff } from '@logic/actors/buffs/Buff';
import { MindVision } from '@logic/actors/buffs/MindVision';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { Potion } from '@logic/items/potions/Potion';

// 放在模块里，同一种药水的两个对象拿到同一个函数，逐字段比较时才相等。
const NAME = () => t('PotionOfMindVision.name');

export class PotionOfMindVision extends Potion {
  constructor() {
    super();
    this.nameText = NAME;
  }

  protected override isBeneficial(): boolean {
    return true;
  }

  protected override apply(hero: Hero): void {
    this.setKnown();
    Buff.affect(hero, MindVision, MindVision.DURATION);
    Dungeon.observe();

    if (Dungeon.level.mobs.size > 0) {
      GLog.i(() => t('PotionOfMindVision.others'));
    } else {
      GLog.i(() => t('PotionOfMindVision.alone'));
    }
  }

  override desc(): string {
    return t('PotionOfMindVision.desc');
  }

  override price(): number {
    return this.isKnown() ? 35 * this.quantityValue : super.price();
  }
}
