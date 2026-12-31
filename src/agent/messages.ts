// 停下、提醒时写给 AI 的那句说明。全新编写。

import { Dungeon } from '@logic/Dungeon';
import type { CharRef } from '@logic/GameEvent';
import { Terrain } from '@logic/levels/Terrain';
import type { Known, KnownEnemy } from '@logic/queries/known';
import { language } from '@shared/i18n';
import type { Memory } from './memory';
import { adjacent, badBuffs, cellOf, idleState, where, woken } from './situation';
import type { StopReason } from './types';

const chinese = (): boolean => language().startsWith('zh');

/** 说明里提到敌人时用的字母 */
type Letter = (ref: CharRef) => string | undefined;

export interface Since {
  readonly start: Known;
  readonly now: Known;
  readonly letter: Letter;
  readonly engaged: CharRef | undefined;
  /** 命令开始时已经配过字母的敌人 */
  readonly lettered: ReadonlySet<CharRef>;
}

function newEnemies(reason: 'new' | 'dist', since: Since): string | undefined {
  const { start, now, letter, engaged, lettered } = since;
  const name = (one: KnownEnemy): string =>
    `${letter(one.ref) ?? '?'} ${one.name} ${where(one.cell)}`;
  const had = new Set(start.enemies.map((one) => one.ref));
  const fresh = now.enemies.filter((one) => reason === 'dist' || !had.has(one.ref));
  const again = chinese() ? '又出现' : 'reappeared';
  const awake = chinese() ? '醒了' : 'woke up';
  // new 只写字母，敌人行里有名字和坐标
  const parts = fresh.map((one) => {
    if (reason === 'dist') {
      return name(one);
    }
    return lettered.has(one.ref) ? `${letter(one.ref) ?? '?'} ${again}` : (letter(one.ref) ?? '?');
  });
  const risen = reason === 'new' ? woken(start, now, engaged) : [];
  parts.push(...risen.map((one) => `${letter(one.ref) ?? '?'} ${awake}`));
  return parts.length === 0 ? undefined : `${reason}: ${parts.join('; ')}`;
}

/** 只看原因这个词看不出为什么停时补的话 */
const PLAIN: Partial<Record<StopReason, string>> = {
  hp: 'hp is below the until threshold',
  hurt: 'you were hurt',
  'no effect': 'nothing changed; see log',
  'no path': 'no known way there',
  limit: 'over the step or turn limit of one command, or 30s in one call',
  loop: 'kept coming back to the same cell',
  gone: 'the enemy is out of view',
  'no ammo': 'nothing left to throw, or no charges',
  blocked: 'something is in the way',
  enemies:
    'an awake enemy is in view: attack it, or walk anyway with "until only hp<N" or "until none"',
  question: 'answer the question first (choose or target)',
  lost: 'lost more hp in this command than the until limit',
  ended: 'the dungeon is closed',
  paused: 'the player paused the game',
  human: 'the player took over',
  hidden: 'the page is in the background and the game cannot run there',
  aborted: 'the caller aborted this call',
};

export function explain(reason: StopReason, since: Since | null): string | undefined {
  if (since !== null && (reason === 'new' || reason === 'dist')) {
    return newEnemies(reason, since);
  }
  if (since !== null && (reason === 'status' || reason === 'hurt')) {
    const had = new Set(badBuffs(since.start).map((buff) => buff.id));
    const fresh = badBuffs(since.now).filter((buff) => !had.has(buff.id));
    if (fresh.length > 0) {
      return `status: ${fresh.map((buff) => buff.name).join(', ')}`;
    }
  }
  return PLAIN[reason];
}

/** 这条命令里触发的陷阱。开始时看得出种类的写上名字 */
export function sprung(start: Known, now: Known): string[] {
  return now.cells.flatMap((cell, index) => {
    const before = start.cells[index];
    if (cell?.tile !== Terrain.INACTIVE_TRAP || before === null || before === undefined) {
      return [];
    }
    if (before.tile === Terrain.INACTIVE_TRAP) {
      return [];
    }
    // 暗陷阱在触发以前看起来是空地，说不出种类
    const name = before.tile === Terrain.EMPTY ? '' : ` (${Dungeon.level.tileName(before.tile)})`;
    return [`trap triggered ${where(index)}${name}`];
  });
}

/** 还没打开的门和已经见过的楼梯 */
function doorsAndStairs(memory: Memory, k: Known): string[] {
  const kinds = { lockedDoor: 'locked', stairsDown: 'down', stairsUp: 'up' } as const;
  return memory.places(k).flatMap(({ kind, pos }) => {
    const label = kind === 'lockedDoor' || kind === 'stairsDown' || kind === 'stairsUp';
    return label ? [`${kinds[kind]} ${where(cellOf(pos))}`] : [];
  });
}

/** explore 探完时的说明 */
export function exploredNote(memory: Memory, k: Known): string {
  return [...doorsAndStairs(memory, k), 'try "search walls" for hidden doors'].join('; ');
}

/** search walls 搜完没找到时的说明 */
export function nothingFoundNote(memory: Memory, k: Known): string {
  return ['searched every wall you can reach, nothing found', ...doorsAndStairs(memory, k)].join(
    '; ',
  );
}

/** 走最短的路会挨着哪些醒着的敌人走过去。没有路时是空的 */
export function passing(
  k: Known,
  path: readonly number[],
  target: number,
  letter: Letter,
): string[] {
  const near = k.enemies.filter(
    (one) =>
      one.cell !== target &&
      one.seenNow &&
      !idleState(one.state) &&
      path.some((cell) => adjacent(cell, one.cell)),
  );
  return near.length === 0
    ? []
    : [`warning: passes next to ${near.map((one) => letter(one.ref) ?? '?').join(', ')}`];
}

/** new、continue 被拒绝时的话。name 是命令里写的职业名 */
export const openRefusals = {
  needsPlayer: 'needs player',
  question: 'there is a question to answer first: use choose or target',
  unreadable: (name: string): string => `the ${name} save cannot be read`,
  locked: (name: string): string => `${name} is locked`,
  noSave: (name: string): string => `no saved ${name} game`,
  hasSave: (name: string, depth: number, level: number): string =>
    `${name} has a saved game (depth ${depth}, level ${level}); ` +
    `use "continue ${name}", or "new ${name} replace" to overwrite it`,
  damaged: (name: string): string =>
    `the ${name} save cannot be read; "new ${name} replace" sets it aside and starts`,
};

/** 暂停着、又不在地牢里时：那里没有暂停按钮，要告诉调用者怎样解除 */
export const PAUSED_OUTSIDE =
  'the player paused AI actions and this page has no resume button: ask the player to turn the AI switch in Settings off and on again';
