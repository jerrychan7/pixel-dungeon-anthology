// 对应 [PoisonTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/PoisonTrap.java#PoisonTrap,trigger)。

import type { Char } from '@logic/actors/Char';
import { Buff } from '@logic/actors/buffs/Buff';
import { Poison } from '@logic/actors/buffs/Poison';
import { Dungeon } from '@logic/Dungeon';
import { notify } from '@logic/outside';

export class PoisonTrap {
  static trigger(pos: number, ch: Char | null): void {
    if (ch !== null) {
      Buff.affect(ch, Poison).set(Poison.durationFactor(ch) * (4 + Math.trunc(Dungeon.depth / 2)));
    }

    notify({
      kind: 'particles',
      at: { cell: pos, part: 'center' },
      name: 'poisonSplash',
      count: 3,
      interval: 0,
    });
  }
}
