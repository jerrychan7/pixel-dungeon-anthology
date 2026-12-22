// 对应 [MysteryMeat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/MysteryMeat.java#MysteryMeat,execute,info,price)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Hunger } from '@logic/actors/buffs/Hunger';
import { Food } from '@logic/items/food/Food';
import type { Hero } from '@logic/actors/hero/Hero';
import { Buff } from '@logic/actors/buffs/Buff';
import { GLog } from '@logic/GLog';
import { Random } from '@logic/outside';
import { Burning } from '@logic/actors/buffs/Burning';
import { Paralysis } from '@logic/actors/buffs/Paralysis';
import { Poison } from '@logic/actors/buffs/Poison';
import { Roots } from '@logic/actors/buffs/Roots';
import { Slow } from '@logic/actors/buffs/Slow';

export class MysteryMeat extends Food {
  constructor() {
    super();
    this.nameValue = 'mystery meat';
    this.imageValue = ItemSpriteSheet.MEAT;
    this.energy = Hunger.STARVING - Hunger.HUNGRY;
    this.message = 'That food tasted... strange.';
  }

  override execute(hero: Hero, action: string): void {
    super.execute(hero, action);

    if (action === Food.AC_EAT) {
      MysteryMeat.effect(hero);
    }
  }

  // 五种结果机会相同，最后一种什么也没有。
  private static effect(hero: Hero): void {
    switch (Random.Int(5)) {
      case 0:
        GLog.w("Oh it's hot!");
        Buff.affect(hero, Burning).reignite(hero);
        break;
      case 1:
        GLog.w("You can't feel your legs!");
        Buff.prolong(hero, Roots, Paralysis.duration(hero));
        break;
      case 2:
        GLog.w('You are not feeling well.');
        // 系数是小数，所以不截断。
        Buff.affect(hero, Poison).set((Poison.durationFactor(hero) * hero.HT) / 5);
        break;
      case 3:
        GLog.w('You are stuffed.');
        Buff.prolong(hero, Slow, Slow.duration(hero));
        break;
      default:
    }
  }

  override info(): string {
    return 'Eat at your own risk!';
  }

  override price(): number {
    return 5 * this.quantityValue;
  }
}
