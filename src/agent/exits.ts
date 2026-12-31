// 可以继续探索的地方，算法见方案第 3 节。全新编写。

import type { Known } from '@logic/queries/known';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import type { Exit } from './types';
import { around, isWalkable, posOf, stepsFromHero } from './walk';

const SHOWN = 4;
/** 相距不超过这么多格（切比雪夫距离）的候选格子归成一个出口 */
const GROUP = 2;
const DIRS = ['E', 'SE', 'S', 'SW', 'W', 'NW', 'N', 'NE'] as const;

/**
 * 能走上去、走过去可能看到新东西的格子：只被测绘过没亲眼看过，或者上下左右有完全不知道的格子。
 * 只看上下左右：房间的墙角只和屋里的地面斜着相邻，经常一直没被看见，算上斜向会在英雄脚边报出 1 步的假出口。
 */
export function isFrontier(k: Known, cell: number): boolean {
  if (!isWalkable(k, cell)) {
    return false;
  }
  return (
    k.cells[cell]?.seen === 'mapped' ||
    around(cell, LevelGrid.NEIGHBOURS4).some((next) => k.cells[next] === null)
  );
}

function groupsOf(cells: readonly number[]): number[][] {
  const left = new Set(cells);
  const groups: number[][] = [];
  for (const start of cells) {
    if (!left.delete(start)) {
      continue;
    }
    const group = [start];
    for (const cell of group) {
      for (const other of left) {
        if (LevelGrid.distance(cell, other) <= GROUP) {
          left.delete(other);
          group.push(other);
        }
      }
    }
    groups.push(group);
  }
  return groups;
}

function dirOf(from: number, to: number): Exit['dir'] {
  const [fx, fy] = posOf(from);
  const [tx, ty] = posOf(to);
  const octant = Math.round(Math.atan2(ty - fy, tx - fx) / (Math.PI / 4));
  return DIRS[(octant + DIRS.length) % DIRS.length] ?? 'E';
}

function isDoor(k: Known, cell: number): boolean {
  const tile = k.cells[cell]?.tile;
  return tile === Terrain.DOOR || tile === Terrain.OPEN_DOOR;
}

/** 走得到的出口，一片候选格子归成一个，代表格取路程最近的；按路程从近到远。tried 是不再列的格子。 */
export function exitGroups(
  k: Known,
  tried: ReadonlySet<number>,
): { readonly cell: number; readonly steps: number }[] {
  const steps = stepsFromHero(k);
  const stepsOf = (cell: number): number => steps[cell] ?? -1;
  const candidates = [...steps.keys()].filter(
    (cell) => stepsOf(cell) > 0 && !tried.has(cell) && isFrontier(k, cell),
  );
  return groupsOf(candidates)
    .map((group) => {
      const cell = group.reduce((best, next) => (stepsOf(next) < stepsOf(best) ? next : best));
      return { cell, steps: stepsOf(cell) };
    })
    .sort((a, b) => a.steps - b.steps || a.cell - b.cell);
}

/** 最多 4 个，按路程从近到远；tried 是不再列的格子。 */
export function findExits(
  k: Known,
  tried: ReadonlySet<number>,
): { readonly exits: Exit[]; readonly more: number } {
  const found = exitGroups(k, tried);
  return {
    exits: found.slice(0, SHOWN).map(({ cell, steps }) => ({
      pos: posOf(cell),
      door: isDoor(k, cell),
      dir: dirOf(k.hero.cell, cell),
      steps,
    })),
    more: Math.max(found.length - SHOWN, 0),
  };
}
