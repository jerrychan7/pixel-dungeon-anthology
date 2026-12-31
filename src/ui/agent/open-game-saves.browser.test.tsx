// 普通局的存档上开新局和读档：没写 replace 绝不覆盖。数据库和锁换成内存里的假实现，
// 接 AI 的开关在这里强行打开，其余是真的应用。

import { afterAll, beforeAll, expect, test, vi } from 'vitest';
import type { ActResult } from '@agent/types';
import { FakeLocks, FakeServer } from '@platform/testing/saves';
import { setViewport } from '../testing/set-viewport';

vi.mock('./host', async () => {
  const { createAgentHost } = await import('./bridge');
  return { agentHost: createAgentHost(), watchAgentSettings: () => {} };
});

const STARTUP = { timeout: 120_000, interval: 200 };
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

async function act(...commands: string[]): Promise<ActResult> {
  const api = window.pdAgent;
  if (api === undefined) {
    throw new Error('没有 window.pdAgent');
  }
  const seen = await api.look();
  if (seen.view !== 'menu' && seen.view !== 'status') {
    throw new Error(`看到的是 ${seen.view}`);
  }
  return api.act({ rev: seen.view === 'menu' ? seen.rev : seen.status.rev, do: commands });
}

async function savedGame() {
  const { files } = await import('@logic/outside');
  const { DungeonSaves } = await import('@logic/DungeonSaves');
  return JSON.stringify(files.read(DungeonSaves.gameFile('WARRIOR')));
}

test('没写 replace 时存档原样不动，写了才覆盖', { timeout: 200_000 }, async () => {
  await vi.waitFor(async () => {
    expect(await window.pdAgent?.look()).toMatchObject({ view: 'menu', page: 'title' });
  }, STARTUP);
  const first = await act('new warrior', 'wait 5');
  expect(first.rejected).toBeUndefined();
  expect(first.stop).toBeNull();
  // 开别的职业时原来那一局先存下来。
  expect((await act('new mage')).status?.depth).toBe(1);
  const saved = await savedGame();

  const refused = await act('new warrior');
  expect(refused.rejected).toBe('invalid');
  expect(refused.message).toContain('has a saved game');
  expect(await savedGame()).toBe(saved);

  const loaded = await act('continue warrior');
  expect(loaded.status?.pos).toEqual(first.status?.pos);
  expect((await act('new warrior')).rejected).toBe('invalid');

  const replaced = await act('new warrior replace');
  expect(replaced.status?.depth).toBe(1);
  const { Statistics } = await import('@logic/Statistics');
  expect(Statistics.duration).toBe(0);
});
