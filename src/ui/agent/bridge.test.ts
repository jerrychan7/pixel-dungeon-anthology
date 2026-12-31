import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { MENU_OPEN, TURNED_OFF } from '@agent/tools';
import type { ActResult, Agent, Port } from '@agent/types';
import type { GameInput } from '@logic/GameInput';
import { createAgentHost, type AgentApp, type DungeonAgentGame } from './bridge';

let window: { pdAgent?: Window['pdAgent'] };
let listened: () => void;
const questions = vi.hoisted((): { open: unknown[]; leaving: boolean } => ({
  open: [],
  leaving: false,
}));
vi.mock('@logic/GameQueries', () => ({
  GameQueries: { openQuestions: () => questions.open },
}));
vi.mock('@logic/leaving', () => ({ isLeaving: () => questions.leaving }));

beforeEach(() => {
  window = {};
  vi.stubGlobal('window', window);
  listened = vi.fn<() => void>();
  vi.stubGlobal('document', {
    visibilityState: 'visible',
    addEventListener: listened,
    removeEventListener: () => {},
    querySelector: () => null,
  });
});
afterEach(() => {
  vi.unstubAllGlobals();
});

// oxlint-disable-next-line typescript/consistent-type-assertions, typescript/no-unsafe-type-assertion -- 只用到 steps
const result = { steps: 1 } as ActResult;

const app: AgentApp = {
  page: () => 'title',
  savesReady: () => true,
  challenges: () => 0,
  launch: () => {},
};

const sandbox = vi.hoisted(() => ({ disposed: 0 }));
vi.mock('./sandbox-handle', () => ({
  disposeSandbox: () => {
    sandbox.disposed += 1;
  },
}));

// 脚本要沙箱，node 里没有：换成一段一直执行到被打断的脚本。
const run = vi.hoisted((): { api: { act: (args: unknown) => Promise<unknown> } | null } => ({
  api: null,
}));
vi.mock('./run', () => ({
  agentRunApi: (agent: { act: (args: unknown) => Promise<unknown> }) => {
    run.api = agent;
    return {};
  },
  runScript: (_api: unknown, _args: unknown, signal: AbortSignal) =>
    new Promise((resolve) => {
      signal.addEventListener('abort', () => {
        resolve({ value: null, console: [], error: null, commands: 0, status: null });
      });
    }),
}));

// 假的 agent 和假的地牢画面。ui 是界面实际拿着的那份 GameInput。
function fakes(run?: string) {
  const input = { tapCell: vi.fn<GameInput['tapCell']>(), cancel: vi.fn<GameInput['cancel']>() };
  // oxlint-disable-next-line eslint-js/no-restricted-syntax, typescript/no-unsafe-type-assertion -- 假的只给会用到的方法
  const given = input as unknown as GameInput;
  const game = {
    input: given,
    ui: { ...given },
    frozen: () => false,
    withdrawWindow: vi.fn<DungeonAgentGame['withdrawWindow']>(),
    closeAnswerless: vi.fn<() => void>(),
    leave: vi.fn<() => void>(),
    ...(run === undefined ? {} : { run }),
  };
  let finish: () => void = () => {};
  const ports: Port[] = [];
  const fake = {
    look: vi.fn<Agent['look']>(),
    act: vi.fn<Agent['act']>(
      () =>
        new Promise((resolve) => {
          finish = () => {
            resolve(result);
          };
        }),
    ),
    notify: vi.fn<Agent['notify']>(),
    ask: vi.fn<Agent['ask']>(),
    withdraw: vi.fn<Agent['withdraw']>(),
    frame: vi.fn<Agent['frame']>(),
    dispose: vi.fn<Agent['dispose']>(),
  };
  const create = vi.fn((port: Port) => {
    ports.push(port);
    return fake;
  });
  return {
    input,
    game,
    fake,
    ports,
    create,
    finish: () => {
      finish();
    },
  };
}

// 页面函数先等代码载入，调用以后要让出几个任务，假 agent 才收到。
const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

const api = () => {
  const found = window.pdAgent;
  if (found === undefined) {
    throw new Error('没有页面函数');
  }
  return found;
};

// 进了地牢，并且已经调用过一次，agent 造出来了。
async function setup(run?: string) {
  const made = fakes(run);
  const host = createAgentHost({ create: made.create });
  host.connect(app);
  const bridge = host.attach(made.game);
  await api().look();
  const [port] = made.ports;
  if (port === undefined) {
    throw new Error('没有建出来');
  }
  const agent = {
    act: (args: unknown, options?: Parameters<Agent['act']>[1]) => api().act(args, options),
    notify: (event: Parameters<Agent['notify']>[0]) => {
      bridge.notify(event);
    },
  };
  return { ...made, host, bridge, port, agent, ui: made.game.ui };
}

test('第一次调用以前不造 agent，界面的 GameInput 原样，每帧什么也不做', async () => {
  const { game, input, create } = fakes('MAGE');
  const host = createAgentHost({ create });
  host.connect(app);
  const bridge = host.attach(game);
  const heard: boolean[] = [];
  bridge.pause.subscribe((_paused, shown) => heard.push(shown));
  bridge.enter();
  bridge.notify({ kind: 'story', chapter: 1 });
  bridge.frame();
  bridge.tick();
  expect(create).not.toHaveBeenCalled();
  expect(Reflect.get(game.ui, 'tapCell')).toBe(Reflect.get(input, 'tapCell'));
  expect(listened).not.toHaveBeenCalled();
  expect(heard).toEqual([false]);
});

test('第一次调用时接上正在进行的局：补上没答的问题和正在换层', async () => {
  const { game, fake, input, create } = fakes();
  const host = createAgentHost({ create });
  host.connect(app);
  const bridge = host.attach(game);
  bridge.enter();
  const question = { kind: 'cell', id: 7, prompt: '' };
  questions.open = [question];
  questions.leaving = true;
  await api().look();
  questions.open = [];
  questions.leaving = false;
  expect(create).toHaveBeenCalledOnce();
  expect(fake.ask).toHaveBeenCalledExactlyOnceWith(question);
  expect(fake.notify).toHaveBeenCalledExactlyOnceWith({ kind: 'leave', to: 'descend' });
  expect(fake.frame).toHaveBeenCalledOnce();
  expect(Reflect.get(game.ui, 'tapCell')).not.toBe(Reflect.get(input, 'tapCell'));
  await api().look();
  expect(create).toHaveBeenCalledOnce();
});

test('开关关掉：撤掉页面函数和 agent，停下正在执行的 act，界面的 GameInput 换回来', async () => {
  let allowed = true;
  const { game, fake, input, ports, create, finish } = fakes();
  const host = createAgentHost({ create, allowed: () => allowed });
  host.connect(app);
  host.attach(game);
  const old = api();
  const acting = old.act({});
  await flush();
  // AI 发出过的动作才会在关掉时取消。
  ports[0]?.input.tapCell(2);
  input.tapCell.mockClear();
  const signal = fake.act.mock.calls[0]?.[1]?.signal;
  allowed = false;
  host.allowedChanged();
  expect(window.pdAgent).toBeUndefined();
  expect(input.cancel).toHaveBeenCalledOnce();
  expect(signal?.aborted).toBe(true);
  expect(fake.dispose).toHaveBeenCalledOnce();
  game.ui.tapCell(3);
  expect(input.tapCell).toHaveBeenCalledExactlyOnceWith(3);
  ports[0]?.input.tapCell(4);
  expect(input.tapCell).toHaveBeenCalledOnce();
  await expect(old.look()).rejects.toThrow(TURNED_OFF);
  finish();
  await acting;

  allowed = true;
  host.allowedChanged();
  await api().look();
  expect(create).toHaveBeenCalledTimes(2);
});

test('开关关着时什么也不挂', async () => {
  const { create } = fakes();
  createAgentHost({ create, allowed: () => false }).connect(app);
  expect(window.pdAgent).toBeUndefined();
});

test.each([
  ['surface', 'ended'],
  ['amulet', 'ended'],
  ['menu', 'human'],
] as const)('脚本执行中地牢因为 %s 拆掉时，原因是 %s', async (to, reason) => {
  const { bridge } = await setup();
  const running = api().run({ code: '' });
  await flush();
  // 回主菜单是界面自己换页，规则代码不发事件。
  if (to === 'surface') {
    bridge.notify({ kind: 'leave', to });
  } else if (to === 'amulet') {
    bridge.notify({ kind: 'leave', to, noText: false });
  }
  bridge.dispose();
  await expect(running).resolves.toMatchObject({ error: { message: reason } });
});

test('接上页面就挂页面函数，离开地牢不撤掉，也不丢掉 agent', async () => {
  const { bridge, fake } = await setup();
  bridge.dispose();
  expect(window.pdAgent).toBeDefined();
  expect(fake.dispose).not.toHaveBeenCalled();
});

test('AI 第一次动游戏之前收起查看类窗口；中途游戏开的章节故事也收起', async () => {
  const { bridge, game, port, finish, agent } = await setup();
  const acting = agent.act({});
  await flush();
  expect(game.closeAnswerless).not.toHaveBeenCalled();
  port.input.tapCell(1);
  port.input.tapCell(2);
  expect(game.closeAnswerless).toHaveBeenCalledTimes(1);
  agent.notify({ kind: 'story', chapter: 1 });
  bridge.tick();
  expect(game.closeAnswerless).toHaveBeenCalledTimes(2);
  finish();
  await acting;
  expect(game.closeAnswerless).toHaveBeenCalledTimes(2);
  // 没在操作时，玩家点出来的窗口不动。
  port.input.tapCell(3);
  agent.notify({ kind: 'story', chapter: 1 });
  bridge.tick();
  expect(game.closeAnswerless).toHaveBeenCalledTimes(2);
});

test('没有动游戏的调用（被拒绝的）不收玩家开着的窗口', async () => {
  const { game, finish, agent } = await setup();
  const acting = agent.act({});
  await flush();
  finish();
  await acting;
  expect(game.closeAnswerless).not.toHaveBeenCalled();
});

test.each([null, 3, { signal: {} }, { signal: 'x' }])(
  '传进来的 options 是 %o 时拒绝，不影响以后的调用',
  async (options) => {
    const { fake, port, finish, agent, ui } = await setup();
    fake.act.mockResolvedValueOnce(result);
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- 故意传坏的
    const refused = await agent.act({}, options as never);
    expect(refused.message).toContain('signal');
    expect(fake.act).toHaveBeenCalledExactlyOnceWith(undefined);
    ui.tapCell(5);
    const next = agent.act({});
    await flush();
    expect(port.interrupted()).toBeNull();
    finish();
    await next;
  },
);

test('命令执行抛错时下一次 act 照样清掉旧的真人操作', async () => {
  const { fake, port, finish, agent, ui } = await setup();
  fake.act.mockRejectedValueOnce(new Error('坏了'));
  await expect(agent.act({})).rejects.toThrow('坏了');
  ui.tapCell(5);
  const next = agent.act({});
  await flush();
  expect(port.interrupted()).toBeNull();
  finish();
  await next;
});

test('界面上的真人操作打断正在执行的 act', async () => {
  const { input, port, agent, ui } = await setup();
  void agent.act({});
  await flush();
  ui.tapCell(5);
  expect(input.tapCell).toHaveBeenCalledWith(5);
  expect(port.interrupted()).toBe('human');
});

test('上一次 act 之后的真人操作不让下一次 act 一开始就停', async () => {
  const { port, agent, ui } = await setup();
  ui.tapCell(5);
  void agent.act({});
  await flush();
  expect(port.interrupted()).toBeNull();
});

test('signal 中止时等着的 step 当场返回', async () => {
  const { port, finish, agent } = await setup();
  const controller = new AbortController();
  const acting = agent.act({}, { signal: controller.signal });
  await flush();
  // 没有画面帧，只靠中止返回。
  const step = port.step();
  controller.abort();
  await step;
  finish();
  await acting;
});

test('执行途中玩家自己离开地牢算真人接手', async () => {
  const { bridge, port, agent } = await setup();
  void agent.act({});
  await flush();
  bridge.dispose();
  expect(port.interrupted()).toBe('human');
});

test('离开地牢时等着的 step 返回', async () => {
  const { bridge, port } = await setup();
  const step = port.step();
  bridge.dispose();
  await step;
});

test('暂停让 interrupted 是 paused', async () => {
  const { bridge, port } = await setup();
  const heard: boolean[] = [];
  bridge.pause.subscribe((paused) => heard.push(paused));
  bridge.pause.set(true);
  expect(bridge.pause.paused()).toBe(true);
  expect(port.interrupted()).toBe('paused');
  bridge.pause.set(false);
  expect(port.interrupted()).toBeNull();
  expect(heard).toEqual([false, true, false]);
});

test('暂停以后回菜单再进地牢仍然暂停，离开的地牢不再收到通知', async () => {
  const { host, bridge, game } = await setup();
  const heard: boolean[] = [];
  bridge.pause.subscribe((paused) => heard.push(paused));
  bridge.pause.set(true);
  bridge.dispose();
  const second = host.attach(game);
  expect(second.pause.paused()).toBe(true);
  second.pause.set(false);
  expect(heard).toEqual([false, true]);
});

test('造 agent 抛错时调用的人收到错误，地牢照常', async () => {
  const { game, input } = fakes();
  const host = createAgentHost({
    create: () => {
      throw new Error('坏了');
    },
  });
  host.connect(app);
  const bridge = host.attach(game);
  await expect(api().look()).rejects.toThrow('坏了');
  bridge.frame();
  bridge.tick();
  expect(Reflect.get(game.ui, 'tapCell')).toBe(Reflect.get(input, 'tapCell'));
});

test('AI 第一次动游戏以后才显示暂停按钮，同一局一直显示，开新局以后重新算', async () => {
  const first = await setup('MAGE');
  const heard: boolean[] = [];
  first.bridge.pause.subscribe((_paused, shown) => heard.push(shown));
  // 被拒绝的调用不动游戏。
  void first.agent.act({});
  await flush();
  first.finish();
  expect(heard).toEqual([false]);
  void first.agent.act({});
  await flush();
  first.port.input.tapCell(1);
  expect(heard).toEqual([false, true]);
  const shownIn = (game: DungeonAgentGame): boolean => {
    const bridge = first.host.attach(game);
    let now = false;
    bridge.pause.subscribe((_paused, shown) => (now = shown));
    return now;
  };
  expect(shownIn(first.game)).toBe(true);
  expect(shownIn({ ...first.game, run: 'ROGUE' })).toBe(false);
  expect(shownIn({ ...first.game, fresh: true })).toBe(false);
});

test('暂停着时第一次调用以后按钮一定显示', async () => {
  const { game, create } = fakes();
  const host = createAgentHost({ create, pauseStore: { paused: () => true, setPaused: () => {} } });
  host.connect(app);
  const heard: boolean[] = [];
  host.attach(game).pause.subscribe((_paused, shown) => heard.push(shown));
  await api().look();
  expect(heard).toEqual([false, true]);
});

test('开关关掉再打开时清掉暂停', async () => {
  let allowed = true;
  let paused = true;
  const host = createAgentHost({
    create: fakes().create,
    allowed: () => allowed,
    pauseStore: {
      paused: () => paused,
      setPaused: (next) => {
        paused = next;
      },
    },
  });
  host.connect(app);
  allowed = false;
  host.allowedChanged();
  expect(paused).toBe(true);
  allowed = true;
  host.allowedChanged();
  expect(paused).toBe(false);
});

test('后台推进用的东西第一次调用以后才造；开关关掉时先存档，之后的 step 马上返回', async () => {
  const made = fakes();
  const background = { advance: vi.fn<() => boolean>(() => true), save: vi.fn<() => void>() };
  const create = vi.fn(() => background);
  let allowed = true;
  const host = createAgentHost({ create: made.create, allowed: () => allowed });
  host.connect(app);
  const bridge = host.attach({ ...made.game, background: create });
  bridge.enter();
  bridge.frame();
  bridge.tick();
  expect(create).not.toHaveBeenCalled();
  await api().look();
  expect(create).toHaveBeenCalledTimes(1);
  const [port] = made.ports;
  if (port === undefined) {
    throw new Error('没有建出来');
  }

  Object.assign(document, { visibilityState: 'hidden' });
  const acting = api().act({});
  await flush();
  await port.step();
  expect(background.advance).toHaveBeenCalledTimes(1);
  const waiting = port.step();
  allowed = false;
  host.allowedChanged();
  await waiting;
  await port.step();
  expect(background.save).toHaveBeenCalledTimes(1);
  expect(background.advance).toHaveBeenCalledTimes(1);
  made.finish();
  await acting;
  expect(background.save).toHaveBeenCalledTimes(1);
});

test('开关关掉时，没造过 agent 也要扔掉沙箱 iframe', () => {
  const before = sandbox.disposed;
  createAgentHost({ create: fakes().create, allowed: () => false }).allowedChanged();
  expect(sandbox.disposed).toBe(before + 1);
});

test('玩家开着菜单时脚本里的 act 让脚本停下', async () => {
  const made = fakes();
  const host = createAgentHost({ create: made.create, menuOpen: () => true });
  host.connect(app);
  host.attach(made.game);
  await api().look();
  const running = api().run({ code: '' });
  await flush();
  made.fake.act.mockResolvedValueOnce(result);
  // 假脚本不会自己调 act，这里直接走脚本用的那条路。
  await run.api?.act({ rev: 1, do: ['wait'] });
  await expect(running).resolves.toMatchObject({ error: { message: MENU_OPEN } });
});

test('菜单开着时的 act 带上说明，中途打开菜单不会被收掉', async () => {
  let open = false;
  const made = fakes();
  const host = createAgentHost({ create: made.create, menuOpen: () => open });
  host.connect(app);
  const bridge = host.attach(made.game);
  await api().look();
  const acting = api().act({});
  await flush();
  open = true;
  made.ports[0]?.input.tapCell(1);
  bridge.tick();
  expect(made.game.closeAnswerless).not.toHaveBeenCalled();
  made.finish();
  await acting;
  made.fake.act.mockResolvedValueOnce(result);
  await expect(api().act({})).resolves.toMatchObject({ rejected: 'busy', message: MENU_OPEN });
  expect(made.fake.act).toHaveBeenLastCalledWith(undefined);
});

test('别的标签页按下暂停：正在执行的 act 和脚本马上停', async () => {
  let paused = false;
  const made = fakes();
  const host = createAgentHost({
    create: made.create,
    pauseStore: { paused: () => paused, setPaused: () => {} },
  });
  host.connect(app);
  host.attach(made.game);
  await api().look();
  const running = api().run({ code: '' });
  await flush();
  paused = true;
  host.pauseChanged();
  await expect(running).resolves.toMatchObject({ error: { message: 'paused' } });
  expect(made.ports[0]?.interrupted()).toBe('paused');
});
