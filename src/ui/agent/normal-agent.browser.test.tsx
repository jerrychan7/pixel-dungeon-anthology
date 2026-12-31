// 普通局默认开放给 AI：有 window.pdAgent，但第一次调用以前不造 agent，界面和以前一样；
// 设置里关掉以后什么也不剩。
// 数据库和锁换成内存里的假实现。

import { page, userEvent } from 'vitest/browser';
import { afterAll, beforeAll, expect, test, vi } from 'vitest';
import { Dungeon } from '@logic/Dungeon';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { ask } from '@logic/questions';
import { FakeLocks, FakeServer } from '@platform/testing/saves';
import { setViewport } from '../testing/set-viewport';
import { t as windowText } from '../windows/i18n';
import { setToolsAllowed } from './allowed';

const fake = vi.hoisted(() => ({ created: 0 }));
vi.mock('@agent', async (original) => {
  const real = await original<typeof import('@agent')>();
  return {
    ...real,
    createAgent: (...args: Parameters<typeof real.createAgent>) => {
      fake.created += 1;
      return real.createAgent(...args);
    },
  };
});

const server = new FakeServer();
const locks = new FakeLocks();

beforeAll(async () => {
  // 假数据库只做应用用到的那几个方法。
  // oxlint-disable-next-line eslint-js/no-restricted-syntax, typescript/no-unsafe-type-assertion
  vi.spyOn(window, 'indexedDB', 'get').mockReturnValue(server as unknown as IDBFactory);
  vi.spyOn(navigator.locks, 'request').mockImplementation(async (...args: unknown[]) => {
    const callback = args.at(-1);
    await locks.request(String(args[0]), { ifAvailable: true }, async (lock) => {
      if (typeof callback === 'function') {
        await Reflect.apply(callback, undefined, [lock]);
      }
      return undefined;
    });
  });
  await setViewport({ width: 390, height: 844, density: 2 });
  const root = document.createElement('div');
  root.id = 'app';
  document.body.append(root);
  await import('../main');
}, 120_000);

afterAll(() => {
  vi.restoreAllMocks();
});

const WAIT = { timeout: 20_000, interval: 50 };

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

/**
 * 地图是随机的，所以先把英雄上面那一格改成指定的地形，再打开「查看」点它，开出一个没有按钮的
 * 说明窗口。第一层的入口房间里不放物品和怪物，这一格只剩地形。
 */
async function examineAbove(terrain: number): Promise<HTMLElement> {
  Dungeon.level.set(Dungeon.hero.pos - LevelGrid.WIDTH, terrain);
  await userEvent.click(
    page.elementLocator(document.querySelectorAll('.pd-tool')[2] ?? get('.no')),
  );
  await userEvent.click(page.elementLocator(get('canvas.game-canvas')), {
    position: { x: 195, y: 380 },
  });
  await vi.waitFor(() => get('dialog[open] .pd-window-frame'), WAIT);
  return get('dialog[open]');
}

async function closeWindow(): Promise<void> {
  await userEvent.keyboard('{Escape}');
  await vi.waitFor(async () => {
    expect(document.querySelector('dialog')).toBeNull();
  }, WAIT);
}

test('普通局第一次调用以前不造 agent，没有暂停按钮，窗口的样子不变', async () => {
  await click('.pd-dashboard-item');
  await click('.pd-start-actions button');
  await vi.waitFor(() => get('dialog[open] .pd-story'), WAIT);
  await vi.waitFor(async () => {
    await userEvent.keyboard('{Escape}');
    expect(document.querySelector('dialog')).toBeNull();
    get('.pd-hud');
  }, WAIT);
  // 普通地面在 wiki 里没有条目，窗口里没有链接。
  const dialog = await examineAbove(Terrain.EMPTY);
  // 窗口还是在整个屏幕上居中，没有为暂停按钮让位置。
  const style = getComputedStyle(dialog);
  expect(style.maxHeight).toBe(`${window.innerHeight}px`);
  const rect = dialog.getBoundingClientRect();
  expect(Math.abs(rect.top - (window.innerHeight - rect.bottom))).toBeLessThan(2);
  // 焦点由浏览器给窗口本身，回车什么也不做，返回键关掉。
  expect(document.activeElement).toBe(dialog);
  expect(dialog.hasAttribute('tabindex')).toBe(false);
  await userEvent.keyboard('{Enter}');
  expect(get('dialog[open]')).toBe(dialog);
  await closeWindow();
  // 高草在 wiki 里有条目：窗口右上角有链接，焦点给标题，刚打开时按回车不会打开 wiki。
  const linked = await examineAbove(Terrain.HIGH_GRASS);
  expect(linked.querySelector('a.pd-wiki-corner')).not.toBeNull();
  expect(document.activeElement).toBe(linked.querySelector('h2.pd-title'));
  await closeWindow();
  await userEvent.keyboard('{Escape}');
  await vi.waitFor(() => get('dialog[open] .pd-window-frame'), WAIT);
  // 上一下返回键开出来的游戏菜单。
  expect(fake.created).toBe(0);
  expect('pdAgent' in window).toBe(true);
  expect(document.querySelector('.pd-pause, .pd-trial-marker, .pd-trial-notice')).toBeNull();
});

/** 页面函数先等代码载入，让出一个任务以后命令才开始执行。 */
const started = () => new Promise((resolve) => setTimeout(resolve, 0));

const api = () => {
  const found = window.pdAgent;
  if (found === undefined) {
    throw new Error('没有 window.pdAgent');
  }
  return found;
};

/** 游戏菜单开着时，进设置点一下 AI 的开关，再关掉窗口。 */
async function toggleInSettings(): Promise<void> {
  const named = (selector: string, name: string) =>
    vi.waitFor(async () => {
      const found = [...document.querySelectorAll<HTMLElement>(selector)].find(
        (one) => one.textContent === name,
      );
      if (found === undefined) {
        throw new Error(`没有 ${name}`);
      }
      return found;
    }, WAIT);
  await userEvent.click(
    page.elementLocator(await named('dialog[open] button', windowText('WndGame.settings'))),
  );
  await userEvent.click(
    page.elementLocator(await named('dialog[open] label', windowText('WndSettings.agent'))),
  );
  await vi.waitFor(async () => {
    await userEvent.keyboard('{Escape}');
    expect(document.querySelector('dialog')).toBeNull();
  }, WAIT);
}

test('开着游戏菜单时第一次调用，接上正在进行的局；AI 动过游戏以后出现暂停按钮', async () => {
  // 第一次调用以前提出、还没回答的问题（例如护身符复活）要能看到，并且挡住开新局。
  await userEvent.keyboard('{Escape}');
  await vi.waitFor(async () => {
    expect(document.querySelector('dialog')).toBeNull();
  }, WAIT);
  const answers: unknown[] = [];
  ask(
    {
      kind: 'dialog',
      icon: null,
      title: '',
      text: 'Revive?',
      options: [{ label: 'Yes', enabled: true }],
      closable: false,
    },
    (answer) => answers.push(answer),
  );
  await vi.waitFor(() => get('dialog[open] .pd-window-frame'), WAIT);
  const asked = await api().look();
  if (asked.view !== 'status') {
    throw new Error(`看到的是 ${asked.view}`);
  }
  expect(asked.question).not.toBeNull();
  const refused = await api().act({ rev: asked.status.rev, do: ['new warrior replace'] });
  expect(refused.rejected).toBe('invalid');
  expect(refused.message).toContain('question');
  expect(answers).toEqual([]);
  const chosen = await api().act({ rev: refused.status?.rev, do: ['choose 1'] });
  expect(chosen.rejected).toBeUndefined();
  expect(answers).toHaveLength(1);
  await vi.waitFor(async () => {
    expect(document.querySelector('dialog')).toBeNull();
  }, WAIT);
  await userEvent.keyboard('{Escape}');
  await vi.waitFor(() => get('dialog[open] .pd-window-frame'), WAIT);
  const seen = await api().look();
  if (seen.view !== 'status') {
    throw new Error(`看到的是 ${seen.view}`);
  }
  expect(fake.created).toBe(1);
  expect(seen.status).toMatchObject({ depth: 1, hp: 20 });
  // 玩家开着游戏菜单时 act 不执行，菜单也不收掉；脚本一起停下。
  const menu = get('dialog[open]');
  const busy = await api().act({ rev: seen.status.rev, do: ['wait'] });
  expect(busy).toMatchObject({ rejected: 'busy', message: 'the player has a menu open' });
  const script = await api().run({ code: 'for (;;) { await act(["wait"]); }' });
  expect(script.error?.message).toBe('the player has a menu open');
  expect(document.querySelector('dialog[open]')).toBe(menu);
  await closeWindow();
  const fresh = await api().look();
  if (fresh.view !== 'status') {
    throw new Error(`看到的是 ${fresh.view}`);
  }
  const waited = await api().act({ rev: fresh.status.rev, do: ['wait 3'] });
  expect(waited.turns).toBe(3);
  await vi.waitFor(() => get('.pd-pause'), WAIT);
});

test('开关关掉以后没有残留，正在执行的 act 停下；打开以后立刻能用', async () => {
  const seen = await api().look();
  if (seen.view !== 'status') {
    throw new Error(`看到的是 ${seen.view}`);
  }
  const old = api();
  await userEvent.keyboard('{Escape}');
  await vi.waitFor(() => get('dialog[open] .pd-window-frame'), WAIT);
  await toggleInSettings();
  expect('pdAgent' in window).toBe(false);
  expect(document.querySelector('.pd-pause, iframe')).toBeNull();
  await expect(old.look()).rejects.toThrow('turned AI access off');

  await userEvent.keyboard('{Escape}');
  await vi.waitFor(() => get('dialog[open] .pd-window-frame'), WAIT);
  await toggleInSettings();
  const again = await api().look();
  expect(again.view).toBe('status');
  expect(fake.created).toBe(2);

  // 正在执行时关掉。
  if (again.view !== 'status') {
    return;
  }
  const running = api().act({ rev: again.status.rev, do: ['wait 100'] });
  await started();
  setToolsAllowed(false);
  const stopped = await running;
  expect(stopped).toMatchObject({ stop: { reason: 'aborted' } });
  expect('pdAgent' in window).toBe(false);
  setToolsAllowed(true);
  expect((await api().look()).view).toBe('status');
});

test('别的标签页改了开关，这一页跟着变', () => {
  // 别的标签页写进 localStorage 以后，浏览器给这一页发 storage 事件。
  const fromOtherTab = (value: string): void => {
    localStorage.setItem('pixel-dungeon-anthology:original:agent', value);
    window.dispatchEvent(new StorageEvent('storage'));
  };
  fromOtherTab('false');
  expect('pdAgent' in window).toBe(false);
  fromOtherTab('true');
  expect('pdAgent' in window).toBe(true);
});
