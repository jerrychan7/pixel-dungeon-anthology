// 把页面接给 AI。页面函数和工具执行方从标题页起就在，Agent 要到第一次调用 look、act、run 才造：
// 造之前地牢画面照常运行，界面拿着的 GameInput 没有套任何东西，每帧什么也不做。造出来以后发现
// 真人操作，管暂停，开新局和读档。开关关掉时全部撤掉。全新编写。

import { MENU_OPEN, TURNED_OFF } from '@agent/tools';
import type { ActOptions, Agent, Port, Screen } from '@agent/types';
import type { GameEvent } from '@logic/GameEvent';
import type { GameInput } from '@logic/GameInput';
import { GameQueries } from '@logic/GameQueries';
import { isLeaving } from '@logic/leaving';
import type { Question } from '@logic/questions';
import type { Launch } from '../pages/pages';
import { agentActing, agentGone } from './background';
import type { OpenRequest, Playing } from './open-game';
import { createPageApi, installPageApi, type Interrupt } from './page-api';
import { type Background, type BrowserPort, createBrowserPort, watchHuman } from './port';
import type * as Runtime from './runtime';
import { disposeSandbox } from './sandbox-handle';
import { setToolHost } from './webmcp';

export interface DungeonAgentGame {
  /** guardedLogic 包过的 GameInput */
  readonly input: GameInput;
  /** 界面实际拿着的那一份。造出 Agent 以后把里面的方法换成记下真人操作的，撤掉时换回来 */
  readonly ui: GameInput;
  readonly frozen: () => boolean;
  /** 收掉这个问题的窗口和提示条，不回答 */
  readonly withdrawWindow: (question: Question['id']) => void;
  /** 收起没在等回答的查看类窗口 */
  readonly closeAnswerless: () => void;
  /** 和玩家点「返回主菜单」走同一条路：先存档，关掉这一层，回标题页 */
  readonly leave: () => void;
  /** AI 第一次调用以后才调用：页面在后台时怎样推进 */
  readonly background?: () => Background;
  /** 是哪一局，用职业名区分；AI 动过游戏的局一直显示暂停按钮 */
  readonly run?: string;
  /** 这是新开的一局 */
  readonly fresh?: boolean;
}

export interface PauseStore {
  paused(): boolean;
  setPaused(paused: boolean): void;
}

/** 地牢画面以外、活得比它长的那一层，由 App.tsx 实现 */
export interface AgentApp {
  /** 现在是哪一页。地牢页上画面还没建好时也说 dungeon */
  page(): Screen;
  /** 存档打开了没有 */
  savesReady(): boolean;
  /** 设置里已选的挑战 */
  challenges(): number;
  /** 换到地牢页开新局或读档。返回时页面已经换好 */
  launch(launch: Launch): void;
}

export interface AgentHost {
  /** 开关开着时挂上页面函数。返回撤销的办法 */
  connect(app: AgentApp): () => void;
  /** 进地牢画面时调用 */
  attach(game: DungeonAgentGame): DungeonAgent;
  /** 开关变了：关掉时全部撤掉，打开时清掉暂停、重新挂上页面函数 */
  allowedChanged(): void;
  /** 别的标签页改了暂停状态 */
  pauseChanged(): void;
}

/** 暂停按钮要的东西 */
export interface PauseControl {
  paused(): boolean;
  set(paused: boolean): void;
  /** 马上调用一次 listener，以后这两项变了再调用。shown 是按钮要不要显示 */
  subscribe(listener: (paused: boolean, shown: boolean) => void): () => void;
}

export interface DungeonAgent {
  readonly pause: PauseControl;
  /** 逻辑的事件和提问，界面处理完以后交过来 */
  notify(event: GameEvent): void;
  ask(question: Question): void;
  withdraw(question: Question['id']): void;
  /** 地牢场景建好以后调用。以后再调没有作用 */
  enter(): void;
  /** 开新局或读档抛错，这一页打不开了 */
  readonly failed: () => void;
  /** 地牢推进了一帧 */
  frame(): void;
  /** 每个画面帧结束时调用 */
  tick(): void;
  dispose(): void;
}

export interface HostOptions {
  readonly create?: (port: Port) => Agent;
  readonly pauseStore?: PauseStore;
  /** 开关现在是不是开着 */
  readonly allowed?: () => boolean;
  /** 玩家开着游戏菜单或设置 */
  readonly menuOpen?: () => boolean;
  /** 载入命令执行那部分代码 */
  readonly load?: () => Promise<typeof Runtime>;
}

let pausedInMemory = false;
const memoryPause: PauseStore = {
  paused: () => pausedInMemory,
  setPaused: (paused) => {
    pausedInMemory = paused;
  },
};

// 页面函数的调用者可以传任何东西进来。
function validOptions(options: unknown): options is ActOptions | undefined {
  if (options === undefined) {
    return true;
  }
  if (typeof options !== 'object' || options === null) {
    return false;
  }
  return (
    !('signal' in options) || options.signal === undefined || options.signal instanceof AbortSignal
  );
}

// 还没进到地牢时等一会儿再看，不按帧等：这时没有场景循环在走。
const LOADING_POLL_MS = 30;

const wait = (): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, LOADING_POLL_MS);
  });

/** 一个地牢画面的现状 */
interface Dungeon {
  readonly game: DungeonAgentGame;
  /** 造出 Agent 以后才有 */
  port: BrowserPort | null;
  entered: boolean;
  failed: boolean;
  /** 通关或走到地面，这一局自己结束了 */
  ended: boolean;
  /** AI 操作期间游戏自己开了没有选项的窗口（章节故事、打开背包） */
  popped: boolean;
}

/** 一个 Agent 用到的状态，撤掉时整个丢掉 */
interface Calls {
  /** 正在执行的 act 个数。同时只有一个真的在执行，多出来的会被它自己拒绝 */
  acting: number;
  /** 这一轮 act 还没动过游戏。第一次动之前收起玩家开着的查看类窗口 */
  untouched: boolean;
  /** act 执行途中玩家自己离开了地牢 */
  quit: boolean;
  /** 开关关掉时中止 */
  readonly off: AbortController;
  /** 正在执行的脚本。一次 act 靠 port 发现打断，一段脚本在两次 act 之间也要能立刻终止 */
  readonly scripts: Set<AbortController>;
}

interface Active {
  readonly calls: Calls;
  readonly agent: Agent;
  /** 页面函数和工具调用的是这一份 */
  readonly wrapped: Agent;
}

/** 活得比地牢画面长的那些状态 */
interface Host {
  readonly create: ((port: Port) => Agent) | undefined;
  readonly load: () => Promise<typeof Runtime>;
  /** 载入好以后才有 */
  runtime: typeof Runtime | null;
  readonly menuOpen: () => boolean;
  readonly pauseStore: PauseStore;
  readonly allowed: () => boolean;
  app: AgentApp | null;
  current: Dungeon | null;
  /** 第一次调用以前是 null */
  active: Active | null;
  /** 进过几次地牢 */
  games: number;
  /** 正在为 new、continue 离开地牢 */
  switching: boolean;
  /** AI 动过游戏的局。回菜单再进同一局仍然算；刷新页面以后忘掉 */
  readonly usedRuns: Set<string>;
  readonly listeners: Set<(paused: boolean, shown: boolean) => void>;
  /** 撤掉页面函数和工具执行方；没挂着时是 null */
  uninstall: (() => void) | null;
}

const runOf = (host: Host): string => host.current?.game.run ?? '';

// 造出 Agent 以前什么也不显示。暂停着时一定显示：暂停状态刷新后还在，没有按钮就解除不了。
const shown = (host: Host): boolean =>
  host.active !== null && (host.pauseStore.paused() || host.usedRuns.has(runOf(host)));

function changed(host: Host): void {
  for (const listener of host.listeners) {
    listener(host.pauseStore.paused(), shown(host));
  }
}

function markUsed(host: Host): void {
  if (!host.usedRuns.has(runOf(host))) {
    host.usedRuns.add(runOf(host));
    changed(host);
  }
}

// 收起查看类窗口。玩家开着菜单或设置时不收，不然走不到里面的开关。
function tidy(host: Host, game: DungeonAgentGame): void {
  if (!host.menuOpen()) {
    game.closeAnswerless();
  }
}

function closePopped(host: Host, dungeon: Dungeon | null): void {
  if (dungeon?.popped === true) {
    dungeon.popped = false;
    tidy(host, dungeon.game);
  }
}

function interrupt(calls: Calls, reason: string): void {
  for (const script of calls.scripts) {
    script.abort(reason);
  }
}

// 给地牢画面造 Port，并开始记真人操作。
function connectDungeon(host: Host, calls: Calls, dungeon: Dungeon): void {
  const { game } = dungeon;
  const port = createBrowserPort({
    input: game.input,
    frozen: game.frozen,
    paused: () => host.pauseStore.paused(),
    ...(game.background === undefined ? {} : { background: game.background() }),
    operating: () => {
      if (calls.acting === 0) {
        return;
      }
      // 只有通过了开始前检查的调用会走到这里。
      markUsed(host);
      if (calls.untouched) {
        calls.untouched = false;
        // AI 做的事要看得见。
        tidy(host, game);
      }
    },
    withdrawWindow: (question) => {
      game.withdrawWindow(question);
      // 铁匠的窗口上面可能还开着挑物品的背包。
      tidy(host, game);
    },
  });
  dungeon.port = port;
  Object.assign(
    game.ui,
    watchHuman(game.input, () => {
      port.humanActed();
      interrupt(calls, 'human');
    }),
  );
}

function releaseDungeon(dungeon: Dungeon): void {
  if (dungeon.port !== null) {
    dungeon.port.dispose();
    dungeon.port = null;
    dungeon.popped = false;
    Object.assign(dungeon.game.ui, dungeon.game.input);
  }
}

// 现在地牢里还活着的那一局。
function playing(): Playing {
  const { depth, hero } = GameQueries.known();
  return { heroClass: hero.heroClass, depth, level: hero.level, challenges: false };
}

function screenOf({ app, current }: Host): Screen {
  if (current?.failed === true) {
    return 'other';
  }
  if (current?.entered === true) {
    return 'dungeon';
  }
  const page = app?.page() ?? 'loading';
  return page === 'dungeon' ? 'loading' : page;
}

function openGame(host: Host, request: OpenRequest): string | null {
  const { app, current, runtime } = host;
  const at = screenOf(host);
  // 能走到这里时已经载入好了。
  if (runtime === null) {
    return null;
  }
  const { openRefusals, planOpen } = runtime;
  if (app === null || (at !== 'title' && at !== 'start' && at !== 'dungeon')) {
    return openRefusals.needsPlayer;
  }
  // 离开地牢会丢掉问题，复活提问时离开就是放弃复活。
  if (current !== null && GameQueries.isAsking()) {
    return openRefusals.question;
  }
  const alive = current !== null && GameQueries.known().hero.alive;
  const plan = planOpen(request, alive ? playing() : null, app.challenges());
  if ('refused' in plan) {
    return plan.refused;
  }
  host.switching = true;
  try {
    current?.game.leave();
    app.launch(plan.launch);
  } finally {
    host.switching = false;
  }
  return null;
}

// Agent 看到的 Port：操作交给现在的地牢画面，不在地牢里时什么也不做。
function hostPort(host: Host, calls: Calls): Port {
  const dungeon = (): Dungeon | null => (calls.off.signal.aborted ? null : host.current);
  const port = (): BrowserPort | null => dungeon()?.port ?? null;
  return {
    input: {
      tapCell: (cell) => {
        port()?.input.tapCell(cell);
      },
      cancel: () => port()?.input.cancel() ?? false,
      useItem: (item, action) => {
        port()?.input.useItem(item, action);
      },
      rest: (tillHealthy) => {
        port()?.input.rest(tillHealthy);
      },
      search: () => {
        port()?.input.search();
      },
    },
    step: () => {
      // 开关关掉以后没有画面可推进，马上返回，让正在收尾的 act 立刻结束。
      if (calls.off.signal.aborted) {
        return Promise.resolve();
      }
      const at = dungeon();
      const now = port();
      // 还没进到地牢时，后台没有画面帧，过场以后建地牢画面也要靠 port 推进。
      return now !== null && (at?.entered === true || document.visibilityState !== 'visible')
        ? now.step()
        : wait();
    },
    answer: (question, answer) => {
      port()?.answer(question, answer);
    },
    start: async (heroClass, replace) => openGame(host, { kind: 'new', heroClass, replace }),
    resume: async (heroClass) => openGame(host, { kind: 'continue', heroClass }),
    savesReady: () => host.app?.savesReady() ?? false,
    screen: () => screenOf(host),
    game: () => host.games,
    frozen: () => port()?.frozen() ?? false,
    // 离开地牢和切到后台时界面自己存。
    save: () => {},
    interrupted: () => {
      if (host.pauseStore.paused()) {
        return 'paused';
      }
      return calls.quit ? 'human' : (port()?.interrupted() ?? null);
    },
    // 标题页和选职业页上换局不用走帧，所以没有地牢时不算不能推进。
    hidden: () => port()?.hidden() ?? false,
    now: () => performance.now(),
  };
}

function wrapAgent(host: Host, calls: Calls, agent: Agent): Agent {
  return {
    look: (args) => agent.look(args),
    act: async (args, options) => {
      if (!validOptions(options)) {
        // 借一次参数不对的调用拿到带局面的拒绝结果。
        const refused = await agent.act(undefined);
        return { ...refused, message: 'options.signal' };
      }
      if (host.menuOpen()) {
        // 脚本一起停下，免得对着打开的菜单一直重试。
        interrupt(calls, MENU_OPEN);
        // 让出一会儿：不看结果接着调的页面脚本不能占住页面，不然玩家关不掉菜单。
        await wait();
        const refused = await agent.act(undefined);
        return { ...refused, rejected: 'busy', message: MENU_OPEN };
      }
      if (calls.acting === 0) {
        calls.quit = false;
        host.current?.port?.beginAct();
        calls.untouched = true;
      }
      calls.acting += 1;
      agentActing();
      const given = options?.signal;
      const signal =
        given === undefined ? calls.off.signal : AbortSignal.any([calls.off.signal, given]);
      // 中止时不等下一个画面帧。
      const wake = (): void => {
        host.current?.port?.tick();
      };
      try {
        signal.addEventListener('abort', wake);
        return await agent.act(args, { signal });
      } finally {
        calls.acting -= 1;
        signal.removeEventListener('abort', wake);
        closePopped(host, host.current);
        host.current?.port?.endAct();
      }
    },
    notify: (event) => {
      agent.notify(event);
      const { current } = host;
      if (
        calls.acting > 0 &&
        current !== null &&
        (event.kind === 'story' || event.kind === 'bagOpened')
      ) {
        current.popped = true;
      }
    },
    ask: (question) => {
      agent.ask(question);
    },
    withdraw: (question) => {
      agent.withdraw(question);
    },
    frame: () => {
      agent.frame();
    },
    dispose: () => {
      agent.dispose();
    },
  };
}

// 第一次调用：造 Agent，接上正在进行的局。造的时候抛错就抛给调用的人，游戏不受影响。
function activate(host: Host, runtime: typeof Runtime): Active {
  const calls: Calls = {
    acting: 0,
    untouched: false,
    quit: false,
    off: new AbortController(),
    scripts: new Set(),
  };
  const port = hostPort(host, calls);
  const agent =
    host.create?.(port) ??
    runtime.createAgent(port, {
      onError: (error) => {
        console.error(error);
      },
    });
  const active = { calls, agent, wrapped: wrapAgent(host, calls, agent) };
  host.active = active;
  const { current } = host;
  if (current !== null) {
    connectDungeon(host, calls, current);
    agent.frame();
    // 提问和换层的事件在造出来以前发过了，这里补上。
    for (const question of GameQueries.openQuestions()) {
      agent.ask(question);
    }
    if (current.entered && isLeaving()) {
      agent.notify({ kind: 'leave', to: 'descend' });
    }
  }
  changed(host);
  return active;
}

function check(host: Host): void {
  if (!host.allowed()) {
    throw new Error(TURNED_OFF);
  }
}

// 载入命令执行那部分代码。载入失败时下一次调用再试。
async function loaded(host: Host): Promise<typeof Runtime> {
  check(host);
  // 载入过就直接用，不再走一遍动态载入：调用到开始执行之间的间隔越短越好。
  host.runtime ??= await host.load();
  const { runtime } = host;
  // 载入途中开关可能关掉了。
  check(host);
  return runtime;
}

function use(host: Host): Active {
  check(host);
  // 只在 loaded 以后调用。
  if (host.runtime === null) {
    throw new Error(TURNED_OFF);
  }
  return host.active ?? activate(host, host.runtime);
}

// 给一段脚本用的中止信号。
async function watchScript(host: Host): Promise<Interrupt> {
  const runtime = await loaded(host);
  const { calls } = use(host);
  const controller = new AbortController();
  if (host.pauseStore.paused()) {
    controller.abort(screenOf(host) === 'dungeon' ? 'paused' : runtime.PAUSED_OUTSIDE);
  }
  calls.scripts.add(controller);
  return {
    signal: controller.signal,
    release: (succeeded) => {
      calls.scripts.delete(controller);
      if (succeeded && !calls.off.signal.aborted) {
        markUsed(host);
      }
    },
  };
}

function install(host: Host): void {
  if (host.uninstall !== null || host.app === null || !host.allowed()) {
    return;
  }
  const agent: Pick<Agent, 'look' | 'act'> = {
    look: (args) => use(host).wrapped.look(args),
    act: async (args, options) => use(host).wrapped.act(args, options),
  };
  const tools = createPageApi(
    async () => ({ agent, runtime: await loaded(host) }),
    () => watchScript(host),
  );
  const removePage = installPageApi(tools);
  const removeHost = setToolHost(() => tools);
  host.uninstall = () => {
    removePage();
    removeHost();
  };
}

function uninstall(host: Host): void {
  host.uninstall?.();
  host.uninstall = null;
}

// 开关关掉：停下正在做的事，撤掉造过的一切。
function turnOff(host: Host): void {
  const { active, current } = host;
  uninstall(host);
  if (active === null) {
    // 没造过 Agent 时，注册 run 时建的沙箱 iframe 也要扔掉。
    disposeSandbox();
    return;
  }
  const { calls, agent } = active;
  // 先让英雄停下：port 撤掉以后 AI 那边就动不了游戏了。
  if (calls.acting > 0) {
    current?.port?.input.cancel();
  }
  host.active = null;
  // 后台推进过的先存档；下面撤掉 port 以后这次 act 结束时就存不了了。
  current?.port?.endAct();
  agentGone();
  calls.off.abort(TURNED_OFF);
  interrupt(calls, TURNED_OFF);
  if (current !== null) {
    releaseDungeon(current);
  }
  agent.dispose();
  disposeSandbox();
  changed(host);
}

function attach(host: Host, game: DungeonAgentGame): DungeonAgent {
  const dungeon: Dungeon = {
    game,
    port: null,
    entered: false,
    failed: false,
    ended: false,
    popped: false,
  };
  host.current = dungeon;
  host.games += 1;
  if (game.fresh === true) {
    host.usedRuns.delete(runOf(host));
  }
  if (host.active !== null) {
    connectDungeon(host, host.active.calls, dungeon);
  }
  // 暂停按钮的订阅跟着这个地牢画面撤掉。
  const subscriptions = new Set<() => void>();
  return {
    pause: {
      paused: () => host.pauseStore.paused(),
      set: (next) => {
        host.pauseStore.setPaused(next);
        changed(host);
        if (next && host.active !== null) {
          interrupt(host.active.calls, 'paused');
        }
        // 让正在执行的 act 马上看到。
        dungeon.port?.tick();
      },
      subscribe: (listener) => {
        host.listeners.add(listener);
        listener(host.pauseStore.paused(), shown(host));
        const stop = (): void => {
          host.listeners.delete(listener);
        };
        subscriptions.add(stop);
        return stop;
      },
    },
    notify: (event) => {
      if (event.kind === 'leave' && (event.to === 'surface' || event.to === 'amulet')) {
        dungeon.ended = true;
      }
      host.active?.wrapped.notify(event);
    },
    ask: (question) => {
      host.active?.wrapped.ask(question);
    },
    withdraw: (question) => {
      host.active?.wrapped.withdraw(question);
    },
    enter: () => {
      dungeon.entered = true;
    },
    failed: () => {
      dungeon.failed = true;
    },
    frame: () => {
      host.active?.wrapped.frame();
    },
    tick: () => {
      // 打开背包的窗口是事件处理完以后才开的，下一帧收。
      closePopped(host, dungeon);
      dungeon.port?.tick();
    },
    dispose: () => {
      releaseDungeon(dungeon);
      for (const stop of subscriptions) {
        stop();
      }
      subscriptions.clear();
      if (host.current !== dungeon) {
        return;
      }
      host.current = null;
      const calls = host.active?.calls;
      // 为开新局、读档离开时脚本接着跑；游戏结束了停下；别的离开算玩家接手。
      if (calls !== undefined && !host.switching) {
        calls.quit ||= calls.acting > 0 && !dungeon.ended;
        interrupt(calls, dungeon.ended ? 'ended' : 'human');
      }
    },
  };
}

export function createAgentHost(options: HostOptions = {}): AgentHost {
  const host: Host = {
    create: options.create,
    load: options.load ?? (() => import('./runtime')),
    runtime: null,
    menuOpen: options.menuOpen ?? (() => false),
    pauseStore: options.pauseStore ?? memoryPause,
    allowed: options.allowed ?? (() => true),
    app: null,
    current: null,
    active: null,
    games: 0,
    switching: false,
    usedRuns: new Set(),
    listeners: new Set(),
    uninstall: null,
  };
  return {
    connect: (app) => {
      host.app = app;
      install(host);
      return () => {
        if (host.active !== null) {
          interrupt(host.active.calls, 'human');
        }
        uninstall(host);
        host.app = null;
      };
    },
    attach: (game) => attach(host, game),
    allowedChanged: () => {
      if (host.allowed()) {
        // 标题页没有暂停按钮，开关关掉再打开是在那里解除暂停的办法。
        host.pauseStore.setPaused(false);
        install(host);
        changed(host);
      } else {
        turnOff(host);
      }
    },
    pauseChanged: () => {
      changed(host);
      if (host.pauseStore.paused() && host.active !== null) {
        interrupt(host.active.calls, 'paused');
      }
      host.current?.port?.tick();
    },
  };
}
