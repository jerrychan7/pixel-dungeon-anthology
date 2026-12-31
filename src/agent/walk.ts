// 在已知地图上算走几步。exits、nearest、地图的 steps 范围和 explore 共用。全新编写。
// 不用 PathFinder：它有静态缓冲区，游戏的规则代码正在用。

import type { Known } from '@logic/queries/known';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import type { Pos } from './types';

export function posOf(cell: number): Pos {
  return [cell % LevelGrid.WIDTH, Math.floor(cell / LevelGrid.WIDTH)];
}

/** 和 cell 相邻、没有超出地图左右上下边的格子。 */
export function around(cell: number, offsets = LevelGrid.NEIGHBOURS8): number[] {
  const [x] = posOf(cell);
  return offsets
    .map((offset) => cell + offset)
    .filter(
      (next) => next >= 0 && next < LevelGrid.LENGTH && Math.abs((next % LevelGrid.WIDTH) - x) <= 1,
    );
}

/** 已经知道、而且地形能走上去。 */
export function isWalkable(k: Known, cell: number): boolean {
  const known = k.cells[cell];
  return (
    known !== null && known !== undefined && (Terrain.flags(known.tile) & Terrain.PASSABLE) !== 0
  );
}

/** 长度是 LevelGrid.LENGTH：从英雄起走到每一格的步数（八邻格，只走已知能走的格子），走不到是 -1。 */
export function stepsFromHero(k: Known): Int32Array {
  const steps = new Int32Array(LevelGrid.LENGTH).fill(-1);
  steps[k.hero.cell] = 0;
  const queue = [k.hero.cell];
  // 遍历时往后追加，for…of 会走到新追加的项。
  for (const cell of queue) {
    for (const next of around(cell)) {
      if (steps[next] === -1 && isWalkable(k, next)) {
        steps[next] = (steps[cell] ?? 0) + 1;
        queue.push(next);
      }
    }
  }
  return steps;
}
