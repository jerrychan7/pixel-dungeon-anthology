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
import { t } from '@logic/items/food/i18n';

const NAME = () => t('FrozenCarpaccio.name');

export class FrozenCarpaccio extends Food {
  constructor() {
    super();
    this.nameText = NAME;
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
        GLog.i(() => t('FrozenCarpaccio.invisible'));
        Buff.affect(hero, Invisibility, Invisibility.DURATION);
        break;
      case 1:
        GLog.i(() => t('FrozenCarpaccio.harden'));
        Buff.affect(hero, Barkskin).raiseLevel(Math.trunc(hero.HT / 4));
        break;
      case 2:
        GLog.i(() => t('FrozenCarpaccio.refresh'));
        Buff.detach(hero, Poison);
        Buff.detach(hero, Cripple);
        Buff.detach(hero, Weakness);
        Buff.detach(hero, Bleeding);
        break;
      case 3:
        GLog.i(() => t('FrozenCarpaccio.better'));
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
    return t('FrozenCarpaccio.info');
  }

  override price(): number {
    return 10 * this.quantityValue;
  }
}
