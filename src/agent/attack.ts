// attack 命令：近身打和原地投掷、施法，见方案第 3 节。全新编写。

import type { CharRef, ItemRef } from '@logic/GameEvent';
import { GameQueries } from '@logic/GameQueries';
import { t } from '@logic/items/wands/i18n';
import type { KnownEnemy } from '@logic/queries/known';
import { carried, numberedItem, respond } from './items';
import type { Command } from './parse';
import type { RunSteps } from './run-steps';
import {
  adjacent,
  DONE,
  invalid,
  isStairs,
  known,
  readable,
  still,
  stop,
  where,
  type Result,
} from './situation';

function find(ref: CharRef): KnownEnemy | undefined {
  return known().enemies.find((enemy) => enemy.ref === ref);
}

/**
 * 盯住的敌人是不是可以说它死了：这条命令里出过手，或者经验涨了。走出视野以后死掉的不说，
 * 否则等于告诉玩家看不见的事。
 */
function killed(run: RunSteps, ref: CharRef): boolean {
  const { events } = run.context;
  const start = run.startedWith?.hero;
  const now = known().hero;
  const gained = start !== undefined && (now.level > start.level || now.xp > start.xp);
  if (events.slain.has(ref) && (gained || events.attacks > run.attacksBefore)) {
    events.reported.add(ref);
    return true;
  }
  return false;
}

/** last 是最后看见它的格子 */
function lost(run: RunSteps, ref: CharRef, last?: number): Result {
  if (killed(run, ref)) {
    return stop('target dead');
  }
  return last === undefined
    ? stop('gone')
    : { ...stop('gone'), message: `last seen at ${where(last)}` };
}

/** 打完以后对方还剩多少（血条），和法杖格子上玩家看得到的次数。打掉多少看头顶飘过的数字 */
function report(letter: string, ref: CharRef, wand: ItemRef | null): string | undefined {
  if (!readable()) {
    return undefined;
  }
  const left = find(ref);
  const rest =
    left === undefined || left.hp === null
      ? []
      : [`${letter} now ${Math.max(Math.round((left.hp * 100) / left.maxHp), 1)}%`];
  const charges = wand === null ? null : GameQueries.itemDetails(wand)?.item.topLeft;
  if (charges !== null && charges !== undefined) {
    rest.push(`wand ${charges}`);
  }
  return rest.length === 0 ? undefined : rest.join(', ');
}

export async function attack(
  run: RunSteps,
  command: Command,
  { enemy: letter, with: item, times }: Extract<Command, { verb: 'attack' }>,
): Promise<Result> {
  const ref = run.context.memory.enemyRef(letter);
  if (ref !== null && run.context.events.reported.has(ref)) {
    return stop('target dead');
  }
  if (ref === null || find(ref) === undefined) {
    return invalid(`no enemy "${letter}" in view`);
  }
  const attacks = run.context.events.attacks;
  const result =
    item === undefined
      ? await melee(run, command, ref, times ?? Number.POSITIVE_INFINITY)
      : await ranged(run, command, ref, item, times ?? 1);
  const used = item === undefined ? null : run.context.memory.itemOfNumber(item);
  const wand = used !== null && GameQueries.itemUse(used)?.action === 'ZAP' ? used : null;
  const struck = run.context.events.attacks > attacks;
  const text = struck ? report(letter, ref, wand) : undefined;
  return text === undefined ? result : { ...result, report: text };
}

async function melee(
  run: RunSteps,
  command: Command,
  ref: CharRef,
  times: number,
): Promise<Result> {
  run.begin(command, ref, ref);
  run.attacksBefore = run.context.events.attacks;
  const visits = new Map<number, number>();
  let done = 0;
  let last: number | undefined;
  while (done < times) {
    const target = find(ref);
    // 只是感知到、还看不见的敌人，点它那一格是走过去，看见以后再点才是攻击
    const cell = target?.cell ?? chase(run, ref, last);
    if (cell === undefined) {
      return lost(run, ref, last);
    }
    last = cell;
    const before = known();
    const attacks = run.context.events.attacks;
    run.port.input.tapCell(cell);
    const advance = await run.advance();
    const struck = run.context.events.attacks > attacks;
    if (struck) {
      done += 1;
      visits.clear();
    }
    if (advance !== 'ready') {
      return stop(advance);
    }
    if (run.context.events.slain.has(ref)) {
      break;
    }
    const k = known();
    if (!struck) {
      if (still(before, k)) {
        if (run.retry(k)) {
          continue;
        }
        return run.stuckReason(k, cell);
      }
      const count = (visits.get(k.hero.cell) ?? 0) + 1;
      visits.set(k.hero.cell, count);
      if (count >= 3) {
        return stop('loop');
      }
    }
    if (run.exceeded()) {
      return stop('limit');
    }
  }
  return run.context.events.slain.has(ref) ? lost(run, ref) : DONE;
}

/** 走着走着看不见了：最后看见的地方还没走到跟前就接着走过去，走过去再看 */
function chase(run: RunSteps, ref: CharRef, last: number | undefined): number | undefined {
  if (last === undefined || run.context.events.slain.has(ref)) {
    return undefined;
  }
  const k = known();
  const near = last === k.hero.cell || adjacent(k.hero.cell, last);
  return near || isStairs(k, last) ? undefined : last;
}

async function ranged(
  run: RunSteps,
  command: Command,
  ref: CharRef,
  number: number,
  times: number,
): Promise<Result> {
  const found = numberedItem(run.context, number);
  if (typeof found === 'string') {
    return invalid(found);
  }
  const item = found.ref;
  const use = GameQueries.itemUse(item);
  if (use === null) {
    return invalid(`no item ${number}`);
  }
  if (use.attack === 'use') {
    return invalid(
      `default action of item ${number} is ${use.action ?? 'none'}, not throw or zap; use "use ${number}"`,
    );
  }
  if (use.attack === 'utility') {
    return invalid(`item ${number} is not for attacking; use "use ${number}"`);
  }
  run.begin(command, ref, ref);
  run.attacksBefore = run.context.events.attacks;
  for (let shot = 0; shot < times && !run.context.events.slain.has(ref); shot += 1) {
    const result = await shoot(run, ref, item);
    if (result !== null) {
      return result;
    }
  }
  return run.context.events.slain.has(ref) ? lost(run, ref) : DONE;
}

/** 扔一次或施法一次；要停下时返回结果 */
async function shoot(run: RunSteps, ref: CharRef, item: ItemRef): Promise<Result | null> {
  const target = find(ref);
  if (target === undefined) {
    return lost(run, ref);
  }
  const use = GameQueries.itemUse(item);
  if (use === null || use.action === null || use.charges === 0 || !carried(item)) {
    return stop('no ammo');
  }
  const line = GameQueries.shotAt(target.cell);
  if (line !== 'clear') {
    return stop('blocked', line.blockedBy === null ? undefined : run.letter(line.blockedBy));
  }
  const logged = run.context.log.length;
  run.port.input.useItem(item, use.action);
  const asked = run.context.question();
  if (asked?.kind !== 'cell') {
    return stop(asked === null ? 'no effect' : 'question');
  }
  respond(run.context, asked, { cell: target.cell });
  const advance = await run.advance();
  // 没认出的法杖看不出次数，空放时游戏只给一句提示
  if (run.context.log.slice(logged).includes(t('Wand.fizzles'))) {
    return stop('no ammo');
  }
  return advance === 'ready' ? null : stop(advance);
}
