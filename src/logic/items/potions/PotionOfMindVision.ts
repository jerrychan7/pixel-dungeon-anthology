// 对应 [PotionOfMindVision.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfMindVision.java#PotionOfMindVision,apply,desc,price)。

import type { Hero } from '@logic/actors/hero/Hero';
import { Buff } from '@logic/actors/buffs/Buff';
import { MindVision } from '@logic/actors/buffs/MindVision';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { Potion } from '@logic/items/potions/Potion';

export class PotionOfMindVision extends Potion {
  constructor() {
    super();
    this.nameValue = 'Potion of Mind Vision';
  }

  protected override isBeneficial(): boolean {
    return true;
  }

  protected override apply(hero: Hero): void {
    this.setKnown();
    Buff.affect(hero, MindVision, MindVision.DURATION);
    Dungeon.observe();

    if (Dungeon.level.mobs.size > 0) {
      GLog.i("You can somehow feel the presence of other creatures' minds!");
    } else {
      GLog.i('You can somehow tell that you are alone on this level at the moment.');
    }
  }

  override desc(): string {
    return (
      'After drinking this, your mind will become attuned to the psychic signature ' +
      'of distant creatures, enabling you to sense biological presences through walls. ' +
      'Also this potion will permit you to see through nearby walls and doors.'
    );
  }

  override price(): number {
    return this.isKnown() ? 35 * this.quantityValue : super.price();
  }
}
