// 对应 [PotionOfExperience.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfExperience.java#PotionOfExperience,apply,desc,price)。

import type { Hero } from '@logic/actors/hero/Hero';
import { Potion } from '@logic/items/potions/Potion';

export class PotionOfExperience extends Potion {
  constructor() {
    super();
    this.nameValue = 'Potion of Experience';
  }

  protected override isBeneficial(): boolean {
    return true;
  }

  protected override apply(hero: Hero): void {
    this.setKnown();
    hero.earnExp(hero.maxExp() - hero.exp);
  }

  override desc(): string {
    return (
      'The storied experiences of multitudes of battles reduced to liquid form, ' +
      'this draught will instantly raise your experience level.'
    );
  }

  override price(): number {
    return this.isKnown() ? 80 * this.quantityValue : super.price();
  }
}
