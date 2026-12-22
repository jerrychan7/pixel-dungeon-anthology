// 对应 [PotionOfMight.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfMight.java#PotionOfMight,apply,desc,price)。

import type { Hero } from '@logic/actors/hero/Hero';
import { Badges } from '@logic/Badges';
import { GLog } from '@logic/GLog';
import { PotionOfStrength } from '@logic/items/potions/PotionOfStrength';

export class PotionOfMight extends PotionOfStrength {
  constructor() {
    super();
    this.nameValue = 'Potion of Might';
  }

  protected override apply(hero: Hero): void {
    this.setKnown();

    hero.STRValue += 1;
    hero.HT += 5;
    hero.HP += 5;
    hero.sprite.showStatus('positive', '+1 str, +5 ht');
    GLog.p('Newfound strength surges through your body.');

    Badges.validateStrengthAttained();
  }

  override desc(): string {
    return (
      'This powerful liquid will course through your muscles, permanently ' +
      'increasing your strength by one point and health by five points.'
    );
  }

  override price(): number {
    return this.isKnown() ? 200 * this.quantityValue : super.price();
  }
}
