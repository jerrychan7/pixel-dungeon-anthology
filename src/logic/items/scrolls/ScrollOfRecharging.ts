// 对应 [ScrollOfRecharging.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfRecharging.java#ScrollOfRecharging,doRead,charge,desc,price)。

import type { Hero } from '@logic/actors/hero/Hero';
import { Assets } from '@content/Assets';
import { Invisibility } from '@logic/actors/buffs/Invisibility';
import { GLog } from '@logic/GLog';
import { Item } from '@logic/items/Item';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { notify } from '@logic/outside';

export class ScrollOfRecharging extends Scroll {
  constructor() {
    super();
    this.nameValue = 'Scroll of Recharging';
  }

  protected override doRead(): void {
    const count = Item.curUser.belongings.charge(true);
    ScrollOfRecharging.charge(Item.curUser);

    notify({ kind: 'sound', name: Assets.SND_READ });
    Invisibility.dispel();

    if (count > 0) {
      GLog.i(
        `a surge of energy courses through your pack, recharging your wand${count > 1 ? 's' : ''}`,
      );
      Item.curUser.sprite.spellIcon('charge');
    } else {
      GLog.i('a surge of energy courses through your pack, but nothing happens');
    }
    this.setKnown();

    this.readAnimation();
  }

  // 只放粒子，不充能。
  static charge(hero: Hero): void {
    hero.sprite.burst('energy', 15, 'center');
  }

  override desc(): string {
    return (
      'The raw magical power bound up in this parchment will, when released, ' +
      "recharge all of the reader's wands to full power."
    );
  }

  override price(): number {
    return this.isKnown() ? 40 * this.quantityValue : super.price();
  }
}
