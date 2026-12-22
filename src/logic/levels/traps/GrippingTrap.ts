// 对应 [GrippingTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/GrippingTrap.java#GrippingTrap,trigger)。

import type { Char } from '@logic/actors/Char';
import { Bleeding } from '@logic/actors/buffs/Bleeding';
import { Buff } from '@logic/actors/buffs/Buff';
import { Cripple } from '@logic/actors/buffs/Cripple';
import { Dungeon } from '@logic/Dungeon';
import { notify, Random } from '@logic/outside';

export class GrippingTrap {
  static trigger(pos: number, c: Char | null): void {
    if (c !== null) {
      const absorbed = Random.IntRange(0, Math.trunc(c.dr() / 2));
      Buff.affect(c, Bleeding).set(Math.max(0, Dungeon.depth + 3 - absorbed));
      Buff.prolong(c, Cripple, Cripple.DURATION);
      notify({ kind: 'wound', cell: c.pos });
    } else {
      notify({ kind: 'wound', cell: pos });
    }
  }
}
