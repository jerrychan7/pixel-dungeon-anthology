// 执行命令时反复要问局面的几件事，和 go、explore 走的过程里记的东西。全新编写。

import { Dungeon } from '@logic/Dungeon';
import type { CharRef } from '@logic/GameEvent';
import { GameQueries } from '@logic/GameQueries';
import { isLeaving } from '@logic/leaving';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import type { Known, KnownEnemy, KnownHeap } from '@logic/queries/known';
import type { Question } from '@logic/questions';
import type { Memory } from './memory';
import type { Command } from './parse';
import type { Port, StopReason } from './types';
import { around, isWalkable } from './walk';

export const known = (): Known => GameQueries.known();

/** 现在能不能调 known()：没有英雄或关卡时它抛错，换层途中会提前给出新一层的内容 */
export const readable = (): boolean =>
  Dungeon.heroOrNull !== null && Dungeon.levelOrNull !== null && !isLeaving();

export const adjacent = (a: number, b: number): boolean => a !== b && LevelGrid.adjacent(a, b);

export function rooted(k: Known): boolean {
  return k.hero.buffs.some((buff) => buff.id.endsWith('Roots'));
}

export const cellOf = ([x, y]: readonly [number, number]): number => x + y * LevelGrid.WIDTH;

/** 记物品用的键：层和格子 */
export const floorKey = (depth: number, cell: number | ''): string => `${depth}:${cell}`;

/** 点这一格是要对它做点什么（开、解锁、买、交谈、攻击），做的时候站在旁边 */
export function interaction(
  k: Known,
  target: number,
): { readonly acts: boolean; readonly npc: boolean } {
  const npc = k.npcs.some((one) => one.cell === target);
  const tile = k.cells[target]?.tile;
  const heap = k.heaps.find((one) => one.cell === target)?.kind;
  const acts =
    npc ||
    (heap !== undefined && heap !== 'item') ||
    k.enemies.some((enemy) => enemy.cell === target) ||
    tile === Terrain.LOCKED_DOOR ||
    tile === Terrain.LOCKED_EXIT ||
    tile === Terrain.ALCHEMY;
  return { acts, npc };
}

/** 这一格上能被改变的东西 */
export function subjectAt(k: Known, cell: number): string {
  return JSON.stringify([
    k.cells[cell]?.tile,
    k.heaps.find((heap) => heap.cell === cell),
    k.enemies.some((enemy) => enemy.cell === cell),
  ]);
}

/** 算坏的状态。只是饿了不算，饿坏了（开始掉血）才算 */
export const badBuffs = (k: Known): Known['hero']['buffs'] =>
  k.hero.buffs.filter((buff) => buff.harmful && (buff.damaging || !buff.id.endsWith('Hunger')));

/** 出现了开始时不在场的敌人 */
export const newcomer = (k: Known, present: ReadonlySet<CharRef>): boolean =>
  k.enemies.some((enemy) => !present.has(enemy.ref));

/** 一条 explore 走的过程 */
export interface Trip {
  /** explore X Y 的坐标 */
  readonly goal: number | undefined;
  /** 还没走到 goal 时是它 */
  heading: number | undefined;
  /** 开始时已经知道的物品堆 */
  readonly items: ReadonlySet<number>;
  readonly hadExit: boolean;
  /** 是否已经走到过指定的坐标 */
  arrived: boolean;
  /** 这条命令里走不过去的格子 */
  readonly failed: Set<number>;
  failures: number;
  readonly visits: Map<string, number>;
}

export interface Destination {
  readonly target: number;
  /** 去捡东西 */
  readonly picking: boolean;
}

/** 回合数、位置都没变 */
export function still(before: Known, after: Known): boolean {
  return before.turns === after.turns && before.hero.cell === after.hero.cell;
}

/** 英雄脚下的普通物品堆 */
export const underfoot = (k: Known): KnownHeap | undefined =>
  k.heaps.find((heap) => heap.cell === k.hero.cell && heap.kind === 'item');

/** 一个格子在返回里的写法 */
export const where = (cell: number): string =>
  `@${cell % LevelGrid.WIDTH},${Math.floor(cell / LevelGrid.WIDTH)}`;

/** 现在不会主动动手的敌人：睡着的，和没被惊动的（活雕像之类） */
export const idleState = (state: KnownEnemy['state']): boolean =>
  state === 'sleeping' || state === 'passive';

/** 点这一格会上下楼的地形 */
export function isStairs(k: Known, cell: number): boolean {
  const tile = k.cells[cell]?.tile;
  return (
    tile === Terrain.EXIT ||
    tile === Terrain.UNLOCKED_EXIT ||
    tile === Terrain.ENTRANCE ||
    tile === Terrain.LOCKED_EXIT
  );
}

const TRAPS = [
  Terrain.TOXIC_TRAP,
  Terrain.FIRE_TRAP,
  Terrain.PARALYTIC_TRAP,
  Terrain.POISON_TRAP,
  Terrain.ALARM_TRAP,
  Terrain.LIGHTNING_TRAP,
  Terrain.GRIPPING_TRAP,
  Terrain.SUMMONING_TRAP,
];

/** 没有已知的路时，说出是什么隔开了；说不出时是 undefined */
export function cutBy(k: Known, target: number): string | undefined {
  const barriers: readonly (readonly [string, readonly number[]])[] = [
    ['a locked door', [Terrain.LOCKED_DOOR, Terrain.LOCKED_EXIT]],
    ['a known trap', TRAPS],
    ['a chasm', [Terrain.CHASM]],
  ];
  const through = (tiles: readonly number[]): boolean => {
    const queue = [k.hero.cell];
    const seen = new Set(queue);
    for (const cell of queue) {
      for (const next of around(cell)) {
        const tile = k.cells[next]?.tile;
        if (
          !seen.has(next) &&
          tile !== undefined &&
          (isWalkable(k, next) || tiles.includes(tile))
        ) {
          seen.add(next);
          queue.push(next);
        }
      }
    }
    return seen.has(target);
  };
  return barriers.find(([, tiles]) => through(tiles))?.[0];
}

/** 开始时看见睡着、现在看见醒着的敌人。engaged 是这条命令要打的那一个，它醒来是意料之中 */
export function woken(start: Known, now: Known, engaged: CharRef | undefined): KnownEnemy[] {
  const asleep = new Set(
    start.enemies.filter((one) => one.seenNow && idleState(one.state)).map((one) => one.ref),
  );
  return now.enemies.filter(
    (one) => asleep.has(one.ref) && one.ref !== engaged && one.seenNow && !idleState(one.state),
  );
}

/** 只走已知能走的格子、绕开 avoid 里的格子，能不能走到 target */
export function reachable(k: Known, target: number, avoid: ReadonlySet<number>): boolean {
  const queue = [k.hero.cell];
  const seen = new Set(queue);
  // 遍历时往后追加，for…of 会走到新追加的项。
  for (const cell of queue) {
    for (const next of around(cell)) {
      if (next === target) {
        return true;
      }
      if (!seen.has(next) && !avoid.has(next) && isWalkable(k, next)) {
        seen.add(next);
        queue.push(next);
      }
    }
  }
  return false;
}

/** createAgent 从游戏发来的事件里记下的东西，执行时看 */
export interface Events {
  /** 通关或走到地面，地牢不再推进 */
  ended: boolean;
  /** 已经要离开这一层，还没算完 */
  left: boolean;
  /** 死掉的角色 */
  readonly slain: Set<CharRef>;
  /** 英雄出手的次数 */
  attacks: number;
  /** 敌人打中英雄的次数 */
  taken: number;
  /** 持续掉血最近一回合掉了多少；没有在掉时是 null */
  tick: number | null;
  /** 已经报过 target dead 的敌人 */
  readonly reported: Set<CharRef>;
}

export interface ExecuteContext {
  readonly port: Port;
  readonly memory: Memory;
  /** 最后提出、还没回答的问题；回答以后由 answered 去掉 */
  readonly question: () => Question | null;
  readonly answered: (question: Question['id']) => void;
  /** 这次调用里收到的日志 */
  readonly log: string[];
  readonly events: Events;
  /** explore 见过、还没捡的普通物品，写成「层:格子」，跨调用保留 */
  readonly loot: Set<string>;
  /** 走到了却拿不起来的物品，写法同上；值是那时身上的物品数，少了就可以再捡 */
  readonly stuck: Map<string, number>;
  /** explore 走向某处却没看到新格子的次数，按层记 */
  readonly tries: Map<number, { readonly cell: number; count: number }[]>;
}

/** ready 表示游戏又在等玩家操作了 */
export type Advance = 'ready' | StopReason;

/** 一条命令做完的结果。reason 为 null 是正常做完 */
export interface Result {
  readonly reason: StopReason | null;
  readonly by?: string;
  readonly invalid?: string;
  /** 因为什么停的 */
  readonly message?: string;
  /** 做了什么：打中几次、认出了什么之类，不管停没停都写 */
  readonly report?: string;
  /** 这条命令实际走了几步 */
  readonly steps?: number;
}

export const DONE: Result = { reason: null };
export const stop = (reason: StopReason, by?: string): Result =>
  by === undefined ? { reason } : { reason, by };
export const invalid = (message: string): Result => ({ reason: null, invalid: message });
export const ended = (advance: Advance): Result => (advance === 'ready' ? DONE : stop(advance));

/** explore 用到的执行器的部分，见 run-steps.ts */
export interface Runner {
  readonly context: ExecuteContext;
  readonly port: Port;
  /** 开始做一条命令：记下开始时的局面和停下条件 */
  begin(command: Command, engaged?: CharRef): Known;
  /** 发出操作以后推进到游戏又等玩家，或者出现要停下的事 */
  advance(): Promise<Advance>;
  /** 这条命令超过了步数或回合数上限 */
  exceeded(): boolean;
  /** 发了操作却什么都没变时，说明是哪种情况 */
  stuckReason(k: Known, target: number): Result;
  /** 敌人的字母 */
  letter(ref: CharRef): string | undefined;
  /** 命令开始时就在场、或者再次出现不算新情况的敌人 */
  readonly present: ReadonlySet<CharRef>;
  /** 什么都没变时要不要再点一次 */
  retry(k: Known): boolean;
  /** 这条命令要先提醒的话 */
  warn(warnings: readonly string[]): void;
}

/** 从英雄到 target 的一条最短的已知路，不含起点；不经过 avoid 里的格子。没有路时是空的 */
export function pathTo(k: Known, target: number, avoid: ReadonlySet<number> = new Set()): number[] {
  const from = new Map<number, number>([[k.hero.cell, -1]]);
  const queue = [k.hero.cell];
  // 遍历时往后追加，for…of 会走到新追加的项。
  for (const cell of queue) {
    for (const next of around(cell)) {
      if (!from.has(next) && !avoid.has(next) && (next === target || isWalkable(k, next))) {
        from.set(next, cell);
        queue.push(next);
      }
    }
    if (from.has(target)) {
      break;
    }
  }
  const path: number[] = [];
  for (let cell = target; from.has(cell) && cell !== k.hero.cell; cell = from.get(cell) ?? -1) {
    path.unshift(cell);
  }
  return path;
}
