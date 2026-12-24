// 对应 [ArmorKit.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ArmorKit.java#ArmorKit,TXT_SELECT_ARMOR,TXT_UPGRADED,TIME_TO_UPGRADE,AC_APPLY,actions,execute,isUpgradable,isIdentified,upgrade,info,itemSelector)。

import type { Hero } from '@logic/actors/hero/Hero';
import { Assets } from '@content/Assets';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { GLog } from '@logic/GLog';
import { itemOf } from '@logic/item-refs';
import { Armor } from '@logic/items/armor/Armor';
import { ClassArmor } from '@logic/items/armor/ClassArmor';
import { Item } from '@logic/items/Item';
import { notify } from '@logic/outside';
import { ask } from '@logic/questions';
import { t } from '@logic/items/i18n';

const NAME = () => t('ArmorKit.name');

const TIME_TO_UPGRADE = 2;

const AC_APPLY = 'APPLY';

export class ArmorKit extends Item {
  constructor() {
    super();
    this.nameText = NAME;
    this.imageValue = ItemSpriteSheet.KIT;
    this.unique = true;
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
    ask({ kind: 'item', mode: 'armor', title: t('ArmorKit.selectArmor') }, (answer) => {
      if (answer === null) {
        return;
      }
      if (!('item' in answer)) {
        throw new TypeError('选物品的问题，回答里没有物品。');
      }
      const armor = itemOf(answer.item);
      if (!(armor instanceof Armor)) {
        throw new TypeError('护甲工具包只能用在护甲上。');
      }
      this.upgradeArmor(armor);
    });
  }

  override isUpgradable(): boolean {
    return false;
  }

  override isIdentified(): boolean {
    return true;
  }

  // 原版的 upgrade(Armor)，和 Item.upgrade 重名所以改名。
  private upgradeArmor(armor: Armor): void {
    const hero = Item.curUser;
    this.detach(hero.belongings.backpack);

    hero.sprite.start('kit', 0.05, 10, 'center');
    hero.spend(TIME_TO_UPGRADE);
    hero.busy();

    GLog.w(() => t('ArmorKit.upgraded', { item: armor.name() }));

    const classArmor = ClassArmor.upgrade(hero, armor);
    if (hero.belongings.armor === armor) {
      // 不经过穿脱的代码，有诅咒也能换掉。
      hero.belongings.armor = classArmor;
      hero.sprite.updateArmor(hero.tier());
    } else {
      armor.detach(hero.belongings.backpack);
      classArmor.collect(hero.belongings.backpack);
    }

    hero.sprite.operate(hero.pos);
    notify({ kind: 'sound', name: Assets.SND_EVOKE });
  }

  override info(): string {
    return t('ArmorKit.info');
  }
}
