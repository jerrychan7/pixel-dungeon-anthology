// 对应 [PotionOfInvisibility.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfInvisibility.java#PotionOfInvisibility,apply,desc,price)。
// 原版的 melt 和 ALPHA 只被精灵调用，归画面，不在这里。

import type { Hero } from '@logic/actors/hero/Hero';
import { Assets } from '@content/Assets';
import { Buff } from '@logic/actors/buffs/Buff';
import { Invisibility } from '@logic/actors/buffs/Invisibility';
import { GLog } from '@logic/GLog';
import { Potion } from '@logic/items/potions/Potion';
import { notify } from '@logic/outside';

export class PotionOfInvisibility extends Potion {
  constructor() {
    super();
    this.nameValue = 'Potion of Invisibility';
  }

  protected override isBeneficial(): boolean {
    return true;
  }

  protected override apply(hero: Hero): void {
    this.setKnown();
    Buff.affect(hero, Invisibility, Invisibility.DURATION);
    GLog.i('You see your hands turn invisible!');
    notify({ kind: 'sound', name: Assets.SND_MELD });
  }

  override desc(): string {
    return (
      'Drinking this potion will render you temporarily invisible. While invisible, ' +
      'enemies will be unable to see you. Attacking an enemy, as well as using a wand or a scroll ' +
      "before enemy's eyes, will dispel the effect."
    );
  }

  override price(): number {
    return this.isKnown() ? 40 * this.quantityValue : super.price();
  }
}
