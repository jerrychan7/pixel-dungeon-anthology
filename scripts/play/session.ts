// 命令行的一局：解析参数，按复现文件开局并重放记下的命令，再执行新的。经 vite 的 ssrLoadModule 载入。全新编写。
// 用法见 docs/operations/play-cli.md。

import { createHash } from 'node:crypto';
import { existsSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { createAgent, formatAct, formatLook } from '@agent/index';
import { startFakeGame, type FakeGame } from '@agent/testing/fake-game';
import type { ActResult, Agent, LookResult } from '@agent/types';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { DEBUG_USAGE, parseDebug, runDebug, type DebugCommand } from '@logic/debug';
import { Dungeon } from '@logic/Dungeon';
import { setLanguage } from '@shared/i18n';
import { isLanguageCode, type LanguageCode } from '@shared/languages';

/** 正常做完，包括遇敌、探完这类停下 */
export const EXIT_OK = 0;
/** 程序自己出错 */
export const EXIT_CRASH = 1;
/** 命令写错，或者这条命令现在不能执行；复现文件没有改 */
export const EXIT_USAGE = 2;
/** 重放的结果和记录的对不上；复现文件没有改 */
export const EXIT_MISMATCH = 3;

export const USAGE = `用法：
  pnpm run play new --file 文件 [--seed N] [--class WARRIOR|MAGE|ROGUE|HUNTRESS] [--lang 语言]
  pnpm run play act 文件 "命令" ["命令" …]
  pnpm run play look 文件 [status|map|nearest 种类|at X Y|bag|item 编号] [--range N|all] [--steps N] [--only 种类]
  pnpm run play debug 文件 ${DEBUG_USAGE}
  act、look、debug、new 都可以加 --json（输出结构化数据）和 --lang（这一次用的语言）。
`;

/** 复现文件里的一条：执行过的命令，和执行完的局面摘要 */
export type Entry =
  | { readonly act: readonly string[]; readonly state: string }
  | { readonly debug: readonly string[]; readonly state: string };

/** 存进文件的内容，这个文件就是复现步骤 */
export interface Replay {
  readonly seed: number;
  readonly heroClass: HeroClass;
  readonly lang: LanguageCode;
  readonly entries: readonly Entry[];
}

export interface Output {
  readonly code: number;
  readonly out: string;
  readonly err: string;
}

class Failure extends Error {
  constructor(
    readonly code: number,
    message: string,
  ) {
    super(message);
  }
}

// agent 把自己抛的错写成这个开头的说明返回，它是程序出错，不是命令写错。
function refusedCode(message: string | undefined): number {
  return message?.startsWith('internal error:') === true ? EXIT_CRASH : EXIT_USAGE;
}

function usage(message: string): Failure {
  return new Failure(EXIT_USAGE, `${message}\n${USAGE}`);
}

// ---- 语言 ----

const messageFiles = import.meta.glob<unknown>('/src/**/i18n/*.ts', { import: 'default' });

async function useLanguage(code: LanguageCode): Promise<void> {
  if (code === 'en') {
    setLanguage('en');
    return;
  }
  const suffix = `/i18n/${code}.ts`;
  const entries = await Promise.all(
    Object.entries(messageFiles)
      .filter(([file]) => file.endsWith(suffix) && !file.startsWith('/src/wiki/'))
      .map(async ([file, load]): Promise<[string, unknown]> => {
        return [file.slice('/src/'.length, -suffix.length), await load()];
      }),
  );
  setLanguage(code, Object.fromEntries(entries));
}

// ---- 一局 ----

interface Session {
  readonly game: FakeGame;
  readonly agent: Agent;
  /** 游戏通知 agent 时它自己接住的错误 */
  readonly errors: unknown[];
}

/** 决定局面的数据摘要。两次重放摘要一样，看作局面一样。和语言无关。 */
function stateDigest(game: FakeGame): string {
  const hero = Dungeon.heroOrNull;
  const level = Dungeon.levelOrNull;
  if (game.ended || hero === null || level === null) {
    return 'ended';
  }
  const data = [
    Dungeon.depth,
    Dungeon.gold,
    hero.pos,
    hero.HP,
    hero.HT,
    hero.lvl,
    hero.exp,
    hero.belongings.backpack.items.map((item) => [item.constructor.name, item.quantity()]),
    [...level.mobs].map((mob) => [mob.constructor.name, mob.pos, mob.HP]),
    level.map,
    [...level.heaps.values()].map((heap) => heap.pos),
  ];
  return createHash('sha1').update(JSON.stringify(data)).digest('hex').slice(0, 12);
}

// 每条命令执行完都看一次局面：敌人的字母是看的时候配的，重放时看的次序要和原来一样。
function observe({ agent, errors }: Session): LookResult {
  agent.frame();
  if (errors.length > 0) {
    throw errors[0];
  }
  return agent.look({ view: 'status' });
}

async function open(replay: Replay, lang: LanguageCode): Promise<Session> {
  const game = startFakeGame({ seed: replay.seed, heroClass: replay.heroClass });
  await useLanguage(lang);
  const errors: unknown[] = [];
  // 回调里不抛错：它是在游戏通知 agent 的途中调用的。记下来，observe 里再抛。
  const agent = createAgent(game.port, {
    rev: 1,
    onError: (error) => {
      errors.push(error);
    },
  });
  game.connect(agent);
  const session = { game, agent, errors };
  observe(session);
  return session;
}

function revOf({ agent }: Session): number {
  const result = agent.look({ view: 'status' });
  return result.view === 'status' ? result.status.rev : 1;
}

function act(session: Session, commands: readonly string[]): Promise<ActResult> {
  return session.agent.act({ rev: revOf(session), do: commands });
}

/** 换层要推进几帧才轮到英雄 */
const MAX_FRAMES = 1000;

async function settle({ game }: Session): Promise<void> {
  for (let frame = 0; frame < MAX_FRAMES; frame += 1) {
    await game.port.step();
    if (!game.port.frozen() && Dungeon.hero.ready) {
      return;
    }
  }
  throw new Error(`换层以后推进了 ${MAX_FRAMES} 帧，英雄还没有轮到操作。`);
}

/** 执行布置场面的命令，返回说明；不能执行时抛 Failure。 */
async function debug(session: Session, command: DebugCommand): Promise<string> {
  for (;;) {
    const outcome = runDebug(command);
    if (!outcome.ok) {
      throw new Failure(EXIT_USAGE, `${outcome.reason}\n这条命令没有记进文件。\n`);
    }
    if (outcome.done) {
      return outcome.message;
    }
    await settle(session);
  }
}

function parsedDebug(words: readonly string[]): DebugCommand {
  const parsed = parseDebug(words);
  if (!parsed.ok) {
    throw usage(parsed.reason);
  }
  return parsed.command;
}

async function replayEntry(session: Session, entry: Entry): Promise<void> {
  if ('debug' in entry) {
    await debug(session, parsedDebug(entry.debug));
    return;
  }
  const result = await act(session, entry.act);
  if (result.rejected !== undefined) {
    throw new Error(`命令被拒绝：${result.message ?? result.rejected}`);
  }
}

/** 重放全部记录。任何一条执行不了或结果对不上都报第几条，不返回错误的局面。 */
async function load(replay: Replay, lang: LanguageCode): Promise<Session> {
  const session = await open(replay, lang);
  for (const [index, entry] of replay.entries.entries()) {
    const words = 'act' in entry ? ['act', ...entry.act] : ['debug', ...entry.debug];
    const where = `重放到第 ${index + 1} 条（${words.join(' ')}）`;
    try {
      await replayEntry(session, entry);
    } catch (error) {
      const reason = error instanceof Error ? error.message : String(error);
      throw new Failure(EXIT_MISMATCH, `${where}时执行不了：${reason}\n`);
    }
    observe(session);
    const state = stateDigest(session.game);
    if (state !== entry.state) {
      throw new Failure(
        EXIT_MISMATCH,
        `${where}时结果和记录的对不上（记录 ${entry.state}，实际 ${state}）。规则代码改过，或者文件被改过。\n`,
      );
    }
  }
  return session;
}

// ---- 复现文件 ----

function isWords(value: unknown): value is readonly string[] {
  return Array.isArray(value) && value.every((word) => typeof word === 'string');
}

function isEntry(value: unknown): value is Entry {
  if (typeof value !== 'object' || value === null || !('state' in value)) {
    return false;
  }
  return (
    typeof value.state === 'string' &&
    (('act' in value && isWords(value.act)) || ('debug' in value && isWords(value.debug)))
  );
}

function isHeroClass(value: unknown): value is HeroClass {
  return HeroClass.values.some((heroClass) => heroClass === value);
}

function isReplay(value: unknown): value is Replay {
  return (
    typeof value === 'object' &&
    value !== null &&
    'seed' in value &&
    Number.isSafeInteger(value.seed) &&
    'heroClass' in value &&
    isHeroClass(value.heroClass) &&
    'lang' in value &&
    typeof value.lang === 'string' &&
    isLanguageCode(value.lang) &&
    'entries' in value &&
    Array.isArray(value.entries) &&
    value.entries.every(isEntry)
  );
}

function readReplay(path: string): Replay {
  if (!existsSync(path)) {
    throw usage(`没有这个文件：${path}`);
  }
  let value: unknown;
  try {
    value = JSON.parse(readFileSync(path, 'utf8'));
  } catch {
    throw usage(`${path} 不是 JSON`);
  }
  if (!isReplay(value)) {
    throw usage(`${path} 不是复现文件`);
  }
  return value;
}

// 先写临时文件再改名，中途中断不会留下半个文件。
function writeReplay(path: string, replay: Replay): void {
  writeFileSync(`${path}.tmp`, `${JSON.stringify(replay, null, 2)}\n`);
  renameSync(`${path}.tmp`, path);
}

// ---- 参数 ----

interface Args {
  readonly positionals: readonly string[];
  readonly values: Readonly<Partial<Record<OptionName, string>>>;
  readonly json: boolean;
}

type OptionName = 'file' | 'seed' | 'class' | 'lang' | 'range' | 'steps' | 'only';

// 每个子命令能用哪些选项；json 和 lang 都能用。
const OPTIONS: ReadonlyMap<string, readonly OptionName[]> = new Map([
  ['new', ['file', 'seed', 'class']],
  ['act', []],
  ['look', ['range', 'steps', 'only']],
  ['debug', []],
]);

function readArgs(command: string, argv: readonly string[]): Args {
  const allowed = OPTIONS.get(command);
  if (allowed === undefined) {
    throw usage(command === '' ? '缺子命令' : `没有「${command}」这个子命令`);
  }
  const string = { type: 'string' } as const;
  let parsed;
  try {
    parsed = parseArgs({
      args: [...argv],
      allowPositionals: true,
      options: {
        file: string,
        seed: string,
        class: string,
        lang: string,
        range: string,
        steps: string,
        only: string,
        json: { type: 'boolean' },
      },
    });
  } catch (error) {
    throw usage(error instanceof Error ? error.message : String(error));
  }
  const { json = false, ...values } = parsed.values;
  const names: readonly string[] = ['lang', ...allowed];
  const extra = Object.keys(values).find((name) => !names.includes(name));
  if (extra !== undefined) {
    throw usage(`${command} 不能用 --${extra}`);
  }
  return { positionals: parsed.positionals, values, json };
}

function number(word: string | undefined, what: string): number {
  if (word === undefined || !/^\d+$/.test(word) || !Number.isSafeInteger(Number(word))) {
    throw usage(`${what} 要是非负整数`);
  }
  return Number(word);
}

function languageOf(word: string | undefined, otherwise: LanguageCode): LanguageCode {
  if (word === undefined) {
    return otherwise;
  }
  if (!isLanguageCode(word)) {
    throw usage(`没有「${word}」这种语言`);
  }
  return word;
}

// 每个视图要几个位置参数；没列的不要。
const POSITIONALS: ReadonlyMap<string, readonly [min: number, max: number]> = new Map([
  ['at', [2, 2]],
  ['item', [1, 1]],
  ['nearest', [0, 1]],
]);

// look 的位置参数换成 Agent.look 的参数。取值对不对由 Agent 查。
function lookArgs([view = 'status', ...rest]: readonly string[], values: Args['values']): object {
  const { range, steps, only } = values;
  const options = {
    ...(range === undefined ? {} : { range }),
    ...(steps === undefined ? {} : { steps: number(steps, '--steps') }),
    ...(only === undefined ? {} : { only }),
  };
  const [min, max] = POSITIONALS.get(view) ?? [0, 0];
  if (rest.length < min || rest.length > max) {
    throw usage(`look ${view} 的参数个数不对`);
  }
  return { view, ...viewArgs(view, rest), ...options };
}

function viewArgs(view: string, [first, second]: readonly string[]): object {
  switch (view) {
    case 'at':
      return { x: number(first, 'X'), y: number(second, 'Y') };
    case 'item':
      return { item: number(first, '编号') };
    case 'nearest':
      return first === undefined ? {} : { only: first };
    default:
      return {};
  }
}

// ---- 子命令 ----

function written(json: boolean, data: unknown, text: () => string): Output {
  const body = json ? JSON.stringify(data) : text();
  return { code: EXIT_OK, out: `${body}\n`, err: '' };
}

async function newGame(args: Args, cwd: string): Promise<Output> {
  const { file, seed, lang } = args.values;
  const heroClass = args.values.class ?? 'WARRIOR';
  if (file === undefined || args.positionals.length > 0) {
    throw usage('new 要写 --file，不带别的参数');
  }
  if (!isHeroClass(heroClass)) {
    throw usage(`没有「${heroClass}」这个职业`);
  }
  const path = resolve(cwd, file);
  if (existsSync(path)) {
    throw usage(`${path} 已经存在，不覆盖`);
  }
  if (!existsSync(dirname(path))) {
    throw usage(`没有这个目录：${dirname(path)}`);
  }
  const replay: Replay = {
    seed: seed === undefined ? Math.floor(Math.random() * 1_000_000) : number(seed, '--seed'),
    heroClass,
    lang: languageOf(lang, 'en'),
    entries: [],
  };
  const session = await open(replay, replay.lang);
  const result = session.agent.look({ view: 'status' });
  writeReplay(path, replay);
  return written(args.json, result, () => `seed ${replay.seed}\n${formatLook(result)}`);
}

async function lookAt(replay: Replay, rest: readonly string[], args: Args): Promise<Output> {
  const request = lookArgs(rest, args.values);
  const session = await load(replay, languageOf(args.values.lang, replay.lang));
  const result = session.agent.look(request);
  if (result.view === 'error') {
    throw new Failure(refusedCode(result.message), `${result.message}\n`);
  }
  return written(args.json, result, () => formatLook(result));
}

async function actOn(
  path: string,
  replay: Replay,
  commands: readonly string[],
  args: Args,
): Promise<Output> {
  if (commands.length === 0) {
    throw usage('act 要写至少一条命令');
  }
  const session = await load(replay, languageOf(args.values.lang, replay.lang));
  const result = await act(session, commands);
  if (result.rejected !== undefined) {
    const text = args.json ? JSON.stringify(result) : formatAct(result);
    return { code: refusedCode(result.message), out: `${text}\n`, err: '' };
  }
  observe(session);
  const entry: Entry = { act: commands, state: stateDigest(session.game) };
  writeReplay(path, { ...replay, entries: [...replay.entries, entry] });
  return written(args.json, result, () => formatAct(result));
}

async function debugOn(
  path: string,
  replay: Replay,
  words: readonly string[],
  args: Args,
): Promise<Output> {
  const command = parsedDebug(words);
  const session = await load(replay, languageOf(args.values.lang, replay.lang));
  const message = await debug(session, command);
  const result = observe(session);
  const entry: Entry = { debug: words, state: stateDigest(session.game) };
  writeReplay(path, { ...replay, entries: [...replay.entries, entry] });
  return written(args.json, { message, ...result }, () => `${message}\n${formatLook(result)}`);
}

async function dispatch(argv: readonly string[], cwd: string): Promise<Output> {
  const [command = '', ...others] = argv;
  const args = readArgs(command, others);
  if (command === 'new') {
    return newGame(args, cwd);
  }
  const [file, ...rest] = args.positionals;
  if (file === undefined) {
    throw usage(`${command} 要先写复现文件`);
  }
  const path = resolve(cwd, file);
  const replay = readReplay(path);
  if (command === 'look') {
    return lookAt(replay, rest, args);
  }
  return command === 'act' ? actOn(path, replay, rest, args) : debugOn(path, replay, rest, args);
}

/** 执行一次命令行调用。cwd 是相对路径的起点。不抛错，错误写在返回里。 */
export async function run(argv: readonly string[], cwd: string): Promise<Output> {
  try {
    return await dispatch(argv, cwd);
  } catch (error) {
    if (error instanceof Failure) {
      return { code: error.code, out: '', err: error.message };
    }
    const text = error instanceof Error ? (error.stack ?? error.message) : String(error);
    return { code: EXIT_CRASH, out: '', err: `${text}\n` };
  }
}
