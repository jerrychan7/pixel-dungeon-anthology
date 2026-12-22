// 对应 [ScrollOfRemoveCurse.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfRemoveCurse.java#ScrollOfRemoveCurse,TXT_PROCCED,TXT_NOT_PROCCED,doRead,uncurse,desc,price)。

import type { Hero } from '@logic/actors/hero/Hero';
import { Assets } from '@content/Assets';
import { Buff } from '@logic/actors/buffs/Buff';
import { Invisibility } from '@logic/actors/buffs/Invisibility';
import { Weakness } from '@logic/actors/buffs/Weakness';
import { GLog } from '@logic/GLog';
import { Item } from '@logic/items/Item';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { notify } from '@logic/outside';

const TXT_PROCCED = 'Your pack glows with a cleansing light, and a malevolent energy disperses.';
const TXT_NOT_PROCCED = 'Your pack glows with a cleansing light, but nothing happens.';

export class ScrollOfRemoveCurse extends Scroll {
  constructor() {
    super();
    this.nameValue = 'Scroll of Remove Curse';
  }

  protected override doRead(): void {
    const hero = Item.curUser;

    hero.sprite.rays(6, 0xffffff, true);
    notify({ kind: 'sound', name: Assets.SND_READ });
    Invisibility.dispel();

    const { backpack, weapon, armor, ring1, ring2 } = hero.belongings;
    // 两次都要执行，不能因为前一次的结果跳过后一次。
    const inBackpack = ScrollOfRemoveCurse.uncurse(hero, ...backpack.items);
    const equipped = ScrollOfRemoveCurse.uncurse(hero, weapon, armor, ring1, ring2);

    Buff.detach(hero, Weakness);

    if (inBackpack || equipped) {
      GLog.p(TXT_PROCCED);
    } else {
      GLog.i(TXT_NOT_PROCCED);
    }

    this.setKnown();

    this.readAnimation();
  }

  // null 是空着的装备格。返回有没有解除过诅咒。
  static uncurse(hero: Hero, ...items: readonly (Item | null)[]): boolean {
    let procced = false;
    for (const item of items) {
      if (item !== null && item.cursed) {
        item.cursed = false;
        procced = true;
      }
    }

    if (procced) {
      hero.sprite.start('shadowUp', 0.05, 10);
    }

    return procced;
  }

  override desc(): string {
    return (
      'The incantation on this scroll will instantly strip from ' +
      "the reader's weapon, armor, rings and carried items any evil " +
      'enchantments that might prevent the wearer from removing them.'
    );
  }

  override price(): number {
    return this.isKnown() ? 30 * this.quantityValue : super.price();
  }
}
