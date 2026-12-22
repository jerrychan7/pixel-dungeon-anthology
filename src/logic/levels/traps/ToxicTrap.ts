// 对应 [ToxicTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/ToxicTrap.java#ToxicTrap,trigger)。

import type { Char } from '@logic/actors/Char';
import { Blob } from '@logic/actors/blobs/Blob';
import { ToxicGas } from '@logic/actors/blobs/ToxicGas';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';

export class ToxicTrap {
  static trigger(pos: number, _ch: Char | null): void {
    GameScene.addBlob(Blob.seed(pos, 300 + 20 * Dungeon.depth, ToxicGas));
  }
}
