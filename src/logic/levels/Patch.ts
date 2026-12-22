// 对应 [Patch.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Patch.java#Patch,cur,off,generate)。

import { LevelGrid } from '@logic/levels/LevelGrid';
import { Random } from '@logic/outside';
import { onReset } from '@logic/reset';

function emptyCells(): boolean[] {
  return Array.from({ length: LevelGrid.LENGTH }, () => false);
}

// 两个数组一直重复使用，和原版一样。generate 不写 cur 的四边，所以四边会留着以前调用时的值，
// 紧挨四边的格子会读到它们：同样的随机数，结果还和以前调用过几次、取到什么有关。
let cur = emptyCells();
let off = emptyCells();

onReset(() => {
  cur.fill(false);
  off.fill(false);
});

// off 里周围八格有几格为真。
function countAround(pos: number): number {
  let count = 0;
  for (const n of LevelGrid.NEIGHBOURS8) {
    if (off[pos + n] === true) {
      count += 1;
    }
  }
  return count;
}

export class Patch {
  // 返回的是内部的数组，下一次调用会改写它。调用方可以往里写。
  static generate(seed: number, nGen: number): boolean[] {
    const w = LevelGrid.WIDTH;
    const h = LevelGrid.HEIGHT;

    for (let i = 0; i < LevelGrid.LENGTH; i += 1) {
      off[i] = Random.Float() < seed;
    }

    for (let i = 0; i < nGen; i += 1) {
      for (let y = 1; y < h - 1; y += 1) {
        for (let x = 1; x < w - 1; x += 1) {
          const pos = x + y * w;
          const count = countAround(pos);
          cur[pos] = off[pos] === true ? count >= 4 : count >= 5;
        }
      }

      const tmp = cur;
      cur = off;
      off = tmp;
    }

    return off;
  }
}
