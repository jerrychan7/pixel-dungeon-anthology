// 对应 [FireTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/FireTrap.java#FireTrap,trigger)。

import type { Char } from '@logic/actors/Char';
import { Blob } from '@logic/actors/blobs/Blob';
import { Fire } from '@logic/actors/blobs/Fire';
import { GameScene } from '@logic/GameScene';
import { notify } from '@logic/outside';

export class FireTrap {
  static trigger(pos: number, _ch: Char | null): void {
    GameScene.addBlob(Blob.seed(pos, 2, Fire));
    notify({
      kind: 'particles',
      at: { cell: pos, part: 'area' },
      name: 'flame',
      count: 5,
      interval: 0,
    });
  }
}
