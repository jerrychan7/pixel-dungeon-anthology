// 对应 [Alchemy.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Alchemy.java#Alchemy,pos,restoreFromBundle,evolve,seed,transmute)。
// 原版的 use 只设定粒子，归画面，不在这里。

import type { Bundle } from '@logic/Bundlable';
import { Blob } from '@logic/actors/blobs/Blob';
import { Dungeon } from '@logic/Dungeon';
import { Journal } from '@logic/Journal';
import { at, setAt } from '@shared/at';

export class Alchemy extends Blob {
  protected pos = 0;

  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);

    // pos 不存档，取第一个有浓度的格子。全是 0 时保持原来的值。
    const found = this.cur.findIndex((value) => value > 0);
    if (found !== -1) {
      this.pos = found;
    }
  }

  protected override evolve(): void {
    const amount = at(this.cur, this.pos);
    setAt(this.off, this.pos, amount);
    this.volume = amount;

    if (at(Dungeon.visible, this.pos)) {
      Journal.add('ALCHEMY');
    }
  }

  // 只有一个格子，换到新的格子。
  override seed(cell: number, amount: number): void {
    setAt(this.cur, this.pos, 0);
    this.pos = cell;
    setAt(this.cur, cell, amount);
    this.volume = amount;
  }

  // 东西落进炼金锅时由关卡调用。
  static transmute(cell: number): void {
    const heap = Dungeon.level.heaps.get(cell);
    if (heap !== null) {
      const result = heap.transmute();
      if (result !== null) {
        // 药水不能留在锅里，drop 会挪到旁边；动画仍然从锅里开始。
        Dungeon.level.drop(result, cell).dropped(cell);
      }
    }
  }
}
