// 对应 [FrozenCarpaccio.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/FrozenCarpaccio.java#FrozenCarpaccio,execute,cook,info,price)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Hunger } from '@logic/actors/buffs/Hunger';
import { Food } from '@logic/items/food/Food';
import type { MysteryMeat } from '@logic/items/food/MysteryMeat';
import type { Hero } from '@logic/actors/hero/Hero';
import { Buff } from '@logic/actors/buffs/Buff';
import { GLog } from '@logic/GLog';
import { Random } from '@logic/outside';
import { Barkskin } from '@logic/actors/buffs/Barkskin';
import { Bleeding } from '@logic/actors/buffs/Bleeding';
import { Cripple } from '@logic/actors/buffs/Cripple';
import { Invisibility } from '@logic/actors/buffs/Invisibility';
import { Poison } from '@logic/actors/buffs/Poison';
import { Weakness } from '@logic/actors/buffs/Weakness';

export class FrozenCarpaccio extends Food {
  constructor() {
    super();
    this.nameValue = 'frozen carpaccio';
    this.imageValue = ItemSpriteSheet.CARPACCIO;
    this.energy = Hunger.STARVING - Hunger.HUNGRY;
  }

  override execute(hero: Hero, action: string): void {
    super.execute(hero, action);

    if (action === Food.AC_EAT) {
      FrozenCarpaccio.effect(hero);
    }
  }

  // 五种结果机会相同，最后一种什么也没有。
  private static effect(hero: Hero): void {
    switch (Random.Int(5)) {
      case 0:
        GLog.i('You see your hands turn invisible!');
        Buff.affect(hero, Invisibility, Invisibility.DURATION);
        break;
      case 1:
        GLog.i('You feel your skin hardens!');
        Buff.affect(hero, Barkskin).raiseLevel(Math.trunc(hero.HT / 4));
        break;
      case 2:
        GLog.i('Refreshing!');
        Buff.detach(hero, Poison);
        Buff.detach(hero, Cripple);
        Buff.detach(hero, Weakness);
        Buff.detach(hero, Bleeding);
        break;
      case 3:
        GLog.i('You feel better!');
        if (hero.HP < hero.HT) {
          hero.HP = Math.min(hero.HP + Math.trunc(hero.HT / 4), hero.HT);
          hero.sprite.burst('healing', 1);
        }
        break;
      default:
    }
  }

  // 数量和原来的相同，不改原来的。
  static cook(ingredient: MysteryMeat): FrozenCarpaccio {
    const result = new FrozenCarpaccio();
    result.quantityValue = ingredient.quantity();
    return result;
  }

  override info(): string {
    return (
      "It's a piece of frozen raw meat. The only way to eat it is " +
      "by cutting thin slices of it. And this way it's suprisingly good."
    );
  }

  override price(): number {
    return 10 * this.quantityValue;
  }
}
