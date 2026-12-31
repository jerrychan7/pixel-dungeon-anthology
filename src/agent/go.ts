// go X Y：走到这一格，照游戏点这一格的规则做，见方案第 3 节。全新编写。

import type { CharRef } from '@logic/GameEvent';
import type { Known } from '@logic/queries/known';
import { passing } from './messages';
import type { Command } from './parse';
import {
  adjacent,
  DONE,
  interaction,
  known,
  pathTo,
  stop,
  still,
  subjectAt,
  where,
  type Result,
  type Runner,
} from './situation';

/** 一条 go 走的过程 */
interface Walk {
  readonly target: number;
  readonly start: Known;
  readonly acts: boolean;
  readonly npc: boolean;
  /** 开始时目标格子上的敌人 */
  readonly enemy: CharRef | undefined;
  /** 点的时候看得见目标 */
  seen: boolean;
  readonly visits: Map<number, number>;
}

/** 打开的箱子、坟墓之类：写明开了什么、里面掉出什么 */
function opened(walk: Walk, k: Known): string | undefined {
  const before = walk.start.heaps.find((heap) => heap.cell === walk.target);
  if (before === undefined || before.kind === 'item' || before.kind === 'forSale') {
    return undefined;
  }
  const after = k.heaps.find((heap) => heap.cell === walk.target);
  if (after?.kind === before.kind) {
    return undefined;
  }
  const inside = after === undefined ? '' : `: ${after.name}`;
  return `opened ${before.name} ${where(walk.target)}${inside}`;
}

function done(walk: Walk, k: Known): Result {
  const message = opened(walk, k);
  return message === undefined ? DONE : { ...DONE, message };
}

/** 点的是一个敌人时：打到了就做完了；没打到而它不在那一格了，不能说做完 */
function enemyResult(run: Runner, walk: Walk, k: Known, interacted: boolean): Result | null {
  const { enemy, target } = walk;
  if (interacted) {
    return done(walk, k);
  }
  if (enemy === undefined || k.enemies.some((one) => one.ref === enemy && one.cell === target)) {
    return null;
  }
  return run.context.events.slain.has(enemy)
    ? stop('target dead')
    : { ...stop('gone'), message: `the enemy left ${where(target)} before you could hit it` };
}

/** 站在目标格子上了。视野外的东西第一次点只是走过去，走到了再点一次 */
function arrived(walk: Walk, k: Known): Result | null {
  if (!walk.seen && k.heaps.some((heap) => heap.cell === walk.target)) {
    walk.seen = true;
    return null;
  }
  return done(walk, k);
}

/** 点了一次以后：做完了或者走不下去时返回结果，要接着点时返回 null */
function arrival(run: Runner, walk: Walk, before: Known, interacted: boolean): Result | null {
  const { target } = walk;
  const k = known();
  const hit = walk.enemy === undefined ? null : enemyResult(run, walk, k, interacted);
  if (hit !== null) {
    return hit;
  }
  if (k.hero.cell === target) {
    return arrived(walk, k);
  }
  const changed = walk.acts && subjectAt(k, target) !== subjectAt(walk.start, target);
  if (interacted || changed) {
    return done(walk, k);
  }
  if (still(before, k)) {
    if (run.retry(k)) {
      return null;
    }
    return walk.acts && adjacent(k.hero.cell, target)
      ? stop('no effect')
      : run.stuckReason(k, target);
  }
  const count = (walk.visits.get(k.hero.cell) ?? 0) + 1;
  walk.visits.set(k.hero.cell, count);
  if (count >= 3) {
    return stop('loop');
  }
  return run.exceeded() ? stop('limit') : null;
}

/**
 * 打开以后里面的东西顺手捡起来。只有最上面那件是看得见的，捡完还有就说明。
 */
async function collect(run: Runner, walk: Walk, opening: Result): Promise<Result> {
  const { target } = walk;
  const here = (k: Known) => k.heaps.find((heap) => heap.cell === target && heap.kind === 'item');
  if (here(known()) === undefined) {
    return opening;
  }
  const before = known();
  run.port.input.tapCell(target);
  const advance = await run.advance();
  if (advance !== 'ready') {
    return { ...stop(advance), message: opening.message ?? '' };
  }
  const left = here(known());
  if (left === undefined) {
    return { ...opening, message: `${opening.message}; picked it up` };
  }
  const why = still(before, known()) ? 'cannot pick up' : 'picked one up, still there';
  return { ...opening, message: `${opening.message}; ${why}: ${left.name}` };
}

export async function go(run: Runner, command: Command, target: number): Promise<Result> {
  const enemy = known().enemies.find((one) => one.cell === target)?.ref;
  const start = run.begin(command, enemy);
  const walk: Walk = {
    target,
    start,
    ...interaction(start, target),
    enemy,
    seen: start.cells[target]?.seen === 'visible',
    visits: new Map(),
  };
  run.warn(passing(start, pathTo(start, target), target, (ref) => run.letter(ref)));
  const { events, log } = run.context;
  for (;;) {
    const before = known();
    const logged = log.length;
    const attacks = events.attacks;
    run.port.input.tapCell(target);
    const advance = await run.advance();
    if (advance !== 'ready') {
      return stop(advance);
    }
    const struck = events.attacks > attacks;
    const talked = walk.npc && log.length > logged && adjacent(known().hero.cell, target);
    const result = arrival(run, walk, before, struck || talked);
    if (result !== null) {
      return result.message?.startsWith('opened ') === true ? collect(run, walk, result) : result;
    }
  }
}
