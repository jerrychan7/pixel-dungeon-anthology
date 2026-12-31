// 页面在后台时 AI 照样能开局、走路、换层、读档，结果和一直在前台一样。
//
// 后台是假装出来的：改掉 document.visibilityState 并发出 visibilitychange，游戏自己的
// requestAnimationFrame 循环看到以后会停下。

import { afterAll, beforeAll, expect, test, vi } from 'vitest';
import type { ActResult, LookResult } from '@agent/types';
import { setViewport } from '../testing/set-viewport';

// 规则代码的随机数：记下取了几个，并且能从头再来。
const random = vi.hoisted(() => ({ calls: 0, restart: () => {} }));

vi.mock('@platform/Random', async (original) => {
  const actual = await original<typeof import('@platform/Random')>();
  return {
    ...actual,
    seeded: (seed: number) => {
      let next = actual.seeded(seed);
      random.restart = () => {
        next = actual.seeded(seed);
        random.calls = 0;
      };
      return () => {
        random.calls += 1;
        return next();
      };
    },
  };
});

const WAIT = { timeout: 30_000, interval: 50 };
const original = location.href;
let visibility: DocumentVisibilityState = 'visible';

function show(next: DocumentVisibilityState): void {
  if (visibility !== next) {
    visibility = next;
    document.dispatchEvent(new Event('visibilitychange'));
  }
}

beforeAll(async () => {
  vi.spyOn(document, 'visibilityState', 'get').mockImplementation(() => visibility);
  const url = new URL(original);
  url.searchParams.set('webmcp', 'trial');
  url.searchParams.set('seed', '7');
  history.replaceState(history.state, '', url);
  await setViewport({ width: 390, height: 844, density: 2 });
  const root = document.createElement('div');
  root.id = 'app';
  document.body.append(root);
  await import('../main');
  await vi.waitFor(async () => {
    expect(await api().look()).toMatchObject({ view: 'menu', page: 'title' });
  }, WAIT);
}, 120_000);

afterAll(() => {
  vi.restoreAllMocks();
  history.replaceState(history.state, '', original);
});

const api = () => {
  const found = window.pdAgent;
  if (found === undefined) {
    throw new Error('没有 window.pdAgent');
  }
  return found;
};

async function rev(): Promise<number> {
  const seen: LookResult = await api().look();
  if (seen.view === 'menu') {
    return seen.rev;
  }
  if (seen.view !== 'status') {
    throw new Error(`看到的是 ${seen.view}: ${JSON.stringify(seen)}`);
  }
  return seen.status.rev;
}

// 大于 0 时，每次 act 执行途中按这个间隔来回切换前后台。
let flipEvery = 0;
let switches = 0;

async function act(command: string): Promise<ActResult> {
  const running = api().act({ rev: await rev(), do: [command] });
  const flipping =
    flipEvery > 0
      ? setInterval(() => {
          switches += 1;
          show(visibility === 'visible' ? 'hidden' : 'visible');
        }, flipEvery)
      : undefined;
  show(flipping === undefined ? visibility : 'hidden');
  const result = await running;
  clearInterval(flipping);
  expect(result.rejected, `${command}: ${result.message ?? ''}`).toBeUndefined();
  return result;
}

async function state() {
  const { Dungeon } = await import('@logic/Dungeon');
  const { GameQueries } = await import('@logic/GameQueries');
  const { Statistics } = await import('@logic/Statistics');
  const { hero, level, depth } = Dungeon;
  return {
    depth,
    pos: hero.pos,
    hp: hero.HP,
    exp: hero.exp,
    turns: GameQueries.known().turns,
    enemiesSlain: Statistics.enemiesSlain,
    mobs: [...level.mobs]
      .map((mob) => `${mob.pos}:${mob.HP}`)
      .toSorted((a, b) => a.localeCompare(b)),
    random: random.calls,
  };
}

/** 走到出口并下楼。照着出口的位置走，不认识路时先探索。 */
async function descend(trace: unknown[]): Promise<void> {
  const { Dungeon } = await import('@logic/Dungeon');
  const { LevelGrid } = await import('@logic/levels/LevelGrid');
  const depth = Dungeon.depth;
  for (let turn = 0; turn < 60 && Dungeon.depth === depth; turn += 1) {
    const seen = await api().look();
    if (seen.view !== 'status') {
      throw new Error(`看到的是 ${seen.view}`);
    }
    const { exit } = Dungeon.level;
    const width = LevelGrid.WIDTH;
    const [enemy] = seen.enemies;
    let command = 'explore until only hp<1';
    if (enemy !== undefined && enemy.dist <= 1) {
      command = `attack ${enemy.id}`;
    } else if (Dungeon.level.visited[exit] === true || Dungeon.level.mapped[exit] === true) {
      command = `go ${exit % width} ${Math.floor(exit / width)}`;
    }
    const result = await act(command);
    trace.push([command, result.stop?.reason ?? null, result.steps, result.turns, await state()]);
  }
  expect(Dungeon.depth).toBe(depth + 1);
}

/** 从同一份存档读档，上楼，探索，下楼，再走几步。返回每次调用以后的状态。 */
async function playThrough(): Promise<unknown[]> {
  const trace: unknown[] = [];
  const play = async (command: string): Promise<void> => {
    const result = await act(command);
    trace.push([command, result.stop?.reason ?? null, result.steps, result.turns, await state()]);
  };
  await restoreStart();
  random.restart();
  await play('continue warrior');
  const { Dungeon } = await import('@logic/Dungeon');
  const { LevelGrid } = await import('@logic/levels/LevelGrid');
  const up = Dungeon.level.entrance;
  await play(`go ${up % LevelGrid.WIDTH} ${Math.floor(up / LevelGrid.WIDTH)}`);
  expect(Dungeon.depth).toBe(1);
  await play('explore');
  await descend(trace);
  for (const command of ['wait 5', 'explore', 'explore', 'search']) {
    await play(command);
  }
  await toTitle();
  return trace;
}

// 对照用的起点：英雄刚下到第二层时的存档，两层都已经生成。同一个页面里生成两次同一层，地图不一样
// （原版洗过的房间顺序留到下一次），所以对照里不生成新层。
let restoreStart = async (): Promise<void> => {};

async function keepStart(): Promise<void> {
  const { files } = await import('@logic/outside');
  const { DungeonSaves } = await import('@logic/DungeonSaves');
  const names = [DungeonSaves.gameFile('WARRIOR'), 'warrior1.dat', 'warrior2.dat'];
  const kept = names.map((name) => {
    const bundle = files.read(name);
    if (bundle === null) {
      throw new Error(`没有存档文件 ${name}`);
    }
    return [name, bundle] as const;
  });
  restoreStart = async () => {
    for (const [name, bundle] of kept) {
      files.write(name, bundle);
    }
  };
}

async function toTitle(): Promise<void> {
  const { userEvent, page } = await import('vitest/browser');
  // 按键要有画面帧才处理，真人也只能在前台按。
  const was = visibility;
  show('visible');
  await userEvent.keyboard('{Escape}');
  const button = await vi.waitFor(async () => {
    const found = [...document.querySelectorAll<HTMLButtonElement>('dialog[open] button')].find(
      (one) => one.textContent.includes('Main Menu'),
    );
    if (found === undefined) {
      throw new Error('没有回主菜单的按钮');
    }
    return found;
  }, WAIT);
  await userEvent.click(page.elementLocator(button));
  await vi.waitFor(async () => {
    expect(await api().look()).toMatchObject({ view: 'menu', page: 'title' });
  }, WAIT);
  show(was);
}

let inFront: unknown[] = [];

test('前台从同一份存档走两遍，结果相同', async () => {
  random.restart();
  await act('new warrior replace');
  await descend([]);
  await toTitle();
  await keepStart();
  inFront = await playThrough();
  expect(await playThrough()).toEqual(inFront);
}, 200_000);

test('一直在后台：开局、走路、换层结果相同，不画、不放过场动画，执行完存档', async () => {
  const { SceneLoop } = await import('@render/scene-loop');
  const { GameInput } = await import('@logic/GameInput');
  show('hidden');
  // 页面在后台时画了几帧
  let drawnHidden = 0;
  let drawn = 0;
  const draws = vi.spyOn(SceneLoop.prototype, 'draw').mockImplementation(function (
    this: InstanceType<typeof SceneLoop>,
  ) {
    drawn += 1;
    drawnHidden += Number(visibility === 'hidden');
  });
  const updates = vi.spyOn(SceneLoop.prototype, 'update');
  const animations = vi.spyOn(Element.prototype, 'animate');
  const saves = vi.spyOn(GameInput, 'save');

  const inBack = await playThrough();
  expect(inBack).toEqual(inFront);
  expect(drawnHidden).toBe(0);
  expect(animations).not.toHaveBeenCalled();
  expect(saves).toHaveBeenCalled();

  // 没有 act 在执行时一帧都不走。
  const frames = updates.mock.calls.length;
  await new Promise((resolve) => {
    setTimeout(resolve, 200);
  });
  expect(updates.mock.calls).toHaveLength(frames);

  // 回到前台以后画面和界面接着走。
  await act('continue warrior');
  show('visible');
  await vi.waitFor(async () => {
    expect(drawn).toBeGreaterThan(3);
  }, WAIT);
  draws.mockRestore();
  expect(document.querySelector('.pd-hud')).not.toBeNull();
  expect(document.querySelector('dialog[open]')).toBeNull();
  vi.restoreAllMocks();
  vi.spyOn(document, 'visibilityState', 'get').mockImplementation(() => visibility);
}, 120_000);

test('执行途中前后台来回切换，结果和一直在前台相同', async () => {
  // 在地牢里读档会先把这一局存下来，盖掉对照用的起点。
  await toTitle();
  const { Game } = await import('@platform/Game');
  const driven = vi.spyOn(Game.prototype, 'onHiddenFrame');
  flipEvery = 4;
  try {
    expect(await playThrough()).toEqual(inFront);
  } finally {
    flipEvery = 0;
    show('visible');
  }
  expect(switches).toBeGreaterThan(10);
  // 两边都确实走过帧
  expect(driven.mock.calls.length).toBeGreaterThan(10);
  driven.mockRestore();
}, 120_000);

test('后台读档', async () => {
  await act('continue warrior');
  const before = await state();
  await toTitle();
  show('hidden');
  const loaded = await act('continue warrior');
  expect(loaded.stop).toBeNull();
  const after = await state();
  expect(after).toMatchObject({ depth: before.depth, pos: before.pos, hp: before.hp });
  expect((await act('wait')).turns).toBe(1);
  show('visible');
}, 120_000);

test('在地牢里切到后台以后开新局，过场页走完', async () => {
  show('hidden');
  const opened = await act('new rogue replace');
  expect(opened.stop).toBeNull();
  expect(document.querySelector('.pd-interlevel')).toBeNull();
  show('visible');
}, 120_000);

test('淡到一半切到后台也能走完', async () => {
  const animate = vi.spyOn(Element.prototype, 'animate').mockImplementation(() => {
    // 过场页开始淡入时切到后台，这个动画永远不结束。
    queueMicrotask(() => {
      show('hidden');
    });
    const never: Partial<Animation> = { finished: new Promise<Animation>(() => {}) };
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- 过场页只用到 finished
    return never as Animation;
  });
  const opened = await act('new mage replace');
  expect(animate).toHaveBeenCalledTimes(1);
  expect(opened.stop).toBeNull();
  animate.mockRestore();
  show('visible');
}, 120_000);

test('开关关掉时正在后台推进的 act 立刻停，之后一帧都不走', async () => {
  const { Game } = await import('@platform/Game');
  const { GameInput } = await import('@logic/GameInput');
  const { setToolsAllowed } = await import('./allowed');
  await act('continue warrior');
  show('hidden');
  const saves = vi.spyOn(GameInput, 'save');
  // oxlint-disable-next-line typescript/unbound-method -- 下面用 call 调用
  const real = Game.prototype.onHiddenFrame;
  let frames = 0;
  let savedAtOff = 0;
  const driven = vi.spyOn(Game.prototype, 'onHiddenFrame').mockImplementation(function (
    this: InstanceType<typeof Game>,
    seconds: number,
  ) {
    real.call(this, seconds);
    frames += 1;
    if (frames === 5) {
      queueMicrotask(() => {
        setToolsAllowed(false);
        savedAtOff = saves.mock.calls.length;
      });
    }
  });
  const result = await api().act({ rev: await rev(), do: ['wait 100 until none'] });
  expect(result.stop?.reason).toBe('aborted');
  expect(savedAtOff).toBe(1);
  expect(window.pdAgent).toBeUndefined();
  await new Promise((resolve) => {
    setTimeout(resolve, 200);
  });
  expect(frames).toBe(5);
  driven.mockRestore();
  saves.mockRestore();

  // 关掉以后过场页也和没用过 AI 时一样。
  const { unlessBackground } = await import('./background');
  const wait = vi.fn<() => Promise<void>>(() => Promise.resolve());
  await unlessBackground(wait);
  expect(wait).toHaveBeenCalled();
  setToolsAllowed(true);
  show('visible');
  expect(window.pdAgent).toBeDefined();
}, 120_000);
