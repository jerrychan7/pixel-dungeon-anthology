// search walls：走到墙边搜暗门，直到发现新东西或能搜的墙都搜过，见方案第 3 节。全新编写。
// 游戏里主动搜一次，范围内的暗门必定发现，所以搜过的墙不再搜。

import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import type { Known } from '@logic/queries/known';
import { discovery, pickUnderfoot, startTrip, walk } from './explore';
import { defaultConditions } from './conditions';
import { nothingFoundNote } from './messages';
import type { Command } from './parse';
import {
  idleState,
  known,
  rooted,
  still,
  stop,
  where,
  type Result,
  type Runner,
  type Trip,
} from './situation';
import { around, stepsFromHero } from './walk';

/** 墙后面往外看几格、左右各几格，数其中完全不知道的格子 */
const DEPTH = 4;
const HALF_WIDTH = 2;

/**
 * 这面墙值不值得搜，0 是不用搜。暗门两边都能走，所以只看上下左右挨着可走格子的墙，
 * 对面已经知道而且走不上去的不算。死胡同尽头的墙和背后大片未知的墙分数高。
 */
function weight(k: Known, wall: number, floor: number): number {
  const out = wall - floor;
  const beyond = wall + out;
  const other = k.cells[beyond];
  if (other === undefined || (other !== null && !isWalkableTile(other.tile))) {
    return 0;
  }
  const side = Math.abs(out) === 1 ? LevelGrid.WIDTH : 1;
  let unknown = 0;
  for (let depth = 1; depth <= DEPTH; depth += 1) {
    for (let across = -HALF_WIDTH; across <= HALF_WIDTH; across += 1) {
      unknown += Number(k.cells[wall + out * depth + side * across] === null);
    }
  }
  const ways = around(floor, LevelGrid.NEIGHBOURS4).filter((next) => {
    const cell = k.cells[next];
    return cell !== null && cell !== undefined && isWalkableTile(cell.tile);
  });
  return 1 + unknown / 5 + (ways.length <= 1 ? 3 : 0);
}

const isWalkableTile = (tile: number): boolean => (Terrain.flags(tile) & Terrain.PASSABLE) !== 0;

/** 下一个去搜的位置：周围没搜过的墙分数高、走得近的优先；没有时是 null */
export function searchSpot(
  k: Known,
  searched: ReadonlySet<number>,
  skip: ReadonlySet<number>,
): number | null {
  const steps = stepsFromHero(k);
  const weights = new Map<number, number>();
  for (const [floor, distance] of steps.entries()) {
    if (distance < 0) {
      continue;
    }
    for (const wall of around(floor, LevelGrid.NEIGHBOURS4)) {
      if (k.cells[wall]?.tile === Terrain.WALL && !searched.has(wall)) {
        weights.set(wall, Math.max(weights.get(wall) ?? 0, weight(k, wall, floor)));
      }
    }
  }
  let best: number | null = null;
  let score = 0;
  for (const [cell, distance] of steps.entries()) {
    if (distance < 0 || skip.has(cell)) {
      continue;
    }
    const sum = around(cell).reduce((total, next) => total + (weights.get(next) ?? 0), 0);
    const value = sum / (distance + 3);
    if (value > score) {
      best = cell;
      score = value;
    }
  }
  return best;
}

const DOORS: ReadonlySet<number> = new Set([Terrain.DOOR, Terrain.OPEN_DOOR, Terrain.LOCKED_DOOR]);

/** 开始时是墙或完全不知道、现在看得出是门的格子 */
function newDoor(start: Known, now: Known): Result | null {
  const found = now.cells.findIndex((cell, index) => {
    const before = start.cells[index];
    return (
      cell !== null && DOORS.has(cell.tile) && (before === null || before?.tile === Terrain.WALL)
    );
  });
  if (found < 0) {
    return null;
  }
  const kind = start.cells[found] === null ? 'new door' : 'hidden door';
  return { ...stop('found'), message: `${kind} ${where(found)}` };
}

/** 走向要搜的位置。到了返回 true，要重新挑返回 false，要停下返回结果 */
async function approach(
  run: Runner,
  trip: Trip,
  before: Known,
  spot: number,
  done: Set<number>,
): Promise<boolean | Result> {
  const advance = await walk(run, spot);
  if (advance !== 'ready') {
    return stop(advance);
  }
  const after = known();
  if (after.hero.cell === spot) {
    return true;
  }
  if (still(before, after)) {
    done.add(spot);
    return rooted(after) ? stop('no effect') : false;
  }
  // 走到一半被游戏打断：回到开头看发现了什么，再挑位置
  const place = `${spot}:${after.hero.cell}`;
  const count = (trip.visits.get(place) ?? 0) + 1;
  trip.visits.set(place, count);
  return count >= 3 ? stop('loop') : false;
}

export async function searchWalls(run: Runner, command: Command): Promise<Result> {
  const start = run.begin(command);
  // 和 explore 一样：条件里有 new 时，醒着的敌人在场就不走
  const wary = (command.until ?? defaultConditions(command.verb)).some((one) => one.name === 'new');
  if (wary && start.enemies.some((enemy) => !idleState(enemy.state))) {
    return stop('enemies');
  }
  const { memory } = run.context;
  const trip = startTrip(run, start, undefined);
  // 这条命令里不再去的位置：搜过的和走不过去的。每次至少多一个或英雄挪了地方，所以会结束
  const done = new Set<number>();
  for (;;) {
    const before = known();
    const found = newDoor(start, before) ?? discovery(run, trip, before);
    if (found !== null) {
      await pickUnderfoot(run);
      return found;
    }
    if (run.exceeded()) {
      return { ...stop('limit'), message: 'not finished; repeat search walls' };
    }
    const spot = searchSpot(before, memory.searchedWalls, done);
    if (spot === null) {
      return { ...stop('searched'), message: nothingFoundNote(memory, before) };
    }
    if (before.hero.cell !== spot) {
      const arrived = await approach(run, trip, before, spot, done);
      if (arrived === false) {
        continue;
      }
      if (arrived !== true) {
        return arrived;
      }
    }
    done.add(spot);
    run.port.input.search();
    memory.markSearched(known());
    const advance = await run.advance();
    if (advance !== 'ready') {
      return newDoor(start, known()) ?? stop(advance);
    }
  }
}
