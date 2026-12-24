// 对应 [ShortSword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/ShortSword.java#ShortSword,AC_REFORGE,TXT_SELECT_WEAPON,TXT_REFORGED,TXT_NOT_BOOMERANG,TIME_TO_REFORGE,equipped,max0,actions,execute,desc,itemSelector)。

import type { Hero } from '@logic/actors/hero/Hero';
import { Assets } from '@content/Assets';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Badges } from '@logic/Badges';
import { GLog } from '@logic/GLog';
import { itemOf } from '@logic/item-refs';
import { Item } from '@logic/items/Item';
import { MeleeWeapon } from '@logic/items/weapon/melee/MeleeWeapon';
import { Boomerang } from '@logic/items/weapon/missiles/Boomerang';
import { notify } from '@logic/outside';
import { ask } from '@logic/questions';
import { present } from '@shared/at';
import { t } from '@logic/items/weapon/melee/i18n';

const NAME = () => t('ShortSword.name');

const TIME_TO_REFORGE = 2;

export class ShortSword extends MeleeWeapon {
  static readonly AC_REFORGE = 'REFORGE';

  // 重铸时短剑先被拿走。取消时按它决定放回武器格还是背包。
  private equipped = false;

  constructor() {
    super(1, 1, 1);
    this.nameText = NAME;
    this.imageValue = ItemSpriteSheet.SHORT_SWORD;

    this.STR = 11;
  }

  protected override max0(): number {
    return 12;
  }

  override actions(hero: Hero): string[] {
    const actions = super.actions(hero);
    if (this.level() > 0) {
      actions.push(ShortSword.AC_REFORGE);
    }
    return actions;
  }

  override execute(hero: Hero, action: string): void {
    if (action === ShortSword.AC_REFORGE) {
      if (hero.belongings.weapon === this) {
        this.equipped = true;
        hero.belongings.weapon = null;
      } else {
        this.equipped = false;
        this.detach(hero.belongings.backpack);
      }

      Item.curUser = hero;

      ask({ kind: 'item', mode: 'weapon', title: t('ShortSword.selectWeapon') }, (answer) => {
        if (answer === null) {
          this.onSelect(null);
          return;
        }
        if (!('item' in answer)) {
          throw new TypeError('选物品的问题，回答里没有物品。');
        }
        this.onSelect(present(itemOf(answer.item), '重铸时选的物品'));
      });
    } else {
      super.execute(hero, action);
    }
  }

  override desc(): string {
    return t('ShortSword.info');
  }

  // 原版的 itemSelector。
  private onSelect(item: Item | null): void {
    if (item !== null && !(item instanceof Boomerang)) {
      if (!(item instanceof MeleeWeapon)) {
        throw new TypeError('重铸时选的物品不是近战武器。');
      }

      notify({ kind: 'sound', name: Assets.SND_EVOKE });
      // 原版调用 ScrollOfUpgrade.upgrade，那里只有这一行特效。
      Item.curUser.sprite.start('up', 0.2, 3);
      Item.evoke(Item.curUser);

      GLog.w(() => t('ShortSword.reforged', { item: item.name() }));

      item.safeUpgrade();
      Item.curUser.spendAndNext(TIME_TO_REFORGE);

      Badges.validateItemLevelAquired(item);
    } else {
      if (item instanceof Boomerang) {
        GLog.w(() => t('ShortSword.notBoomerang'));
      }

      if (this.equipped) {
        Item.curUser.belongings.weapon = this;
      } else {
        this.collect(Item.curUser.belongings.backpack);
      }
    }
  }
}
