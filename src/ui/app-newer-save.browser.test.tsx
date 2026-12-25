// 打开网页时存档是新版本写的：从入口打开整个应用，只有要玩家刷新的窗口，关不掉，进不了游戏，存档
// 原样。新写的。数据库和锁换成内存里的假实现，和同时在跑的别的应用测试互不影响。

import { page, userEvent } from 'vitest/browser';
import { afterAll, beforeAll, expect, test, vi } from 'vitest';
import { SAVE_FORMAT_VERSION } from '@platform/SaveStorage';
import { FakeLocks, FakeServer } from '@platform/testing/saves';
import { setViewport } from './testing/set-viewport';

const reload = vi.hoisted(() => vi.fn());
vi.mock('@platform/refresh', () => ({ reloadForNewVersion: reload }));

const server = new FakeServer();
const SAVE = `{"duration":3,"saveFormat":${SAVE_FORMAT_VERSION + 1}}`;
const locks = new FakeLocks();

beforeAll(async () => {
  server.exists = true;
  server.rows = new Map([['warrior.dat', SAVE]]);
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

function shownAndAlone(): void {
  const dialogs = document.querySelectorAll('dialog');
  expect(dialogs).toHaveLength(1);
  expect(dialogs[0]?.matches('.pd-newer:modal')).toBe(true);
  expect(document.activeElement).toBe(get('.pd-newer button'));
  for (const selector of ['.pd-title-page', '.pd-startup', '.pd-hud', 'canvas.game-canvas']) {
    expect(document.querySelector(selector), selector).toBeNull();
  }
}

test('启动时只出现要玩家刷新的窗口，读屏软件能读到，外框和游戏字体载好', async () => {
  await vi.waitFor(() => get('.pd-newer[open]'), WAIT);
  const dialog = get('.pd-newer');
  expect(dialog.getAttribute('role')).toBe('alertdialog');
  expect(document.getElementById(dialog.getAttribute('aria-labelledby') ?? '')?.textContent).toBe(
    'This save was written by a newer version of the game. Refresh to get the latest version. ' +
      'Your save has not been changed. If you still see this after refreshing, try again later.',
  );
  await vi.waitFor(() => {
    expect(getComputedStyle(get('.pd-newer-frame')).borderImageSource).not.toBe('none');
    expect(getComputedStyle(get('.pd-newer-text')).fontFamily).toContain('pd-font');
  }, WAIT);
  expect(dialog.querySelectorAll('button')).toHaveLength(1);
  shownAndAlone();
});

test('标题页的音乐不放', async () => {
  const { music } = await import('./audio');
  // 曲子要等短声音下载完才开始下载，多等一会儿。
  await new Promise((resolve) => {
    setTimeout(resolve, 3000);
  });
  expect(music.isPlaying()).toBe(false);
});

test('Esc、连按 Esc、点外面、Tab、游戏快捷键、脚本直接关：窗口都还在', async () => {
  for (const keys of ['{Escape}', '{Escape}{Escape}{Escape}', '{Tab}', '{Shift>}{Tab}{/Shift}']) {
    await userEvent.keyboard(keys);
    shownAndAlone();
  }
  await userEvent.keyboard('iwqz.');
  await userEvent.click(page.elementLocator(document.body), { position: { x: 5, y: 5 } });
  shownAndAlone();
  await userEvent.click(page.elementLocator(get('.pd-newer-text')));
  shownAndAlone();
  // 浏览器不认 closedby 时能不经 cancel 关掉它。
  const dialog = get('.pd-newer');
  if (!(dialog instanceof HTMLDialogElement)) {
    throw new Error('窗口不是 <dialog>');
  }
  dialog.close();
  await vi.waitFor(shownAndAlone, WAIT);
});

test('按钮调用换到新版本再刷新，只调用一次，数据库原样，锁放掉了', async () => {
  expect(reload).not.toHaveBeenCalled();
  await userEvent.keyboard('{Enter}');
  await userEvent.click(page.elementLocator(get('.pd-newer button')), { force: true });
  expect(reload).toHaveBeenCalledTimes(1);
  expect(get('.pd-newer button').getAttribute('aria-busy')).toBe('true');
  expect([...server.rows]).toEqual([['warrior.dat', SAVE]]);
  expect(locks.released).toBe(1);
  // 查新版本要等一阵，按钮下面有忙碌图标。
  expect(get('.pd-newer .pd-busy').getBoundingClientRect().height).toBeGreaterThan(0);
});
