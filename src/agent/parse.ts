// 解析和校验 look、act 的参数与命令文字。全新编写。
// 这里只查写法和取值范围；要看当时局面才能判断的（有没有这个敌人、物品有没有这个动作）由 execute.ts 和 attack.ts 查。

import { HeroClass } from '@logic/actors/hero/HeroClass';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { defaultConditions } from './conditions';
import type { ActArgs, ConditionName, LookArgs, Only, Pos } from './types';

/** hp<N 和 lost>N 的 N 可以是百分比（lost 指开始时生命的百分之几）；dist<N 的 N 是距离；其余没有数 */
export interface Condition {
  readonly name: ConditionName;
  readonly value?: number;
  readonly percent?: boolean;
}

type Action =
  | { readonly verb: 'go'; readonly pos: Pos }
  | { readonly verb: 'target'; readonly pos: Pos }
  | { readonly verb: 'explore'; readonly pos?: Pos }
  | { readonly verb: 'rest' | 'search' }
  | { readonly verb: 'searchWalls' }
  | { readonly verb: 'wait'; readonly turns: number }
  | {
      readonly verb: 'attack';
      readonly enemy: string;
      readonly with?: number;
      readonly times?: number;
    }
  | { readonly verb: 'use'; readonly item: number; readonly action?: string; readonly pos?: Pos }
  /** 0 是不选 */
  | { readonly verb: 'choose'; readonly first: number; readonly second?: number }
  | { readonly verb: 'new'; readonly heroClass: HeroClass; readonly replace: boolean }
  | { readonly verb: 'continue'; readonly heroClass: HeroClass };

/**
 * until 为 null 表示没写，用命令的默认条件。写了的话是实际要用的全部条件：默认条件加上写出的
 * （同名的用写出的代替默认的）；until only 和 until none 只用写出的。
 */
export type Command = Action & { readonly until: readonly Condition[] | null };

export type Parsed<T> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly message: string };

export const MAX_COMMANDS = 8;
/** wait、attack 的次数上限，和一条命令最多 100 回合一致 */
const MAX_TIMES = 100;

const CLASSES: readonly HeroClass[] = [
  HeroClass.WARRIOR,
  HeroClass.MAGE,
  HeroClass.ROGUE,
  HeroClass.HUNTRESS,
];
const ONLY: readonly Only[] = ['water', 'flammable', 'door', 'item', 'trap', 'unexplored'];

class Invalid extends Error {}

function fail(message: string): never {
  throw new Invalid(message);
}

function attempt<T>(parse: () => T): Parsed<T> {
  try {
    return { ok: true, value: parse() };
  } catch (error) {
    if (error instanceof Invalid) {
      return { ok: false, message: error.message };
    }
    throw error;
  }
}

function integer(word: string | undefined, what: string, min: number, max: number): number {
  if (word === undefined || !/^\d+$/.test(word)) {
    fail(`${what} must be an integer`);
  }
  const value = Number(word);
  if (value < min || value > max) {
    fail(`${what} must be ${min}..${max}`);
  }
  return value;
}

function position(x: string | undefined, y: string | undefined): Pos {
  return [
    integer(x, 'X', 0, LevelGrid.WIDTH - 1),
    integer(y, 'Y', 0, LevelGrid.HEIGHT - 1),
  ] as const;
}

const id = (word: string | undefined): number =>
  integer(word, 'item number', 1, Number.MAX_SAFE_INTEGER);

function heroClassOf(word: string | undefined): HeroClass {
  const name = word?.toUpperCase();
  return (
    CLASSES.find((heroClass) => heroClass === name) ??
    fail(`class must be one of ${CLASSES.join(' ')}`)
  );
}

function condition(word: string): Condition {
  if (word === 'new' || word === 'hurt' || word === 'status') {
    return { name: word };
  }
  const lost = /^lost>(\d+)(%?)$/.exec(word);
  if (lost !== null) {
    return { name: 'lost', value: Number(lost[1]), percent: lost[2] === '%' };
  }
  const match = /^(hp|dist)<(\d+)(%?)$/.exec(word);
  if (match === null || (match[1] === 'dist' && match[3] === '%')) {
    fail(`unknown condition "${word}"`);
  }
  const name = match[1] === 'hp' ? 'hp' : 'dist';
  const value = Number(match[2]);
  return name === 'hp' ? { name, value, percent: match[3] === '%' } : { name, value };
}

/** 写出的条件加到默认条件上；同名的默认条件让位 */
function added(
  defaults: readonly Condition[],
  written: readonly Condition[],
): readonly Condition[] {
  const named = (name: ConditionName): Condition[] => written.filter((one) => one.name === name);
  const kept = defaults.flatMap((one) => (named(one.name).length > 0 ? named(one.name) : [one]));
  return [...kept, ...written.filter((one) => !defaults.some((other) => other.name === one.name))];
}

function conditions(verb: Command['verb'], words: readonly string[]): readonly Condition[] {
  const only = words[0] === 'only';
  const list = words
    .slice(only ? 1 : 0)
    .join(' ')
    // 条件里小于号两边允许有空格
    .replaceAll(/\s*([<>])\s*/g, '$1')
    .split(/[\s,]+/)
    .filter((word) => word !== '');
  if (list.length === 0) {
    fail('until needs a condition, "only COND" or "none"');
  }
  if (list.includes('none')) {
    if (list.length > 1 || only) {
      fail('"until none" takes no other condition');
    }
    return [];
  }
  const written = list.map(condition);
  return only ? written : added(defaultConditions(verb), written);
}

function none(rest: readonly string[], verb: string): void {
  if (rest.length > 0) {
    fail(`unexpected "${rest.join(' ')}" after ${verb}`);
  }
}

function attack(words: readonly string[]): Action {
  const [enemy, ...rest] = words;
  if (enemy === undefined || !/^[a-z]+$/.test(enemy)) {
    fail('attack needs an enemy letter');
  }
  let item: number | undefined;
  if (rest[0] === 'with') {
    item = id(rest[1]);
    rest.splice(0, 2);
  }
  let times: number | undefined;
  const count = rest[0];
  if (count?.startsWith('x') === true) {
    times = integer(count.slice(1), 'times', 1, MAX_TIMES);
    rest.shift();
  }
  none(rest, 'attack');
  return {
    verb: 'attack',
    enemy,
    ...(item === undefined ? {} : { with: item }),
    ...(times === undefined ? {} : { times }),
  };
}

// 动作名就是物品动作的编号，是英文，有的带空格（SMOKE BOMB、END THE GAME）。
function use(words: readonly string[]): Action {
  const [first, ...rest] = words;
  const item = id(first);
  let pos: Pos | undefined;
  if (rest.length >= 2 && rest.slice(-2).every((word) => /^\d+$/.test(word))) {
    const [x, y] = rest.splice(-2);
    pos = position(x, y);
  }
  if (rest.some((word) => /\d/.test(word))) {
    fail('use ITEM [ACTION] [X Y]');
  }
  return {
    verb: 'use',
    item,
    ...(rest.length === 0 ? {} : { action: rest.join(' ').toUpperCase() }),
    ...(pos === undefined ? {} : { pos }),
  };
}

function walk(verb: 'go' | 'target' | 'explore', rest: readonly string[]): Action {
  if (verb === 'explore' && rest.length === 0) {
    return { verb };
  }
  const pos = position(rest[0], rest[1]);
  none(rest.slice(2), verb);
  return { verb, pos };
}

function search(rest: readonly string[]): Action {
  const walls = rest[0] === 'walls';
  none(rest.slice(walls ? 1 : 0), 'search');
  return { verb: walls ? 'searchWalls' : 'search' };
}

function wait(rest: readonly string[]): Action {
  const turns = rest[0] === undefined ? 1 : integer(rest[0], 'N', 1, MAX_TIMES);
  none(rest.slice(1), 'wait');
  return { verb: 'wait', turns };
}

function choose(rest: readonly string[]): Action {
  const first = integer(rest[0], 'N', 0, Number.MAX_SAFE_INTEGER);
  const second = rest[1] === undefined ? undefined : id(rest[1]);
  none(rest.slice(2), 'choose');
  return { verb: 'choose', first, ...(second === undefined ? {} : { second }) };
}

function open(verb: 'new' | 'continue', rest: readonly string[]): Action {
  const heroClass = heroClassOf(rest[0]);
  const replace = verb === 'new' && rest[1] === 'replace';
  none(rest.slice(replace ? 2 : 1), verb);
  return verb === 'new' ? { verb, heroClass, replace } : { verb, heroClass };
}

const VERBS: ReadonlyMap<string, (rest: readonly string[]) => Action> = new Map([
  ['go', (rest) => walk('go', rest)],
  ['target', (rest) => walk('target', rest)],
  ['explore', (rest) => walk('explore', rest)],
  [
    'rest',
    (rest) => {
      none(rest, 'rest');
      return { verb: 'rest' };
    },
  ],
  ['search', search],
  ['wait', wait],
  ['attack', attack],
  ['use', use],
  ['choose', choose],
  ['new', (rest) => open('new', rest)],
  ['continue', (rest) => open('continue', rest)],
]);

function action(words: readonly string[]): Action {
  const [verb = '', ...rest] = words;
  const parse = VERBS.get(verb) ?? fail(`unknown command "${verb}"`);
  return parse(rest);
}

export function parseCommand(text: string): Parsed<Command> {
  return attempt(() => {
    const words = text.trim().split(/\s+/);
    const at = words.indexOf('until');
    const parsed = action(at === -1 ? words : words.slice(0, at));
    return {
      ...parsed,
      until: at === -1 ? null : conditions(parsed.verb, words.slice(at + 1)),
    };
  });
}

const isObject = (value: unknown): value is Readonly<Record<string, unknown>> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

function record(args: unknown, keys: readonly string[]): Readonly<Record<string, unknown>> {
  if (!isObject(args)) {
    fail('arguments must be an object');
  }
  const extra = Object.keys(args).find((key) => !keys.includes(key));
  if (extra !== undefined) {
    fail(`unknown argument "${extra}"`);
  }
  return args;
}

function number(value: unknown, what: string, min: number, max: number): number {
  if (typeof value !== 'number' || !Number.isInteger(value) || value < min || value > max) {
    fail(`${what} must be an integer ${min}..${max}`);
  }
  return value;
}

export function parseActArgs(args: unknown): Parsed<ActArgs> {
  return attempt(() => {
    const given = record(args, ['rev', 'do']);
    const rev = number(given.rev, 'rev', 0, Number.MAX_SAFE_INTEGER);
    const commands = given.do;
    if (
      !Array.isArray(commands) ||
      commands.length === 0 ||
      commands.length > MAX_COMMANDS ||
      !commands.every((command) => typeof command === 'string')
    ) {
      fail(`do must be 1..${MAX_COMMANDS} command strings`);
    }
    return { rev, do: commands };
  });
}

function only(value: unknown): Only {
  return ONLY.find((one) => one === value) ?? fail(`only must be one of ${ONLY.join(' ')}`);
}

function range(value: unknown): number | 'all' {
  if (value === undefined) {
    return 1;
  }
  if (value === 'all') {
    return value;
  }
  const text = typeof value === 'number' ? String(value) : value;
  if (typeof text !== 'string' || !/^\d+$/.test(text)) {
    fail('range must be a number or "all"');
  }
  return Number(text);
}

const VIEWS: readonly LookArgs['view'][] = [
  'status',
  'map',
  'nearest',
  'at',
  'bag',
  'item',
  'journal',
  'catalogue',
];

export function parseLookArgs(args: unknown): Parsed<LookArgs> {
  return attempt((): LookArgs => {
    const given = record(args ?? {}, ['view', 'range', 'steps', 'only', 'item', 'x', 'y']);
    const view = VIEWS.find((one) => one === (given.view ?? 'status'));
    switch (view) {
      case 'status':
      case 'bag':
      case 'journal':
      case 'catalogue':
        return { view };
      case 'map':
        return {
          view,
          map: {
            range: range(given.range),
            ...(given.steps === undefined
              ? {}
              : { steps: number(given.steps, 'steps', 0, LevelGrid.LENGTH) }),
            ...(given.only === undefined ? {} : { only: only(given.only) }),
          },
        };
      case 'nearest':
        return { view, only: only(given.only) };
      case 'at':
        return {
          view,
          pos: [
            number(given.x, 'x', 0, LevelGrid.WIDTH - 1),
            number(given.y, 'y', 0, LevelGrid.HEIGHT - 1),
          ],
        };
      case 'item':
        return { view, item: number(given.item, 'item', 1, Number.MAX_SAFE_INTEGER) };
      case undefined:
        return fail(`view must be one of ${VIEWS.join(' ')}`);
    }
  });
}
