// 对应 [ScrollOfRecharging.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfRecharging.java#ScrollOfRecharging,doRead,charge,desc,price)。

import type { Hero } from '@logic/actors/hero/Hero';
import { Assets } from '@content/Assets';
import { Invisibility } from '@logic/actors/buffs/Invisibility';
import { GLog } from '@logic/GLog';
import { Item } from '@logic/items/Item';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { notify } from '@logic/outside';
import { t } from '@logic/items/scrolls/i18n';

const NAME = () => t('ScrollOfRecharging.name');

export class ScrollOfRecharging extends Scroll {
  constructor() {
    super();
    this.nameText = NAME;
  }

  protected override doRead(): void {
    const count = Item.curUser.belongings.charge(true);
    ScrollOfRecharging.charge(Item.curUser);

    notify({ kind: 'sound', name: Assets.SND_READ });
    Invisibility.dispel();

    if (count > 0) {
      GLog.i(() => t('ScrollOfRecharging.charged', { count }));
      Item.curUser.sprite.spellIcon('charge');
    } else {
      GLog.i(() => t('ScrollOfRecharging.nothing'));
    }
    this.setKnown();

    this.readAnimation();
  }

  // 只放粒子，不充能。
  static charge(hero: Hero): void {
    hero.sprite.burst('energy', 15, 'center');
  }

  override desc(): string {
    return t('ScrollOfRecharging.info');
  }

  override price(): number {
    return this.isKnown() ? 40 * this.quantityValue : super.price();
  }
}
