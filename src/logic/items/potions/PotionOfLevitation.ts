// 对应 [PotionOfLevitation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfLevitation.java#PotionOfLevitation,apply,desc,price)。

import type { Hero } from '@logic/actors/hero/Hero';
import { Buff } from '@logic/actors/buffs/Buff';
import { Levitation } from '@logic/actors/buffs/Levitation';
import { GLog } from '@logic/GLog';
import { Potion } from '@logic/items/potions/Potion';

export class PotionOfLevitation extends Potion {
  constructor() {
    super();
    this.nameValue = 'Potion of Levitation';
  }

  protected override isBeneficial(): boolean {
    return true;
  }

  protected override apply(hero: Hero): void {
    this.setKnown();
    Buff.affect(hero, Levitation, Levitation.DURATION);
    GLog.i('You float into the air!');
  }

  override desc(): string {
    return (
      'Drinking this curious liquid will cause you to hover in the air, ' +
      'able to drift effortlessly over traps. Flames and gases ' +
      'fill the air, however, and cannot be bypassed while airborne.'
    );
  }

  override price(): number {
    return this.isKnown() ? 35 * this.quantityValue : super.price();
  }
}
