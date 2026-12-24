// 对应 [Food.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/Food.java) 的全部成员。

import type { Hero } from '@logic/actors/hero/Hero';
import { Assets } from '@content/Assets';
import { ItemCategory } from '@content/ItemCategory';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Badges } from '@logic/Badges';
import { classOf } from '@logic/classes';
import { GLog } from '@logic/GLog';
import { Item } from '@logic/items/Item';
import { notify } from '@logic/outside';
import { Statistics } from '@logic/Statistics';
import { present } from '@shared/at';
import { t } from '@logic/items/food/i18n';

const NAME = () => t('Food.name');
const EATEN = () => t('Food.eaten');

const TIME_TO_EAT = 3;

export class Food extends Item {
  static readonly AC_EAT: string = 'EAT';

  energy = classOf('Hunger').HUNGRY;
  // 吃完时说的话，说的时候才取词。
  message = EATEN;

  constructor() {
    super();
    this.stackable = true;
    this.nameText = NAME;
    this.imageValue = ItemSpriteSheet.RATION;
  }

  override category(): ItemCategory {
    return ItemCategory.FOOD;
  }

  override actions(hero: Hero): string[] {
    const actions = super.actions(hero);
    actions.push(Food.AC_EAT);
    return actions;
  }

  override execute(hero: Hero, action: string): void {
    if (action === Food.AC_EAT) {
      this.detach(hero.belongings.backpack);

      present(hero.buff(classOf('Hunger')), '英雄的饥饿状态').satisfy(this.energy);
      GLog.i(() => this.message());

      switch (hero.heroClass) {
        case HeroClass.WARRIOR:
          if (hero.HP < hero.HT) {
            hero.HP = Math.min(hero.HP + 5, hero.HT);
            hero.sprite.burst('healing', 1);
          }
          break;
        case HeroClass.MAGE:
          hero.belongings.charge(false);
          classOf('ScrollOfRecharging').charge(hero);
          break;
        case HeroClass.ROGUE:
        case HeroClass.HUNTRESS:
          break;
      }

      // 只花时间，不轮到别人：吃的动作放完以后，由英雄的 onOperateComplete 继续。
      hero.sprite.operate(hero.pos);
      hero.busy();
      hero.sprite.spellIcon('food');
      notify({ kind: 'sound', name: Assets.SND_EAT });

      hero.spend(TIME_TO_EAT);

      Statistics.foodEaten += 1;
      Badges.validateFoodEaten();
    } else {
      super.execute(hero, action);
    }
  }

  override info(): string {
    return t('Food.info');
  }

  override isUpgradable(): boolean {
    return false;
  }

  override isIdentified(): boolean {
    return true;
  }

  override price(): number {
    return 10 * this.quantityValue;
  }
}
