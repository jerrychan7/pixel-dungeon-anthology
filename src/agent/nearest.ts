// look nearest：最近的某类格子。全新编写。

import type { Known } from '@logic/queries/known';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { exitGroups, isFrontier } from './exits';
import { isDoorTile, isFlammableTile, isTrapTile, isWaterTile } from './map';
import type { Memory } from './memory';
import type { NearestHit, Only } from './types';
import { around, isWalkable, posOf, stepsFromHero } from './walk';

const SHOWN = 3;

const BY_TILE = {
  water: isWaterTile,
  flammable: isFlammableTile,
  door: isDoorTile,
  trap: isTrapTile,
} as const;

function targets(k: Known, memory: Memory, only: Exclude<Only, 'unexplored'>): number[] {
  if (only === 'item') {
    return memory.items(k).map(({ pos: [x, y] }) => y * LevelGrid.WIDTH + x);
  }
  return [...k.cells.keys()].filter((cell) => {
    const known = k.cells[cell];
    return known !== null && known !== undefined && BY_TILE[only](known.tile);
  });
}

interface Found {
  readonly cell: number;
  readonly steps: number | null;
}

/** 走得到的在前、按步数排；走不到的按直线距离排。 */
function order(hero: number): (a: Found, b: Found) => number {
  const rank = ({ cell, steps }: Found): number =>
    steps ?? LevelGrid.LENGTH + LevelGrid.distance(hero, cell);
  return (a, b) => rank(a) - rank(b) || a.cell - b.cell;
}

/** 相邻的格子算同一片，每片只留排在最前的那一格。 */
function onePerPatch(found: readonly Found[]): Found[] {
  const left = new Set(found.map(({ cell }) => cell));
  return found.filter(({ cell }) => {
    if (!left.delete(cell)) {
      return false;
    }
    const patch = [cell];
    // 同一片里往后追加，for…of 会走到。
    for (const one of patch) {
      for (const next of around(one)) {
        if (left.delete(next)) {
          patch.push(next);
        }
      }
    }
    return true;
  });
}

function measured(k: Known, memory: Memory, only: Only): Found[] {
  const steps = stepsFromHero(k);
  const stepsTo = (cell: number): number | null => {
    const own = steps[cell] ?? -1;
    if (own >= 0) {
      return own;
    }
    // 走不上去的格子（锁门、书架）算走到它旁边，再加一步；能走上去的地形走不到就是走不到。
    if (isWalkable(k, cell)) {
      return null;
    }
    const beside = around(cell)
      .map((next) => steps[next] ?? -1)
      .filter((count) => count >= 0);
    return beside.length === 0 ? null : Math.min(...beside) + 1;
  };
  if (only === 'unexplored') {
    // 和 exits 用同一套归组；一个走得到的都没有时才看走不到的。
    const groups = exitGroups(k, memory.triedExits);
    if (groups.length > 0) {
      return groups;
    }
    const cut = [...k.cells.keys()]
      .filter((cell) => steps[cell] === -1 && !memory.triedExits.has(cell) && isFrontier(k, cell))
      .map((cell) => ({ cell, steps: null }));
    return onePerPatch(cut.sort(order(k.hero.cell)));
  }
  const found = targets(k, memory, only)
    .filter((cell) => cell !== k.hero.cell)
    .map((cell) => ({ cell, steps: stepsTo(cell) }))
    .sort(order(k.hero.cell));
  // 相邻的两堆物品是两样东西，不合并。
  return only === 'item' ? found : onePerPatch(found);
}

/** 最多 3 处，按步数从近到远，不列脚下。知道有、但一处都走不到时给走不到的。 */
export function nearest(k: Known, memory: Memory, only: Only): NearestHit[] {
  memory.observe(k);
  const found = measured(k, memory, only);
  const reachable = found.filter(({ steps }) => steps !== null);
  return (reachable.length > 0 ? reachable : found)
    .slice(0, SHOWN)
    .map(({ cell, steps }) => ({ pos: posOf(cell), steps }));
}
