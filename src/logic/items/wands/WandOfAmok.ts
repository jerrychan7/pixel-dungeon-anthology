// 对应 [WandOfAmok.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAmok.java#WandOfAmok,onZap,fx,desc)。

import { Assets } from '@content/Assets';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { Actor } from '@logic/actors/Actor';
import { Amok } from '@logic/actors/buffs/Amok';
import { Buff } from '@logic/actors/buffs/Buff';
import { Vertigo } from '@logic/actors/buffs/Vertigo';
import { Item } from '@logic/items/Item';
import { Wand } from '@logic/items/wands/Wand';
import { notify } from '@logic/outside';
import { waitFor } from '@logic/waits';

export class WandOfAmok extends Wand {
  constructor() {
    super();
    this.nameValue = 'Wand of Amok';
  }

  protected override onZap(cell: number): void {
    const ch = Actor.findChar(cell);
    if (ch !== null) {
      if (ch === Dungeon.hero) {
        Buff.affect(ch, Vertigo, Vertigo.duration(ch));
      } else {
        Buff.affect(ch, Amok, 3 + this.power());
      }
    } else {
      GLog.i('nothing happened');
    }
  }

  protected override fx(cell: number, callback: () => void): void {
    const hero = Item.curUser;
    notify({
      kind: 'magic',
      name: 'purpleLight',
      from: hero.pos,
      to: cell,
      wait: waitFor(callback),
    });
    notify({ kind: 'sound', name: Assets.SND_ZAP });
  }

  override desc(): string {
    return (
      'The purple light from this wand will make the target run amok ' +
      'attacking random creatures in its vicinity.'
    );
  }
}
