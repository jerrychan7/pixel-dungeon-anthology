// 对应 [PotionOfStrength.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfStrength.java#PotionOfStrength,apply,desc,price)。

import type { Hero } from '@logic/actors/hero/Hero';
import { Badges } from '@logic/Badges';
import { GLog } from '@logic/GLog';
import { Potion } from '@logic/items/potions/Potion';

export class PotionOfStrength extends Potion {
  constructor() {
    super();
    this.nameValue = 'Potion of Strength';
  }

  protected override isBeneficial(): boolean {
    return true;
  }

  protected override apply(hero: Hero): void {
    this.setKnown();

    hero.STRValue += 1;
    hero.sprite.showStatus('positive', '+1 str');
    GLog.p('Newfound strength surges through your body.');

    Badges.validateStrengthAttained();
  }

  override desc(): string {
    return (
      'This powerful liquid will course through your muscles, ' +
      'permanently increasing your strength by one point.'
    );
  }

  override price(): number {
    return this.isKnown() ? 100 * this.quantityValue : super.price();
  }
}
