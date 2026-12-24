// 对应 [WandOfTeleportation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfTeleportation.java#WandOfTeleportation,onZap,fx,desc)。

import { Assets } from '@content/Assets';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { Actor } from '@logic/actors/Actor';
import { Item } from '@logic/items/Item';
import { Wand } from '@logic/items/wands/Wand';
import { notify } from '@logic/outside';
import { waitFor } from '@logic/waits';
import { t } from '@logic/items/wands/i18n';
import { t as scrollText } from '@logic/items/scrolls/i18n';
import { ScrollOfTeleportation } from '@logic/items/scrolls/ScrollOfTeleportation';

const NAME = () => t('WandOfTeleportation.name');

export class WandOfTeleportation extends Wand {
  constructor() {
    super();
    this.nameText = NAME;
  }

  protected override onZap(cell: number): void {
    const hero = Item.curUser;
    const ch = Actor.findChar(cell);

    if (ch === hero) {
      this.setKnown();
      ScrollOfTeleportation.teleportHero(hero);
    } else if (ch !== null) {
      // 先取格子，再看次数，所以最多取 11 次。
      let count = 10;
      let pos = Dungeon.level.randomRespawnCell();
      while (pos === -1 && count > 0) {
        count -= 1;
        pos = Dungeon.level.randomRespawnCell();
      }

      if (pos === -1) {
        GLog.w(() => scrollText('ScrollOfTeleportation.noTeleport'));
      } else {
        // 直接写 pos，不踩格子，原来的门也不关，和原版一样。
        ch.pos = pos;
        ch.sprite.place(ch.pos);
        GLog.i(() => t('WandOfTeleportation.teleported', { name: hero.name, target: ch.name }));
      }
    } else {
      GLog.i(() => t('WandOfTeleportation.nothing'));
    }
  }

  protected override fx(cell: number, callback: () => void): void {
    const hero = Item.curUser;
    notify({ kind: 'magic', name: 'coldLight', from: hero.pos, to: cell, wait: waitFor(callback) });
    notify({ kind: 'sound', name: Assets.SND_ZAP });
  }

  override desc(): string {
    return t('WandOfTeleportation.info');
  }
}
