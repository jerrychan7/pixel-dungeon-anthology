// 对应 [PotionOfHealing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfHealing.java#PotionOfHealing,apply,heal,desc,price)。

import type { Hero } from '@logic/actors/hero/Hero';
import { Bleeding } from '@logic/actors/buffs/Bleeding';
import { Buff } from '@logic/actors/buffs/Buff';
import { Cripple } from '@logic/actors/buffs/Cripple';
import { Poison } from '@logic/actors/buffs/Poison';
import { Weakness } from '@logic/actors/buffs/Weakness';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { Potion } from '@logic/items/potions/Potion';

export class PotionOfHealing extends Potion {
  constructor() {
    super();
    this.nameValue = 'Potion of Healing';
  }

  protected override isBeneficial(): boolean {
    return true;
  }

  protected override apply(_hero: Hero): void {
    this.setKnown();
    PotionOfHealing.heal(Dungeon.hero);
    GLog.p('Your wounds heal completely.');
  }

  static heal(hero: Hero): void {
    hero.HP = hero.HT;
    Buff.detach(hero, Poison);
    Buff.detach(hero, Cripple);
    Buff.detach(hero, Weakness);
    Buff.detach(hero, Bleeding);

    hero.sprite.start('healing', 0.4, 4);
  }

  override desc(): string {
    return 'An elixir that will instantly return you to full health and cure poison.';
  }

  override price(): number {
    return this.isKnown() ? 30 * this.quantityValue : super.price();
  }
}
