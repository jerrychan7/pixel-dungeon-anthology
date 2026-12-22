// 对应 [Freezing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Freezing.java#Freezing,affect)。

import type { Fire } from '@logic/actors/blobs/Fire';
import { Actor } from '@logic/actors/Actor';
import { Buff } from '@logic/actors/buffs/Buff';
import { Frost } from '@logic/actors/buffs/Frost';
import { Dungeon } from '@logic/Dungeon';
import { notify, Random } from '@logic/outside';
import { at } from '@shared/at';

export class Freezing {
  // 返回这一格看不看得见。
  static affect(cell: number, fire: Fire | null): boolean {
    const ch = Actor.findChar(cell);
    if (ch !== null) {
      Buff.prolong(ch, Frost, Frost.duration(ch) * Random.Float(1, 1.5));
    }

    fire?.clear(cell);

    Dungeon.level.heaps.get(cell)?.freeze();

    if (at(Dungeon.visible, cell)) {
      notify({
        kind: 'particles',
        at: { cell, part: 'area' },
        name: 'snow',
        count: 6,
        interval: 0.2,
      });
      return true;
    }
    return false;
  }
}
