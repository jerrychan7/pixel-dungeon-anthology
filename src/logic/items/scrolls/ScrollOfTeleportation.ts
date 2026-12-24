// 对应 [ScrollOfTeleportation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfTeleportation.java#ScrollOfTeleportation,TXT_TELEPORTED,TXT_NO_TELEPORT,doRead,teleportHero,desc,price)。

import type { Hero } from '@logic/actors/hero/Hero';
import { Assets } from '@content/Assets';
import { Invisibility } from '@logic/actors/buffs/Invisibility';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { Item } from '@logic/items/Item';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { WandOfBlink } from '@logic/items/wands/WandOfBlink';
import { notify } from '@logic/outside';
import { t } from '@logic/items/scrolls/i18n';

const NAME = () => t('ScrollOfTeleportation.name');

export class ScrollOfTeleportation extends Scroll {
  constructor() {
    super();
    this.nameText = NAME;
  }

  protected override doRead(): void {
    notify({ kind: 'sound', name: Assets.SND_READ });
    Invisibility.dispel();

    ScrollOfTeleportation.teleportHero(Item.curUser);
    this.setKnown();

    this.readAnimation();
  }

  static teleportHero(hero: Hero): void {
    // 先取格子，再看次数，所以最多取 11 次。
    let count = 10;
    let pos = Dungeon.level.randomRespawnCell();
    while (pos === -1 && count > 0) {
      count -= 1;
      pos = Dungeon.level.randomRespawnCell();
    }

    if (pos === -1) {
      GLog.w(() => t('ScrollOfTeleportation.noTeleport'));
    } else {
      WandOfBlink.appear(hero, pos);
      // appear 里英雄的 move 已经踩过一次，原版在这里又踩一次。
      Dungeon.level.press(pos, hero);
      Dungeon.observe();

      GLog.i(() => t('ScrollOfTeleportation.teleported'));
    }
  }

  override desc(): string {
    return t('ScrollOfTeleportation.info');
  }

  override price(): number {
    return this.isKnown() ? 40 * this.quantityValue : super.price();
  }
}
