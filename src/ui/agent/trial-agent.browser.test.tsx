// 测试局里接上 AI 以后的地牢页：页面函数、真人接手、暂停按钮。命令执行换成假的。
// 从入口打开整个应用，走真实的游戏帧和界面。

import { page, userEvent } from 'vitest/browser';
import { afterAll, beforeAll, expect, test, vi } from 'vitest';
import type { ActResult, Agent, LookResult, Port } from '@agent/types';
import { setViewport } from '../testing/set-viewport';
import { en } from './i18n/en';

const fake = vi.hoisted(() => ({ port: null as Port | null, frames: 0, acts: 0 }));

vi.mock('@agent', () => ({
  createAgent: (port: Port): Agent => {
    fake.port = port;
    return {
      look: () => ({ view: 'error', message: String(port.interrupted()) }),
      // 一直走帧，直到被打断。
      act: async () => {
        fake.acts += 1;
        while (port.interrupted() === null) {
          await port.step();
        }
        // oxlint-disable-next-line typescript/consistent-type-assertions, typescript/no-unsafe-type-assertion -- 测试只看 message
        return { message: port.interrupted() ?? '' } as ActResult;
      },
      notify: () => {},
      ask: () => {},
      withdraw: () => {},
      frame: () => {
        fake.frames += 1;
      },
      dispose: () => {},
    };
  },
  formatLook: (result: LookResult) => result.view,
  formatAct: (result: ActResult) => result.message ?? '',
}));

const WAIT = { timeout: 20_000, interval: 50 };
const original = location.href;

beforeAll(async () => {
  const url = new URL(original);
  url.searchParams.set('webmcp', 'trial');
  url.searchParams.set('seed', '3');
  history.replaceState(history.state, '', url);
  await setViewport({ width: 390, height: 844, density: 2 });
  const root = document.createElement('div');
  root.id = 'app';
  document.body.append(root);
  await import('../main');
}, 120_000);

afterAll(() => {
  history.replaceState(history.state, '', original);
});

function get(selector: string): HTMLElement {
  const element = document.querySelector<HTMLElement>(selector);
  if (element === null) {
    throw new Error(`页面上没有 ${selector}`);
  }
  return element;
}

async function click(selector: string): Promise<void> {
  await vi.waitFor(() => get(selector), WAIT);
  await userEvent.click(page.elementLocator(get(selector)));
}

const port = (): Port => {
  if (fake.port === null) {
    throw new Error('还没有建出 agent');
  }
  return fake.port;
};

const api = () => {
  const found = window.pdAgent;
  if (found === undefined) {
    throw new Error('没有 window.pdAgent');
  }
  return found;
};

// 窗口里另画一份，点得到的是窗口里那一份。
const pauseButton = () => get('dialog[open] > .pd-pause, :not(.pd-window) > .pd-pause');
const clickPause = () => userEvent.click(page.elementLocator(pauseButton()));

test('进地牢以后挂上页面函数和暂停按钮，每帧调用 frame', async () => {
  await click('.pd-dashboard-item');
  await click('.pd-start-actions button');
  await vi.waitFor(() => get('dialog[open] .pd-story'), WAIT);
  await vi.waitFor(async () => {
    await userEvent.keyboard('{Escape}');
    expect(document.querySelector('dialog')).toBeNull();
    get('.pd-hud');
  }, WAIT);
  api();
  // AI 还没动过游戏，没有暂停按钮。第一次调用以前不造 agent。
  expect(document.querySelector('.pd-pause')).toBeNull();
  expect(fake.port).toBeNull();
  await api().look();
  const frames = fake.frames;
  await vi.waitFor(() => {
    expect(fake.frames).toBeGreaterThan(frames + 2);
  }, WAIT);
});

test('AI 走的操作和人点的一样进到游戏里，查看类窗口自动收起', async () => {
  const { Dungeon } = await import('@logic/Dungeon');
  const { LevelGrid } = await import('@logic/levels/LevelGrid');
  // 开着英雄窗口时开始操作。
  await click('.pd-avatar');
  await vi.waitFor(() => get('dialog[open]'), WAIT);
  const acting = api().act({});
  // 假的命令执行走第一帧时就算动了游戏。
  await vi.waitFor(() => {
    expect(document.querySelector('dialog')).toBeNull();
  }, WAIT);
  await vi.waitFor(() => {
    expect(pauseButton().textContent).toBe(en.Agent.pause);
  }, WAIT);
  const from = Dungeon.hero.pos;
  const to = LevelGrid.NEIGHBOURS8.map((offset) => from + offset).find(
    (cell) => LevelGrid.passable[cell] === true && Dungeon.level.map[cell] !== undefined,
  );
  if (to === undefined) {
    throw new Error('英雄周围没有能走的格子');
  }
  port().input.tapCell(to);
  await vi.waitFor(() => {
    expect(Dungeon.hero.pos).toBe(to);
  }, WAIT);
  // 真人点一下画面：正在执行的操作停下。
  await userEvent.click(page.elementLocator(get('canvas.game-canvas')));
  await expect(acting).resolves.toMatchObject({ message: 'human' });
});

test('暂停立刻打断；脚本调 click() 解除不了，真人点击可以', async () => {
  const acting = api().act({});
  await clickPause();
  await expect(acting).resolves.toMatchObject({ message: 'paused' });
  expect(pauseButton().textContent).toBe(en.Agent.resume);

  pauseButton().click();
  pauseButton().dispatchEvent(new MouseEvent('click', { bubbles: true }));
  await new Promise((resolve) => setTimeout(resolve, 100));
  expect(port().interrupted()).toBe('paused');

  await clickPause();
  await vi.waitFor(() => {
    expect(pauseButton().textContent).toBe(en.Agent.pause);
  }, WAIT);
  expect(port().interrupted()).not.toBe('paused');
  // 脚本可以按下暂停。
  pauseButton().click();
  await vi.waitFor(() => {
    expect(port().interrupted()).toBe('paused');
  }, WAIT);
  await clickPause();
});

test('脚本执行中真人点画面或按暂停，整段立刻终止；暂停时脚本不执行', async () => {
  const code = 'await act(["a"]); await act(["b"]);';
  const started = async () => {
    const before = fake.acts;
    const running = api().run({ code });
    await vi.waitFor(() => {
      expect(fake.acts).toBe(before + 1);
    }, WAIT);
    return { running, before };
  };
  const human = await started();
  await userEvent.click(page.elementLocator(get('canvas.game-canvas')));
  await expect(human.running).resolves.toMatchObject({ error: { message: 'human' } });
  expect(fake.acts).toBe(human.before + 1);

  const stopped = await started();
  await clickPause();
  await expect(stopped.running).resolves.toMatchObject({ error: { message: 'paused' } });
  await expect(api().run({ code })).resolves.toMatchObject({ error: { message: 'paused' } });
  expect(fake.acts).toBe(stopped.before + 1);
  await clickPause();
});

/** 打开「查看」以后点英雄上面那一格，开出一个没有按钮的说明窗口。 */
async function openCellInfo(): Promise<void> {
  await userEvent.click(
    page.elementLocator(document.querySelectorAll('.pd-tool')[2] ?? get('.no')),
  );
  await userEvent.click(page.elementLocator(get('canvas.game-canvas')), {
    position: { x: 195, y: 380 },
  });
  await vi.waitFor(() => get('dialog[open] .pd-window-frame'), WAIT);
}

test('没有按钮的窗口打开时焦点在窗口上，回车不切换暂停，Tab 能走到按钮', async () => {
  await openCellInfo();
  const dialog = get('dialog[open]');
  expect(dialog.querySelector('.pd-window-frame button')).toBeNull();
  expect(document.activeElement).toBe(dialog);
  await userEvent.keyboard('{Enter}');
  await new Promise((resolve) => setTimeout(resolve, 100));
  expect(port().interrupted()).not.toBe('paused');

  await userEvent.tab();
  expect(document.activeElement).toBe(pauseButton());
  await userEvent.keyboard('{Enter}');
  await vi.waitFor(() => {
    expect(port().interrupted()).toBe('paused');
  }, WAIT);
  await userEvent.keyboard('{Enter}');
  await vi.waitFor(() => {
    expect(port().interrupted()).not.toBe('paused');
  }, WAIT);
  await userEvent.keyboard('{Escape}');
  await vi.waitFor(() => {
    expect(document.querySelector('dialog')).toBeNull();
  }, WAIT);
});

/** 按钮和地牢里别的部件、开着的窗口外框都不重叠。 */
function expectClear(what: string): void {
  const button = pauseButton().getBoundingClientRect();
  expect(button.width, what).toBeGreaterThan(0);
  expect(button.left, what).toBeGreaterThanOrEqual(0);
  expect(button.right, what).toBeLessThanOrEqual(window.innerWidth);
  const others = document.querySelectorAll(
    '.pd-status button, .pd-busy, .pd-buff, .pd-tag, .pd-tool, .pd-quickslot, .pd-window-frame, .pd-trial-marker',
  );
  for (const other of others) {
    const rect = other.getBoundingClientRect();
    const apart =
      rect.width === 0 ||
      rect.height === 0 ||
      rect.right <= button.left ||
      rect.left >= button.right ||
      rect.bottom <= button.top ||
      rect.top >= button.bottom;
    expect(apart, `${what}：和 ${other.className} 重叠`).toBe(true);
  }
  const center = document.elementFromPoint(
    button.left + button.width / 2,
    button.top + button.height / 2,
  );
  expect(center?.closest('.pd-pause'), `${what}：中心被别的东西盖住`).not.toBeNull();
}

test('窄屏、横屏、宽屏和从右往左时按钮不挡别的部件，窗口开着时也能点', async () => {
  const sizes = [
    { width: 320, height: 568, density: 2 },
    { width: 844, height: 390, density: 2 },
    { width: 1280, height: 720, density: 1 },
  ];
  for (const size of sizes) {
    for (const dir of ['ltr', 'rtl']) {
      await setViewport(size);
      document.documentElement.dir = dir;
      const name = `${size.width}×${size.height} ${dir}`;
      await vi.waitFor(() => {
        expectClear(name);
      }, WAIT);
      const left = pauseButton().getBoundingClientRect().left;
      expect(left < window.innerWidth / 2, name).toBe(dir === 'ltr');
      // 游戏菜单窗口。
      await userEvent.keyboard('{Escape}');
      await vi.waitFor(() => get('dialog[open] .pd-window-frame'), WAIT);
      await vi.waitFor(() => {
        expectClear(`${name} 开着菜单`);
      }, WAIT);
      await clickPause();
      await vi.waitFor(() => {
        expect(port().interrupted()).toBe('paused');
      }, WAIT);
      await clickPause();
      await vi.waitFor(() => {
        expect(port().interrupted()).not.toBe('paused');
      }, WAIT);
      expect(document.querySelector('dialog[open]')).not.toBeNull();
      await userEvent.keyboard('{Escape}');
      await vi.waitFor(() => {
        expect(document.querySelector('dialog')).toBeNull();
      }, WAIT);
      // 背包是最宽的窗口。
      await click('.pd-inventory');
      await vi.waitFor(() => get('dialog[open] .pd-window-frame'), WAIT);
      await vi.waitFor(() => {
        expectClear(`${name} 开着背包`);
      }, WAIT);
      await userEvent.keyboard('{Escape}');
      await vi.waitFor(() => {
        expect(document.querySelector('dialog')).toBeNull();
      }, WAIT);
    }
  }
  document.documentElement.dir = 'ltr';
}, 120_000);
