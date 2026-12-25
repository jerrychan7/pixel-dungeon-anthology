// 地牢里玩着的时候别处写进了新版本的存档：下一次写存档时整个页面换成要玩家刷新的窗口，开着的游戏
// 窗口收起，存档原样。新写的。数据库和锁换成内存里的假实现。

import { page, userEvent } from 'vitest/browser';
import { afterAll, beforeAll, expect, test, vi } from 'vitest';
import { SAVE_FORMAT_VERSION } from '@platform/SaveStorage';
import { FakeLocks, FakeServer } from '@platform/testing/saves';
import { setViewport } from './testing/set-viewport';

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
  await import('./main');
  // 开发服务器第一次给语言清单时要收齐全部语言的词条，要十几秒，机器忙时更久。
}, 120_000);

afterAll(() => {
  vi.restoreAllMocks();
});

const WAIT = { timeout: 15_000, interval: 50 };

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

test('进地牢以后别处写进新版本存档，再存档时只剩要玩家刷新的窗口', async () => {
  await click('.pd-dashboard-item');
  await click('.pd-start-actions button');
  await vi.waitFor(() => get('dialog[open] .pd-story'), WAIT);
  // 故事窗口刚出现时不理输入。
  await vi.waitFor(async () => {
    await userEvent.keyboard('{Escape}');
    expect(document.querySelector('dialog')).toBeNull();
    get('.pd-hud');
  }, WAIT);
  // 开着一个游戏窗口。
  await userEvent.keyboard('{Escape}');
  await vi.waitFor(() => get('dialog[open] .pd-window-frame'), WAIT);

  server.rows.set('badges.dat', `{"saveFormat":${SAVE_FORMAT_VERSION + 1}}`);
  server.meta.set('writer', { session: 'other', seq: 1 });
  const before = [...server.rows];
  const { music } = await import('./audio');
  await vi.waitFor(() => {
    expect(music.isPlaying()).toBe(true);
  }, WAIT);
  const { GameInput } = await import('@logic/GameInput');
  GameInput.save();
  await vi.waitFor(() => get('.pd-newer[open]'), WAIT);

  const dialogs = document.querySelectorAll('dialog');
  expect(dialogs).toHaveLength(1);
  expect(dialogs[0]?.matches('.pd-newer:modal')).toBe(true);
  expect(document.activeElement).toBe(get('.pd-newer button'));
  for (const selector of ['.pd-hud', 'canvas.game-canvas', '.pd-title-page', '.pd-window']) {
    expect(document.querySelector(selector), selector).toBeNull();
  }
  await userEvent.keyboard('{Escape}{Escape}i.');
  expect(document.querySelectorAll('dialog')).toHaveLength(1);
  expect(get('.pd-newer').matches(':modal')).toBe(true);

  expect(music.isPlaying()).toBe(false);

  // 离开页面时也不写，由 save-newer.test.ts 查：这里发 pagehide 会把测试页面刷新掉。
  expect([...server.rows]).toEqual(before);
  expect(locks.released).toBe(1);
});
