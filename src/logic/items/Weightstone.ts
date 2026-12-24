// 对应 [Weightstone.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Weightstone.java#Weightstone,TXT_SELECT_WEAPON,TXT_FAST,TXT_ACCURATE,TIME_TO_APPLY,AC_APPLY,actions,execute,isUpgradable,isIdentified,apply,price,info,itemSelector,WndBalance,TXT_CHOICE,TXT_SPEED,TXT_ACCURACY,TXT_CANCEL,WIDTH,MARGIN,BUTTON_WIDTH,BUTTON_HEIGHT,onSelect)。

import { capitalizeShown } from '@shared/i18n';
import type { Hero } from '@logic/actors/hero/Hero';
import { Assets } from '@content/Assets';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { GLog } from '@logic/GLog';
import { itemOf } from '@logic/item-refs';
import { Item } from '@logic/items/Item';
import { Weapon, WeaponImbue } from '@logic/items/weapon/Weapon';
import { notify } from '@logic/outside';
import { ask } from '@logic/questions';
import { at } from '@shared/at';
import { t } from '@logic/items/i18n';

const NAME = () => t('Weightstone.name');

const TIME_TO_APPLY = 2;

const AC_APPLY = 'APPLY';

export class Weightstone extends Item {
  constructor() {
    super();
    this.nameText = NAME;
    this.imageValue = ItemSpriteSheet.WEIGHT;
    this.stackable = true;
  }

  override actions(hero: Hero): string[] {
    const actions = super.actions(hero);
    actions.push(AC_APPLY);
    return actions;
  }

  override execute(hero: Hero, action: string): void {
    if (action !== AC_APPLY) {
      super.execute(hero, action);
      return;
    }

    Item.curUser = hero;
    ask({ kind: 'item', mode: 'weapon', title: t('Weightstone.selectWeapon') }, (answer) => {
      if (answer === null) {
        return;
      }
      if (!('item' in answer)) {
        throw new TypeError('选物品的问题，回答里没有物品。');
      }
      const weapon = itemOf(answer.item);
      if (!(weapon instanceof Weapon)) {
        throw new TypeError('磨刀石只能用在武器上。');
      }
      this.askBalance(weapon);
    });
  }

  override isUpgradable(): boolean {
    return false;
  }

  override isIdentified(): boolean {
    return true;
  }

  // 原版的窗口 WndBalance。只列出和现在的配重不同的选项。
  private askBalance(weapon: Weapon): void {
    const choices: { readonly label: string; readonly imbue: WeaponImbue | null }[] = [];
    if (weapon.imbue !== WeaponImbue.SPEED) {
      choices.push({ label: t('Weightstone.forSpeed'), imbue: WeaponImbue.SPEED });
    }
    if (weapon.imbue !== WeaponImbue.ACCURACY) {
      choices.push({ label: t('Weightstone.forAccuracy'), imbue: WeaponImbue.ACCURACY });
    }
    choices.push({ label: t('Weightstone.cancel'), imbue: null });

    ask(
      {
        kind: 'dialog',
        icon: { item: weapon.look() },
        title: capitalizeShown(weapon.toString()),
        text: t('Weightstone.choice', { item: weapon.name() }),
        largeText: true,
        options: choices.map(({ label }) => ({ label, enabled: true })),
        closable: true,
      },
      (answer) => {
        if (answer === null) {
          return;
        }
        if (!('option' in answer)) {
          throw new TypeError('几个选项里选一个的问题，回答里没有选项。');
        }
        const { imbue } = at(choices, answer.option);
        if (imbue !== null) {
          this.apply(weapon, imbue);
        }
      },
    );
  }

  private apply(weapon: Weapon, imbue: WeaponImbue): void {
    const hero = Item.curUser;
    this.detach(hero.belongings.backpack);

    weapon.fix();
    weapon.imbue = imbue;
    GLog.p(() =>
      t(imbue === WeaponImbue.SPEED ? 'Weightstone.fast' : 'Weightstone.accurate', {
        item: weapon.name(),
      }),
    );

    hero.sprite.operate(hero.pos);
    notify({ kind: 'sound', name: Assets.SND_MISS });

    hero.spend(TIME_TO_APPLY);
    hero.busy();
  }

  override price(): number {
    return 40 * this.quantityValue;
  }

  override info(): string {
    return t('Weightstone.info');
  }
}
