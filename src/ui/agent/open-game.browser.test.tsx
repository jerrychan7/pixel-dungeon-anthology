// 测试局里用页面函数开新局和读档：从标题页开始，走真实的页面切换和地牢画面。

import { page, userEvent } from 'vitest/browser';
import { afterAll, beforeAll, expect, test, vi } from 'vitest';
import type { ActResult, LookResult, MenuView } from '@agent/types';
import { setViewport } from '../testing/set-viewport';

const WAIT = { timeout: 20_000, interval: 50 };
const STARTUP = { timeout: 120_000, interval: 200 };
const original = location.href;
// 页面上登记着的 visibilitychange 监听
const listening = new Set<EventListenerOrEventListenerObject>();

beforeAll(async () => {
  const add = document.addEventListener.bind(document);
  const remove = document.removeEventListener.bind(document);
  vi.spyOn(document, 'addEventListener').mockImplementation((type, listener, options) => {
    if (type === 'visibilitychange') {
      listening.add(listener);
    }
    add(type, listener, options);
  });
  vi.spyOn(document, 'removeEventListener').mockImplementation((type, listener, options) => {
    if (type === 'visibilitychange') {
      listening.delete(listener);
    }
    remove(type, listener, options);
  });
  const url = new URL(original);
  url.searchParams.set('webmcp', 'trial');
  url.searchParams.set('seed', '1');
  history.replaceState(history.state, '', url);
  await setViewport({ width: 390, height: 844, density: 2 });
  const root = document.createElement('div');
  root.id = 'app';
  document.body.append(root);
  await import('../main');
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

async function menu(): Promise<MenuView> {
  const seen: LookResult = await api().look();
  if (seen.view !== 'menu') {
    throw new Error(`看到的是 ${seen.view}`);
  }
  return seen;
}

async function rev(): Promise<number> {
  const seen = await api().look();
  if (seen.view === 'menu') {
    return seen.rev;
  }
  if (seen.view !== 'status') {
    throw new Error(`看到的是 ${seen.view}`);
  }
  return seen.status.rev;
}

const act = async (...commands: string[]): Promise<ActResult> =>
  api().act({ rev: await rev(), do: commands });

const hero = async () => (await import('@logic/Dungeon')).Dungeon.hero;

const storyClosed = () =>
  vi.waitFor(async () => {
    expect(document.querySelector('dialog')).toBeNull();
  }, WAIT);

test('标题页上就有页面函数，看得到各职业的存档', { timeout: 150_000 }, async () => {
  await vi.waitFor(async () => {
    expect((await menu()).page).toBe('title');
  }, STARTUP);
  expect((await menu()).classes.map((one) => [one.heroClass, one.saved, one.locked])).toEqual([
    ['WARRIOR', null, false],
    ['MAGE', null, false],
    ['ROGUE', null, false],
    ['HUNTRESS', null, true],
  ]);
  expect((await act('wait')).rejected).toBe('invalid');
  expect((await act('new huntress')).message).toContain('locked');
  expect((await act('continue mage')).message).toContain('no saved mage');
});

test('从标题页开新局，跳过介绍页，故事窗口自己关掉', async () => {
  const opened = await act('new warrior', 'wait');
  expect(opened.rejected).toBeUndefined();
  expect(opened.stop).toBeNull();
  expect(opened.status?.depth).toBe(1);
  expect(opened.turns).toBe(1);
  expect(opened.map).toBeDefined();
  await storyClosed();
  expect((await hero()).heroClass).toBe('WARRIOR');
});

test('玩到一半开别的职业不丢进度；没写 replace 不覆盖', async () => {
  const waited = await act('wait 5');
  expect(waited.turns).toBe(5);
  const pos = waited.status?.pos;

  const refused = await act('new warrior');
  expect(refused.rejected).toBe('invalid');
  expect(refused.message).toContain('depth 1, level 1');
  expect(refused.status?.pos).toEqual(pos);

  const mage = await act('new mage');
  expect(mage.rejected).toBeUndefined();
  expect(mage.stop).toBeNull();
  await storyClosed();
  expect((await hero()).heroClass).toBe('MAGE');

  const { Statistics } = await import('@logic/Statistics');
  const back = await act('continue warrior');
  expect(back.rejected).toBeUndefined();
  expect(back.stop).toBeNull();
  expect(back.status?.pos).toEqual(pos);
  expect((await hero()).heroClass).toBe('WARRIOR');
  expect(Statistics.duration).toBeGreaterThanOrEqual(5);

  const again = await act('new warrior replace');
  expect(again.rejected).toBeUndefined();
  expect(again.stop).toBeNull();
  await storyClosed();
  expect(Statistics.duration).toBe(0);
});

test('连续开几局只剩一套监听', async () => {
  const count = listening.size;
  const { GLog } = await import('@logic/GLog');
  const logged = vi.spyOn(GLog.update, 'add');
  const removed = vi.spyOn(GLog.update, 'remove');
  for (const heroClass of ['rogue', 'mage replace', 'warrior replace']) {
    const result = await act(`new ${heroClass}`);
    expect(result.rejected).toBeUndefined();
    expect(result.stop).toBeNull();
    // 新的一局只说一次欢迎语，说明日志没有重复登记的监听
    expect(new Set(result.log).size).toBe(result.log.length);
  }
  await storyClosed();
  expect(listening.size).toBe(count);
  // 只有界面的日志窗口每层重新登记
  expect(logged.mock.calls.length).toBe(removed.mock.calls.length);
  expect(document.querySelectorAll('canvas.game-canvas')).toHaveLength(1);
});

/** 页面函数先等代码载入，让出一个任务以后命令才开始执行。 */
const started = () => new Promise((resolve) => setTimeout(resolve, 0));

test('进地牢途中中止就停下，地牢照样进完；切后台不停', async () => {
  const controller = new AbortController();
  const aborting = api().act(
    { rev: await rev(), do: ['continue rogue'] },
    { signal: controller.signal },
  );
  await started();
  controller.abort();
  const aborted = await aborting;
  expect(aborted.stop?.reason).toBe('aborted');
  expect(aborted.menu?.page).toBe('loading');
  await vi.waitFor(async () => {
    expect((await api().look()).view).toBe('status');
  }, WAIT);

  const hidden = vi.spyOn(document, 'visibilityState', 'get');
  const hiding = api().act({ rev: await rev(), do: ['continue mage'] });
  await started();
  hidden.mockReturnValue('hidden');
  // 浏览器切后台时发的事件
  document.dispatchEvent(new Event('visibilitychange'));
  expect((await hiding).stop).toBeNull();
  hidden.mockRestore();
  document.dispatchEvent(new Event('visibilitychange'));
  await vi.waitFor(async () => {
    expect((await api().look()).view).toBe('status');
  }, WAIT);
  expect((await act('wait')).turns).toBe(1);
});

const found = (selector: string): Promise<HTMLElement> =>
  vi.waitFor(async () => {
    const element = document.querySelector<HTMLElement>(selector);
    if (element === null) {
      throw new Error(`页面上没有 ${selector}`);
    }
    return element;
  }, WAIT);

const mainMenuButton = (): Promise<HTMLButtonElement> =>
  vi.waitFor(async () => {
    const button = [...document.querySelectorAll<HTMLButtonElement>('dialog[open] button')].find(
      (one) => one.textContent.includes('Main Menu'),
    );
    if (button === undefined) {
      throw new Error('没有回主菜单的按钮');
    }
    return button;
  }, WAIT);

async function toMainMenu(): Promise<void> {
  await userEvent.keyboard('{Escape}');
  await userEvent.click(page.elementLocator(await mainMenuButton()));
}

test('执行途中玩家自己回主菜单，执行停下，之后能读档', async () => {
  // 先停住画面帧，act 就停在第一步上，点菜单用多久都不会让它先做完。
  const { Game } = await import('@platform/Game');
  const held = vi.spyOn(Game.prototype, 'onDrawFrame').mockImplementation(() => {});
  let done = false;
  const resting = api()
    .act({ rev: await rev(), do: ['wait 100'] })
    .finally(() => {
      done = true;
    });
  await userEvent.click(page.elementLocator(await found('.pd-menu')));
  const button = await mainMenuButton();
  expect(done).toBe(false);
  await userEvent.click(page.elementLocator(button));
  const result = await resting;
  held.mockRestore();
  expect(['ended', 'human']).toContain(result.stop?.reason);
  await vi.waitFor(async () => {
    expect((await menu()).page).toBe('title');
  }, WAIT);
  expect((await act('continue mage')).status?.depth).toBe(1);
});

test('脚本在两次 act 之间时玩家回主菜单，整段停下', async () => {
  const before = await rev();
  const running = api().run({
    code: 'await act(["wait"]); await new Promise((r) => setTimeout(r, 50000)); await act(["wait"]);',
  });
  await vi.waitFor(async () => {
    expect(await rev()).toBeGreaterThan(before);
  }, WAIT);
  await toMainMenu();
  const result = await running;
  expect(result.error?.message).toBe('human');
  expect(result.commands).toBe(1);
  await vi.waitFor(async () => {
    expect((await menu()).page).toBe('title');
  }, WAIT);
  expect((await act('continue mage')).status?.depth).toBe(1);
});

test('死亡以后直接开新局', async () => {
  const dying = await hero();
  dying.HP = 0;
  dying.die(null);
  await vi.waitFor(async () => {
    expect((await hero()).isAlive()).toBe(false);
  }, WAIT);
  const result = await act('new mage');
  expect(result.rejected).toBeUndefined();
  expect(result.stop).toBeNull();
  expect(result.status?.hp).toBeGreaterThan(0);
  await storyClosed();
});

async function click(selector: string): Promise<void> {
  const element = await vi.waitFor(async () => {
    const found = document.querySelector<HTMLElement>(selector);
    if (found === null) {
      throw new Error(`页面上没有 ${selector}`);
    }
    return found;
  }, WAIT);
  await userEvent.click(page.elementLocator(element));
}

test('选职业页上也能开局', async () => {
  await toMainMenu();
  await click('.pd-dashboard-item');
  await vi.waitFor(async () => {
    expect((await menu()).page).toBe('start');
  }, WAIT);
  expect((await act('new rogue replace')).status?.depth).toBe(1);
  await storyClosed();
  expect((await hero()).heroClass).toBe('ROGUE');
});

test('排行榜上要真人', async () => {
  await toMainMenu();
  await vi.waitFor(async () => {
    expect(document.querySelectorAll('.pd-dashboard-item').length).toBeGreaterThan(1);
  }, WAIT);
  const items = document.querySelectorAll<HTMLElement>('.pd-dashboard-item');
  await userEvent.click(page.elementLocator(items[1] ?? document.body));
  await vi.waitFor(async () => {
    expect((await menu()).page).toBe('other');
  }, WAIT);
  expect((await act('new mage replace')).message).toBe('needs player');
});
