// 对应 [ParalyticTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/ParalyticTrap.java#ParalyticTrap,trigger)。

import type { Char } from '@logic/actors/Char';
import { Blob } from '@logic/actors/blobs/Blob';
import { ParalyticGas } from '@logic/actors/blobs/ParalyticGas';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';

export class ParalyticTrap {
  static trigger(pos: number, _ch: Char | null): void {
    GameScene.addBlob(Blob.seed(pos, 80 + 5 * Dungeon.depth, ParalyticGas));
  }
}
