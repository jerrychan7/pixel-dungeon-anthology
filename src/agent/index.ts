// src/agent/ 的入口：浏览器页面和命令行都从这里取。全新编写。
// createAgent 负责开始前的检查（暂停、busy、stale、参数校验）、收集日志和提问、
// 把执行结果和局面拼成 ActResult，以及接住 notify、ask、withdraw、frame 里的错误。

import { t } from '@logic/actors/i18n';
import { t as t0 } from '@logic/i18n';
import { Dungeon } from '@logic/Dungeon';
import { GameQueries } from '@logic/GameQueries';
import { GLog, type LogMessage } from '@logic/GLog';
import { isLeaving } from '@logic/leaving';
import type { CharRef, GameEvent, Tone } from '@logic/GameEvent';
import type { Question } from '@logic/questions';
import { execute, type Events, type ExecuteContext, type Outcome } from './execute';
import { look, snapshot } from './look';
import { Memory } from './memory';
import { menuView } from './menu';
import { explain, openRefusals, PAUSED_OUTSIDE } from './messages';
import { isOpening, open, type Opening } from './opening';
import { parseActArgs, parseCommand, parseLookArgs, type Command } from './parse';
import { closeNotices } from './run-steps';
import { readable } from './situation';
import type {
  ActOptions,
  ActResult,
  Agent,
  LookResult,
  MenuView,
  Port,
  Rejection,
  Snapshot,
  Status,
} from './types';

export { formatAct, formatLook } from './format';
export { formatRun } from './run-text';

export interface AgentOptions {
  /** rev 的起始值，不写时随机；测试用固定值 */
  readonly rev?: number;
  /** notify、ask、withdraw、frame 里抛错时调用一次（这时工具关掉）；act 里抛错时每次都调用 */
  readonly onError?: (error: unknown) => void;
}

const NOTHING: Omit<Snapshot, 'status'> = {
  enemies: [],
  items: [],
  places: [],
  gas: [],
  exits: [],
  moreExits: 0,
  question: null,
};

const describe = (error: unknown): string =>
  error instanceof Error ? error.message : String(error);

const DISABLED = 'agent is disabled after an error';

type View = Omit<ActResult, 'stop' | 'steps' | 'turns' | 'hpChange' | 'log'>;

const REFUSALS: Readonly<Record<Rejection, string>> = {
  stale: 'rev changed; use the rev below',
  paused: 'the player paused the game',
  busy: 'another call is running or the floor is changing',
  invalid: 'not valid now',
};

/** exits 有没有变只看有哪些，步数和方向随英雄走动一直在变 */
const exitsKey = (exits: Snapshot['exits']): string =>
  JSON.stringify(exits.map(({ pos, door }) => [...pos, door]));

/** 飘字已经写明的句子：英雄打中、打空，敌人打空。敌人打中英雄的那句留着，它说明是谁打的 */
function routineLines(names: readonly string[]): ReadonlySet<string> {
  const hero = Dungeon.hero.name;
  const verb = t('Char.dodged');
  return new Set(
    names.flatMap((name) => [
      t('Char.hit', { attacker: hero, defender: name }),
      t('Char.youMissed', { enemy: name, verb }),
      t('Char.smbMissed', { enemy: hero, verb, attacker: name }),
    ]),
  );
}

/** 一个角色头顶飘过的字 */
interface Floating {
  readonly name: string;
  readonly hero: boolean;
  readonly texts: string[];
}

/**
 * 掉血和回血的数字、躲开时的词。别的飘字（搜索、等待、金币数、状态名）日志或状态行里有，返回 null。
 */
function floatText(tone: Tone, text: string): string | null {
  const number = /^\+?(\d+)(?:HP)?$/.exec(text)?.[1];
  if (number === undefined) {
    return tone === 'neutral' ? text : null;
  }
  if (tone === 'positive') {
    return `+${number}`;
  }
  if (tone === 'warning' || tone === 'negative') {
    return number === '0' ? '0 (armor)' : `-${number}`;
  }
  return null;
}

/** 页面脚本直接调用时第二个参数可能是任何东西 */
const validOptions = (options: unknown): boolean =>
  typeof options === 'object' &&
  options !== null &&
  (!('signal' in options) || options.signal === undefined || options.signal instanceof AbortSignal);

const UNCHANGED = { items: false, places: false, exits: false };
const EMPTY = { stop: null, steps: 0, turns: 0, hpChange: 0, log: [] };
const NO_ACTION = { warnings: [], steps: 0, turns: 0, hpChange: 0 };
const OPENED = { outcome: 'done', steps: 0 };

/** 开局以后接着执行的命令，下标和每条的结果要把开局那一条算进去 */
function afterOpening(rest: Outcome): Outcome {
  const { stop, invalid, message } = rest;
  if (invalid !== undefined) {
    return {
      ...rest,
      invalid: undefined,
      stop: { reason: 'invalid', command: 1 },
      message: message ?? invalid,
      results: [OPENED, { outcome: 'invalid', steps: 0 }],
    };
  }
  return {
    ...rest,
    stop: stop === null ? null : { ...stop, command: stop.command + 1 },
    results: [OPENED, ...rest.results],
  };
}

class Session implements Agent {
  private readonly port: Port;
  private readonly options: AgentOptions;
  private readonly memory: Memory;
  /** 还没回答的问题，按提出的先后 */
  private questions: Question[] = [];
  private readonly log: string[] = [];
  /** 这次调用里看见的飘字，按角色 */
  private readonly floating = new Map<CharRef, Floating>();
  private readonly events: Events = {
    ended: false,
    left: false,
    slain: new Set(),
    attacks: 0,
    taken: 0,
    tick: null,
    reported: new Set(),
  };
  private readonly context: ExecuteContext;
  /** 记忆忘过几次东西，见 Memory.generation */
  private generation = 0;
  private busy = false;
  private broken = false;
  /** 记住的东西属于第几次进地牢，见 Port.game */
  private game = 0;
  /** 上次见到的局面，和它不一样说明真人操作过 */
  private seen: string | null = null;
  private lastItems = '[]';
  private lastPlaces = '[]';
  private lastExits = '[]';
  private readonly listener = {
    onSignal: (message: LogMessage): void => {
      if (this.busy) {
        this.log.push(message.text);
      }
    },
  };

  constructor(port: Port, options: AgentOptions) {
    this.port = port;
    this.options = options;
    this.memory = new Memory(options.rev ?? Math.floor(Math.random() * 1_000_000));
    this.context = {
      port,
      memory: this.memory,
      question: () => this.question(),
      answered: (id) => {
        this.answered(id);
      },
      log: this.log,
      events: this.events,
      loot: new Set(),
      stuck: new Map(),
      tries: new Map(),
    };
    GLog.update.add(this.listener);
    // 已经在地牢里时，身上的东西现在就编号
    if (readable()) {
      this.guard(() => {
        this.observe();
      });
    }
  }

  private menu(page: MenuView['page']): MenuView {
    return menuView(page, this.memory.rev, this.port.savesReady?.() ?? true);
  }

  private screen(): 'dungeon' | MenuView['page'] {
    return this.port.screen?.() ?? 'dungeon';
  }

  /** 换了一局时忘掉上一局的记忆、问题和物品编号。每个入口先调用它 */
  private sync(): void {
    const game = this.port.game?.() ?? 0;
    if (game === this.game) {
      return;
    }
    this.game = game;
    this.memory.clear();
    this.memory.rev += 1;
    this.generation = this.memory.generation;
    this.context.loot.clear();
    this.context.stuck.clear();
    this.context.tries.clear();
    this.questions = [];
    Object.assign(this.events, { ended: false, left: false, tick: null });
    this.events.reported.clear();
    this.lastItems = '[]';
    this.lastPlaces = '[]';
    this.lastExits = '[]';
    this.seen = null;
    this.broken = false;
  }

  private question(): Question | null {
    return this.questions.at(-1) ?? null;
  }

  private answered(id: Question['id']): void {
    this.questions = this.questions.filter((one) => one.id !== id);
  }

  /**
   * 现在读不了局面时说明原因：no game 是没有英雄、通关或退回了标题页；busy 是正在换层。
   * 退回标题页时界面只拆掉地牢画面，不发 leave，靠这一点和换层分开。
   */
  private unavailable(): 'no game' | 'busy' | null {
    if (Dungeon.heroOrNull === null || this.events.ended) {
      return 'no game';
    }
    if (isLeaving()) {
      return this.events.left ? 'busy' : 'no game';
    }
    return null;
  }

  /** 记下现在看见的东西，给新拿到的物品编号；换了一局时忘掉上一局要捡的东西 */
  private observe(): void {
    this.memory.observe(GameQueries.known());
    this.memory.numberItems(GameQueries.carriedItems());
    if (this.generation !== this.memory.generation) {
      this.generation = this.memory.generation;
      this.context.loot.clear();
      this.context.stuck.clear();
      this.context.tries.clear();
    }
  }

  /** 接住错误：关掉工具、记下错误，不让它传进游戏 */
  private guard(call: () => void): void {
    try {
      call();
    } catch (error) {
      if (!this.broken) {
        this.broken = true;
        this.options.onError?.(error);
      }
    }
  }

  /** 读不到局面（换层途中）时是上次见到的 */
  private signature(): string | null {
    if (!readable()) {
      return this.seen;
    }
    const { depth, turns, hero } = GameQueries.known();
    return JSON.stringify([depth, turns, hero.cell, hero.hp, hero.gold, this.question()?.id]);
  }

  /** 持续掉血的状态后面写最近一回合掉了多少 */
  private ticking(status: Status): Status {
    const { tick } = this.events;
    if (tick === null) {
      return status;
    }
    const damaging = new Set(
      GameQueries.known()
        .hero.buffs.filter((buff) => buff.damaging)
        .map((buff) => buff.name),
    );
    const buffs = status.buffs.map((name) =>
      damaging.has(name) ? `${name} (-${tick} last turn)` : name,
    );
    return { ...status, buffs };
  }

  /** 现在的局面，并记下这次返回过的物品和地点 */
  private view(): View {
    const screen = this.screen();
    if (screen !== 'dungeon') {
      const menu = this.menu(screen);
      return { ...NOTHING, status: null, changed: UNCHANGED, menu };
    }
    if (!readable()) {
      return { ...NOTHING, status: null, changed: UNCHANGED };
    }
    const now = snapshot(this.memory, this.question());
    const items = JSON.stringify(now.items);
    const places = JSON.stringify(now.places);
    const exits = exitsKey(now.exits);
    const changed = {
      items: items !== this.lastItems,
      places: places !== this.lastPlaces,
      exits: exits !== this.lastExits,
    };
    this.lastItems = items;
    this.lastPlaces = places;
    this.lastExits = exits;
    return { ...now, status: this.ticking(now.status), changed };
  }

  private reject(rejected: Rejection, message?: string): ActResult {
    return {
      ...this.view(),
      ...EMPTY,
      rejected,
      message: message ?? REFUSALS[rejected],
    };
  }

  /** 一条命令都没开始就停下 */
  private stopped(reason: 'hidden' | 'aborted'): ActResult {
    const message = explain(reason, null);
    return {
      ...this.view(),
      ...EMPTY,
      stop: { reason, command: 0 },
      ...(message === undefined ? {} : { message }),
    };
  }

  private async run(
    commands: readonly Command[],
    texts: readonly string[],
    signal?: AbortSignal,
  ): Promise<ActResult> {
    this.log.length = 0;
    this.events.slain.clear();
    Object.assign(this.events, { attacks: 0, taken: 0 });
    this.floating.clear();
    const names = new Set(
      this.screen() === 'dungeon' && readable()
        ? GameQueries.known().enemies.map((enemy) => enemy.name)
        : [],
    );
    const outcome = await this.perform(commands, signal);
    if (outcome.invalid !== undefined) {
      // 开始前关掉的提示窗口改变了局面，返回的 rev 要还能用
      this.seen = this.signature();
      return { ...this.reject('invalid', outcome.invalid), log: [...this.log] };
    }
    this.memory.rev += 1;
    const inside = this.screen() === 'dungeon' && readable();
    if (inside) {
      this.observe();
    }
    this.seen = this.signature();
    const map =
      // 换层和进了新的一局都附地图
      (outcome.stop?.reason === 'level' || isOpening(commands[0])) && inside
        ? look(this.memory, this.question(), { view: 'map', map: { range: 1 } })
        : null;
    return {
      ...this.after(outcome.stop?.reason === 'dead'),
      ...this.outcomeFields(outcome, names),
      ...(commands.length === 1
        ? {}
        : {
            commands: outcome.results.map((one, index) => ({
              command: texts[index] ?? '',
              ...one,
            })),
          }),
      ...(map?.view === 'map' ? { map: map.map } : {}),
    };
  }

  /** 执行完以后的局面。死后游戏在画面上揭开整层和物品真名，那些只在 look 里给 */
  private after(died: boolean): View {
    const shown = this.view();
    return died ? { ...shown, ...NOTHING, changed: UNCHANGED } : shown;
  }

  /** 返回里来自这次执行的部分 */
  private outcomeFields(
    outcome: Outcome,
    names: ReadonlySet<string>,
  ): Pick<
    ActResult,
    'stop' | 'message' | 'steps' | 'turns' | 'hpChange' | 'floating' | 'log' | 'warnings'
  > {
    return {
      stop: outcome.stop,
      ...(outcome.message === undefined ? {} : { message: outcome.message }),
      steps: outcome.steps,
      turns: outcome.turns,
      hpChange: outcome.hpChange,
      ...(this.floating.size === 0 ? {} : { floating: this.floated() }),
      log: this.trimmed(names, outcome.stop?.reason === 'level'),
      ...(outcome.warnings.length === 0 ? {} : { warnings: outcome.warnings }),
    };
  }

  private async perform(commands: readonly Command[], signal?: AbortSignal): Promise<Outcome> {
    const [first, ...rest] = commands;
    if (!isOpening(first)) {
      closeNotices(this.context);
      return execute(this.context, commands, signal);
    }
    const failed = await this.enter(first, signal);
    if (failed !== null) {
      return failed;
    }
    return rest.length === 0
      ? { ...NO_ACTION, stop: null, results: [OPENED] }
      : afterOpening(await execute(this.context, rest, signal));
  }

  /** 开新局或读档。进了能操作的新局返回 null */
  private async enter(command: Opening, signal?: AbortSignal): Promise<Outcome | null> {
    const refused = (message: string): Outcome => ({
      ...NO_ACTION,
      stop: null,
      invalid: message,
      results: [],
    });
    if (this.screen() === 'dungeon') {
      closeNotices(this.context);
      // 离开地牢会丢掉问题；复活提问时离开就是放弃复活
      if (this.question() !== null) {
        return refused(openRefusals.question);
      }
      if (this.port.frozen()) {
        return refused('the game is busy, try again');
      }
    }
    const opened = await open(
      this.context,
      command,
      () => {
        this.sync();
      },
      signal,
    );
    if (opened.kind === 'ready') {
      return null;
    }
    if (opened.kind === 'invalid') {
      return refused(opened.message);
    }
    return {
      ...NO_ACTION,
      stop: { reason: opened.reason, command: 0 },
      results: [{ outcome: opened.reason, steps: 0 }],
    };
  }

  /**
   * 去掉飘字已经表达过的句子；换层时去掉欢迎词，层数状态行里有。names 是这次调用里见过的敌人。
   */
  private trimmed(names: ReadonlySet<string>, level: boolean): string[] {
    if (!readable()) {
      return [...this.log];
    }
    const { depth } = GameQueries.known();
    const drop = new Set(
      level ? [t0('LevelChange.welcome', { depth }), t0('LevelChange.welcomeBack', { depth })] : [],
    );
    const enemies = GameQueries.known().enemies.map((enemy) => enemy.name);
    for (const line of routineLines([...names, ...enemies])) {
      drop.add(line);
    }
    return this.log.filter((line) => !drop.has(line));
  }

  look(args?: unknown): LookResult {
    const parsed = parseLookArgs(args);
    if (!parsed.ok) {
      return { view: 'error', message: parsed.message };
    }
    this.sync();
    const screen = this.screen();
    if (!this.broken && screen !== 'dungeon') {
      try {
        return { view: 'menu', ...this.menu(screen) };
      } catch (error) {
        return { view: 'error', message: `internal error: ${describe(error)}` };
      }
    }
    const unavailable = this.broken ? DISABLED : this.unavailable();
    if (unavailable !== null) {
      return { view: 'error', message: unavailable };
    }
    try {
      const result = look(this.memory, this.question(), parsed.value);
      if (result.view === 'status') {
        this.lastItems = JSON.stringify(result.items);
        this.lastPlaces = JSON.stringify(result.places);
        this.lastExits = exitsKey(result.exits);
        return { ...result, status: this.ticking(result.status) };
      }
      return result;
    } catch (error) {
      return { view: 'error', message: `internal error: ${describe(error)}` };
    }
  }

  /** 现在的页面或这一局能不能接 act；能时返回 null */
  private blocked(): ActResult | null {
    const screen = this.screen();
    if (screen === 'other') {
      return this.reject('invalid', openRefusals.needsPlayer);
    }
    const unavailable = screen === 'dungeon' ? this.unavailable() : null;
    if (unavailable === 'no game') {
      return this.reject('invalid', unavailable);
    }
    return this.busy || screen === 'loading' || unavailable === 'busy' ? this.reject('busy') : null;
  }

  /** 开始前的检查：通过时返回解析好的命令，否则返回要直接交回的结果 */
  private check(args: unknown, signal?: AbortSignal): ActResult | readonly Command[] {
    const parsed = parseActArgs(args);
    if (!parsed.ok) {
      return this.reject('invalid', parsed.message);
    }
    if (this.broken) {
      return this.reject('invalid', DISABLED);
    }
    const blocked = this.blocked();
    if (blocked !== null) {
      return blocked;
    }
    // 只认暂停；上一次调用以后真人做过什么，由 rev 发现
    if (this.port.interrupted() === 'paused') {
      return this.reject('paused', this.screen() === 'dungeon' ? undefined : PAUSED_OUTSIDE);
    }
    if (this.port.hidden()) {
      return this.stopped('hidden');
    }
    if (parsed.value.rev !== this.memory.rev) {
      return this.reject('stale');
    }
    const commands = this.parse(parsed.value.do);
    if ('status' in commands) {
      return commands;
    }
    if (this.screen() !== 'dungeon' && !isOpening(commands[0])) {
      return this.reject('invalid', 'not in a game: use new or continue');
    }
    return signal?.aborted === true ? this.stopped('aborted') : commands;
  }

  private parse(texts: readonly string[]): ActResult | readonly Command[] {
    const commands: Command[] = [];
    for (const text of texts) {
      const command = parseCommand(text);
      if (!command.ok) {
        return this.reject('invalid', `"${text}": ${command.message}`);
      }
      if (commands.length > 0 && isOpening(command.value)) {
        return this.reject('invalid', `"${text}": new and continue must be the first command`);
      }
      commands.push(command.value);
    }
    return commands;
  }

  /** 校验过的命令原文 */
  private texts(args: unknown): readonly string[] {
    const parsed = parseActArgs(args);
    return parsed.ok ? parsed.value.do : [];
  }

  async act(args: unknown, options: ActOptions = {}): Promise<ActResult> {
    try {
      this.sync();
      if (!validOptions(options)) {
        return this.reject('invalid', 'options must be { signal?: AbortSignal }');
      }
      const { signal } = options;
      const checked = this.check(args, signal);
      if ('status' in checked) {
        return checked;
      }
      this.busy = true;
      try {
        return await this.run(checked, this.texts(args), signal);
      } catch (error) {
        return this.failed(error);
      } finally {
        this.busy = false;
      }
    } catch (error) {
      return this.failed(error);
    }
  }

  /** 执行途中抛错：让英雄停下，告诉页面，仍然返回现在的局面。工具不关。 */
  private failed(error: unknown): ActResult {
    let view: View = { ...NOTHING, status: null, changed: UNCHANGED };
    // 收尾的每一步都可能再抛同样的错
    const attempt = (call: () => void): void => {
      try {
        call();
      } catch {
        // 已经在报第一个错了
      }
    };
    attempt(() => {
      if (readable() && !GameQueries.known().hero.ready) {
        this.port.input.cancel();
      }
    });
    attempt(() => this.options.onError?.(error));
    attempt(() => {
      // 出错以前可能已经改变了局面
      this.memory.rev += 1;
      this.seen = this.signature();
      view = this.view();
    });
    return {
      ...view,
      ...EMPTY,
      log: [...this.log],
      rejected: 'invalid',
      message: `internal error: ${describe(error)}`,
    };
  }

  private receive(event: GameEvent): void {
    if (event.kind === 'leave') {
      // 离开一层时问题表整个清空，不通知界面
      this.questions = [];
      this.events.left = true;
      this.events.ended = event.to === 'surface' || event.to === 'amulet';
    } else if (event.kind === 'charRemoved' && event.how !== 'vanish') {
      this.events.slain.add(event.char);
    } else if (
      event.kind === 'act' &&
      (event.pose === 'attack' || event.pose === 'zap') &&
      event.char === GameQueries.heroChar()
    ) {
      this.events.attacks += 1;
    } else if (event.kind === 'bleed') {
      const hero = GameQueries.heroChar();
      this.events.taken += Number(event.char === hero && event.from !== hero && event.damage > 0);
    } else if (event.kind === 'text') {
      this.float(event);
    }
  }

  /** 只记发出这一刻画面上看得见的角色的飘字 */
  private float({ char, text, tone }: Extract<GameEvent, { kind: 'text' }>): void {
    const shown = floatText(tone, text);
    if (!this.busy || shown === null || !readable()) {
      return;
    }
    const seen = GameQueries.charSeen(char);
    if (seen === null) {
      return;
    }
    const entry = this.floating.get(char) ?? { ...seen, texts: [] };
    entry.texts.push(shown);
    this.floating.set(char, entry);
  }

  /** 飘字按角色列出来，相连的相同几个并成一个 ×N */
  private floated(): NonNullable<ActResult['floating']> {
    return [...this.floating].map(([ref, { name, hero, texts }]) => {
      const merged: { text: string; count: number }[] = [];
      for (const text of texts) {
        const last = merged.at(-1);
        if (last?.text === text) {
          last.count += 1;
        } else {
          merged.push({ text, count: 1 });
        }
      }
      return {
        who: hero ? 'you' : (this.memory.letterOf(ref) ?? name),
        texts: merged.map(({ text, count }) => (count > 1 ? `${text} ×${count}` : text)),
      };
    });
  }

  notify(event: GameEvent): void {
    this.guard(() => {
      this.sync();
      this.receive(event);
    });
  }

  ask(question: Question): void {
    this.guard(() => {
      this.sync();
      this.questions = [...this.questions.filter((one) => one.id !== question.id), question];
    });
  }

  withdraw(id: Question['id']): void {
    this.guard(() => {
      this.sync();
      this.answered(id);
    });
  }

  frame(): void {
    this.guard(() => {
      this.sync();
    });
    if (this.broken) {
      return;
    }
    this.guard(() => {
      if (!readable() || this.port.frozen()) {
        return;
      }
      this.events.ended = false;
      this.observe();
      if (!this.busy) {
        // 执行途中不清：执行那边要靠它知道换过层
        this.events.left = false;
        const now = this.signature();
        if (this.seen !== null && now !== this.seen) {
          this.memory.rev += 1;
        }
        this.seen = now;
      }
    });
  }

  dispose(): void {
    GLog.update.remove(this.listener);
  }
}

export function createAgent(port: Port, options: AgentOptions = {}): Agent {
  return new Session(port, options);
}
