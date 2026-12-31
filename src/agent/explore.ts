// explore 和 explore X Y：反复走向没探过的地方，顺手捡普通物品，见方案第 3 节。全新编写。

import { GameQueries } from '@logic/GameQueries';
import { LevelGrid } from '@logic/levels/LevelGrid';
import type { Known } from '@logic/queries/known';
import { defaultConditions } from './conditions';
import { findExits } from './exits';
import { exploredNote } from './messages';
import type { Command } from './parse';
import {
  cellOf,
  floorKey,
  idleState,
  invalid,
  isStairs,
  known,
  newcomer,
  pathTo,
  readable,
  rooted,
  still,
  stop,
  underfoot,
  where,
  type Advance,
  type Destination,
  type Result,
  type Runner,
  type Trip,
} from './situation';
import { stepsFromHero } from './walk';

/** explore X Y 到了以后，走这么多步以内的出口算「附近」 */
const NEAR_STEPS = 8;

/** 身上的东西比拿不起来那时少了，就可以再去捡 */
function canTry(stuck: Map<string, number>, key: string): boolean {
  const carried = stuck.get(key);
  if (carried !== undefined && GameQueries.carriedItems().length >= carried) {
    return false;
  }
  stuck.delete(key);
  return true;
}

/** 走向这一处（含两格以内）两次都没看到新格子 */
function givenUp(run: Runner, depth: number, cell: number): boolean {
  const tries = run.context.tries.get(depth) ?? [];
  return tries.some((one) => one.count >= 2 && LevelGrid.distance(one.cell, cell) <= 2);
}

function noteTry(run: Runner, depth: number, cell: number, sawMore: boolean): void {
  const tries = run.context.tries.get(depth) ?? [];
  const near = tries.filter((one) => LevelGrid.distance(one.cell, cell) <= 2);
  if (sawMore) {
    for (const one of near) {
      one.count = 0;
    }
  } else if (near[0] === undefined) {
    tries.push({ cell, count: 1 });
  } else {
    near[0].count += 1;
  }
  run.context.tries.set(depth, tries);
}

/** 自己挑的去处记下有没有看到新格子。半路被打断、离得还远的不算去过 */
function countTry(run: Runner, before: Known, target: number, sawMore: boolean): void {
  const after = known();
  const there =
    after.hero.cell === before.hero.cell || LevelGrid.distance(after.hero.cell, target) <= 3;
  if (sawMore || there) {
    noteTry(run, before.depth, target, sawMore);
  }
}

const seenCount = (k: Known): number => k.cells.reduce((sum, c) => sum + Number(c !== null), 0);

/**
 * 走到 target。本层有离不开水的敌人、又有不经过它那片水的路时，一格一格地走那条路，
 * 否则点目标格子让游戏自己找路。
 */
export async function walk(run: Runner, target: number): Promise<Advance> {
  const { danger } = run.context.memory;
  for (;;) {
    const k = known();
    // 一格一格走时每一格都要点，楼梯格一点就换层，路要绕开它们
    const path = danger.size === 0 ? [] : pathTo(k, target, new Set([...danger, ...stairsOf(k)]));
    const [next] = path;
    run.port.input.tapCell(next ?? target);
    const advance = await run.advance();
    if (advance !== 'ready' || next === undefined || next === target) {
      return advance;
    }
    const after = known();
    if (after.hero.cell !== next || newcomer(after, run.present) || run.exceeded()) {
      return advance;
    }
  }
}

/** 开始前就不走的两种情况 */
function refusal(command: Command, start: Known, goal: number | undefined): Result | null {
  if (goal !== undefined && (start.cells[goal] === null || isStairs(start, goal))) {
    return invalid('explore goes to a known cell from the exits line, never to stairs; use go X Y');
  }
  // 条件里有 new 时，醒着的敌人在场就不走；用 until only 或 until none 去掉 new 才照走
  const wary = (command.until ?? defaultConditions('explore')).some((one) => one.name === 'new');
  return wary && start.enemies.some((enemy) => !idleState(enemy.state)) ? stop('enemies') : null;
}

export async function explore(
  run: Runner,
  command: Command,
  goal: number | undefined,
): Promise<Result> {
  const start = run.begin(command);
  const refused = refusal(command, start, goal);
  if (refused !== null) {
    return refused;
  }
  const trip = startTrip(run, start, goal);
  for (;;) {
    const before = known();
    const found = discovery(run, trip, before);
    if (found !== null) {
      await pickUnderfoot(run);
      return found;
    }
    const next = destination(run, trip, before);
    if ('reason' in next) {
      return next;
    }
    const seen = seenCount(before);
    const advance = await walk(run, next.target);
    // 走到了要捡的东西上不算：一堆有好几件时要原地点好几次
    const reached = next.picking && readable() && known().hero.cell === next.target;
    if (next.target !== trip.heading && !reached && readable()) {
      countTry(run, before, next.target, seenCount(known()) > seen);
    }
    if (advance !== 'ready') {
      return stop(advance);
    }
    const result = explored(run, trip, next, before);
    if (result !== null) {
      return result;
    }
  }
}

export function startTrip(run: Runner, start: Known, goal: number | undefined): Trip {
  return {
    goal,
    heading: goal,
    items: new Set(run.context.memory.items(start).map((item) => cellOf(item.pos))),
    hadExit: exitKnown(run, start),
    arrived: false,
    failed: new Set(),
    failures: 0,
    visits: new Map(),
  };
}

function exitKnown(run: Runner, k: Known): boolean {
  return run.context.memory.places(k).some((place) => place.kind === 'stairsDown');
}

/** 记下看见的普通物品；出现要停下看的东西时返回结果 */
export function discovery(run: Runner, trip: Trip, k: Known): Result | null {
  const { loot, stuck } = run.context;
  for (const heap of k.heaps) {
    if (heap.kind !== 'item') {
      if (!trip.items.has(heap.cell)) {
        return { ...stop('item'), message: `item: ${heap.name} ${where(heap.cell)}` };
      }
    } else if (canTry(stuck, floorKey(k.depth, heap.cell))) {
      loot.add(floorKey(k.depth, heap.cell));
    }
  }
  if (trip.hadExit) {
    return null;
  }
  const exit = run.context.memory.places(k).find((place) => place.kind === 'stairsDown');
  return exit === undefined
    ? null
    : { ...stop('stairs found'), message: `stairs down ${where(cellOf(exit.pos))}` };
}

/** 要停下看别的东西时，脚下的普通物品先捡起来 */
export async function pickUnderfoot(run: Runner): Promise<void> {
  for (;;) {
    const before = known();
    const heap = underfoot(before);
    if (heap === undefined) {
      return;
    }
    run.port.input.tapCell(heap.cell);
    if ((await run.advance()) !== 'ready' || still(before, known())) {
      return;
    }
  }
}

const stairsOf = (k: Known): number[] => [...k.cells.keys()].filter((cell) => isStairs(k, cell));

/** 这一步走到哪：指定的坐标、最近的没捡的物品，或者最近的出口 */
function destination(run: Runner, trip: Trip, k: Known): Destination | Result {
  if (trip.heading !== undefined) {
    return { target: trip.heading, picking: false };
  }
  const { memory } = run.context;
  const distances = stepsFromHero(k);
  const stepsTo = (cell: number): number => distances[cell] ?? -1;
  // explore X Y 到了以后只管附近的，不一路走回别处
  const near = (cell: number): boolean => trip.goal === undefined || stepsTo(cell) <= NEAR_STEPS;
  // 要穿过食人鱼那片水才到得了的地方，排在别的后面
  const dry = (cell: number): boolean =>
    memory.danger.size === 0 ||
    cell === k.hero.cell ||
    (!memory.danger.has(cell) && pathTo(k, cell, memory.danger).length > 0);
  const prefix = floorKey(k.depth, '');
  const [item] = [...run.context.loot]
    .filter((one) => one.startsWith(prefix))
    .map((one) => Number(one.slice(prefix.length)))
    .filter((cell) => !trip.failed.has(cell) && stepsTo(cell) >= 0 && near(cell) && dry(cell))
    .filter((cell) => !givenUp(run, k.depth, cell))
    // 楼梯格上只有看得见物品堆时点下去才是捡东西，不然就是上下楼
    .filter((cell) => !isStairs(k, cell) || k.heaps.some((heap) => heap.cell === cell))
    .toSorted((a, b) => stepsTo(a) - stepsTo(b));
  if (item !== undefined) {
    return { target: item, picking: true };
  }
  const tried = new Set([...memory.triedExits, ...trip.failed]);
  const { exits } = findExits(k, new Set([...tried, ...stairsOf(k)]));
  const blocked = [...trip.failed].at(-1);
  if (exits.length === 0) {
    // 还有走不过去的出口时不能说探完了
    return blocked === undefined
      ? { ...stop('explored'), message: exploredNote(memory, k) }
      : run.stuckReason(k, blocked);
  }
  const open = exits.filter((exit) => !givenUp(run, k.depth, cellOf(exit.pos)));
  const safe = open.filter((exit) => dry(cellOf(exit.pos)));
  const choices = safe.filter((exit) => near(cellOf(exit.pos)));
  const [first] = choices;
  if (first !== undefined && (trip.goal === undefined || choices.length === 1)) {
    return { target: cellOf(first.pos), picking: false };
  }
  const ways = exits.map((exit) => `${exit.dir} ${where(cellOf(exit.pos))}`).join('; ');
  const why = open.length === 0 ? 'these showed nothing new twice' : 'ways from here';
  return { ...stop('fork'), message: `${why}: ${ways}` };
}

/** explore 走了一段以后：要停时返回结果 */
function explored(run: Runner, trip: Trip, next: Destination, before: Known): Result | null {
  const { target, picking } = next;
  const after = known();
  if (after.hero.cell === target) {
    trip.failures = 0;
    trip.arrived = trip.arrived || target === trip.heading;
    if (target === trip.heading) {
      trip.heading = undefined;
    }
    if (picking) {
      const full = pickedUp(run, before, after, target);
      if (full !== null) {
        return full;
      }
      // 一堆有好几件时要在原地点好几次，捡到了就不算原地打转
      if (!still(before, after)) {
        trip.visits.clear();
      }
    } else {
      run.context.memory.markTried(target);
    }
  } else if (still(before, after)) {
    trip.failed.add(target);
    trip.failures += 1;
    if (rooted(after) || target === trip.heading || trip.failures >= 2) {
      return run.stuckReason(after, target);
    }
  }
  const place = `${target}:${after.hero.cell}`;
  const count = (trip.visits.get(place) ?? 0) + 1;
  trip.visits.set(place, count);
  if (count >= 3) {
    return stop('loop');
  }
  return run.exceeded() ? stop('limit') : null;
}

/** 走到物品上以后：拿不起来时停下 */
function pickedUp(run: Runner, before: Known, after: Known, target: number): Result | null {
  const { loot, stuck } = run.context;
  const key = floorKey(after.depth, target);
  const left = after.heaps.some((heap) => heap.cell === target && heap.kind === 'item');
  if (!left) {
    loot.delete(key);
  } else if (still(before, after)) {
    // 站在上面点了也拿不起来
    stuck.set(key, GameQueries.carriedItems().length);
    loot.delete(key);
    const name = underfoot(after)?.name ?? '';
    return { ...stop('item'), message: `cannot pick up: ${name} ${where(target)}` };
  }
  return null;
}
