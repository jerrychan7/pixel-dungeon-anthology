// 对应 [Dewdrop.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Dewdrop.java) 的全部成员。

import type { Hero } from '@logic/actors/hero/Hero';
import { Assets } from '@content/Assets';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Dungeon } from '@logic/Dungeon';
import { DewVial } from '@logic/items/DewVial';
import { Item } from '@logic/items/Item';
import { notify } from '@logic/outside';
import { t } from '@logic/items/i18n';

const NAME = () => t('Dewdrop.name');

const TXT_VALUE = '%+dHP';

export class Dewdrop extends Item {
  constructor() {
    super();
    this.nameText = NAME;
    this.imageValue = ItemSpriteSheet.DEWDROP;

    this.stackable = true;
  }

  // 从不进背包，总是返回真。
  override doPickUp(hero: Hero): boolean {
    const vial = hero.belongings.getItem(DewVial);

    if (hero.HP < hero.HT || vial === null || vial.isFull()) {
      let value = 1 + Math.trunc((Dungeon.depth - 1) / 5);
      if (hero.heroClass === HeroClass.HUNTRESS) {
        value += 1;
      }

      const effect = Math.min(hero.HT - hero.HP, value * this.quantityValue);
      if (effect > 0) {
        hero.HP += effect;
        hero.sprite.burst('healing', 1);
        hero.sprite.showStatus('positive', TXT_VALUE, effect);
      }
    } else {
      vial.collectDew(this);
    }

    notify({ kind: 'sound', name: Assets.SND_DEWDROP });
    hero.spendAndNext(Item.TIME_TO_PICK_UP);

    return true;
  }

  override info(): string {
    return t('Dewdrop.info');
  }
}
