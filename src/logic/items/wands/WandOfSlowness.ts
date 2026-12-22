// 对应 [WandOfSlowness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfSlowness.java#WandOfSlowness,onZap,fx,desc)。

import { Assets } from '@content/Assets';
import { GLog } from '@logic/GLog';
import { Actor } from '@logic/actors/Actor';
import { Buff } from '@logic/actors/buffs/Buff';
import { Slow } from '@logic/actors/buffs/Slow';
import { Item } from '@logic/items/Item';
import { Wand } from '@logic/items/wands/Wand';
import { notify } from '@logic/outside';
import { waitFor } from '@logic/waits';

export class WandOfSlowness extends Wand {
  constructor() {
    super();
    this.nameValue = 'Wand of Slowness';
  }

  protected override onZap(cell: number): void {
    const ch = Actor.findChar(cell);
    if (ch !== null) {
      // 小数除法，不截断。
      Buff.affect(ch, Slow, Slow.duration(ch) / 3 + this.power());
    } else {
      GLog.i('nothing happened');
    }
  }

  protected override fx(cell: number, callback: () => void): void {
    const hero = Item.curUser;
    notify({ kind: 'magic', name: 'slowness', from: hero.pos, to: cell, wait: waitFor(callback) });
    notify({ kind: 'sound', name: Assets.SND_ZAP });
  }

  override desc(): string {
    return (
      'This wand will cause a creature to move and attack ' +
      'at half its ordinary speed until the effect ends'
    );
  }
}
