// 对应 [WandOfPoison.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfPoison.java#WandOfPoison,onZap,fx,desc)。

import { Assets } from '@content/Assets';
import { GLog } from '@logic/GLog';
import { Actor } from '@logic/actors/Actor';
import { Buff } from '@logic/actors/buffs/Buff';
import { Poison } from '@logic/actors/buffs/Poison';
import { Item } from '@logic/items/Item';
import { Wand } from '@logic/items/wands/Wand';
import { notify } from '@logic/outside';
import { waitFor } from '@logic/waits';

export class WandOfPoison extends Wand {
  constructor() {
    super();
    this.nameValue = 'Wand of Poison';
  }

  protected override onZap(cell: number): void {
    const ch = Actor.findChar(cell);
    if (ch !== null) {
      Buff.affect(ch, Poison).set(Poison.durationFactor(ch) * (5 + this.power()));
    } else {
      GLog.i('nothing happened');
    }
  }

  protected override fx(cell: number, callback: () => void): void {
    const hero = Item.curUser;
    notify({ kind: 'magic', name: 'poison', from: hero.pos, to: cell, wait: waitFor(callback) });
    notify({ kind: 'sound', name: Assets.SND_ZAP });
  }

  override desc(): string {
    return (
      'The vile blast of this twisted bit of wood will imbue its target ' +
      'with a deadly venom. A creature that is poisoned will suffer periodic ' +
      'damage until the effect ends. The duration of the effect increases ' +
      'with the level of the staff.'
    );
  }
}
