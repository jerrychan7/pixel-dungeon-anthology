// 存档在另一个标签页手里时页面停在失败页。AI 在这时看过一眼，重试以后原来的存档仍然不能被盖掉。
// 数据库和锁换成内存里的假实现，接 AI 的开关强行打开。

import { page, userEvent } from 'vitest/browser';
import { afterAll, beforeAll, expect, test, vi } from 'vitest';
import { FakeLocks, FakeServer } from '@platform/testing/saves';
import { setViewport } from '../testing/set-viewport';

vi.mock('./host', async () => {
  const { createAgentHost } = await import('./bridge');
  return { agentHost: createAgentHost(), watchAgentSettings: () => {} };
});

const WAIT = { timeout: 120_000, interval: 200 };
const server = new FakeServer();
const locks = new FakeLocks();
const save = '{"depth":7,"challenges":0,"hero":{"lvl":9},"saveFormat":1}';

beforeAll(async () => {
  server.exists = true;
  server.rows = new Map([['warrior.dat', save]]);
  // 锁在另一个标签页手里。
  locks.taken = true;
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

test('失败页上看过以后重试，new 仍然被拒绝', { timeout: 300_000 }, async () => {
  await vi.waitFor(async () => {
    expect(await window.pdAgent?.look()).toMatchObject({
      view: 'menu',
      page: 'other',
      classes: [],
    });
  }, WAIT);
  const retry = await vi.waitFor(async () => {
    const found = [...document.querySelectorAll('button')].find(
      (one) => one.hidden === false && one.textContent.includes('Retry'),
    );
    if (found === undefined) {
      throw new Error('没有重试按钮');
    }
    return found;
  }, WAIT);
  const early = await window.pdAgent?.act({ rev: 0, do: ['new warrior'] });
  expect(early?.message).toBe('needs player');

  locks.taken = false;
  await userEvent.click(page.elementLocator(retry));
  await vi.waitFor(async () => {
    expect(await window.pdAgent?.look()).toMatchObject({ view: 'menu', page: 'title' });
  }, WAIT);
  const seen = await window.pdAgent?.look();
  if (seen?.view !== 'menu') {
    throw new Error('不在标题页');
  }
  expect(seen.classes[0]?.saved).toEqual({ depth: 7, level: 9 });
  const refused = await window.pdAgent?.act({ rev: seen.rev, do: ['new warrior'] });
  expect(refused?.message).toContain('depth 7, level 9');
  expect(server.rows.get('warrior.dat')).toBe(save);
});
