// 开局前的检查：不能因为记下的摘要说没有存档就盖掉它。规则和存档用真的。

import { beforeAll, expect, test } from 'vitest';
import { menuView } from '@agent/menu';
import { GameQueries } from '@logic/GameQueries';
import { GamesInProgress } from '@logic/GamesInProgress';
import { SaveStorage } from '@platform/SaveStorage';
import { prepareLogic } from '../prepare-logic';
import { planOpen } from './open-game';

const fresh = { kind: 'new', heroClass: 'WARRIOR', replace: false } as const;
const save = '{"depth":7,"challenges":0,"hero":{"lvl":9},"saveFormat":1}';
const files = new SaveStorage({
  loadAll: () =>
    Promise.resolve(
      new Map([
        ['warrior.dat', save],
        ['mage.dat', '{坏的'],
      ]),
    ),
  commit: () => Promise.resolve(),
  leave: () => {},
});

beforeAll(async () => {
  // 存档打开以前：menuView 不查；planOpen 查不了就拒绝，查过也不影响以后。
  expect(menuView('other', 1, false).classes).toEqual([]);
  expect(planOpen(fresh, null, 0)).toHaveProperty('refused');
  expect(GameQueries.savedGame('WARRIOR')).toBeNull();
  await files.loadAll();
  prepareLogic(files);
});

test('存档打开以后清掉打开以前记下的「没有存档」', () => {
  expect(GameQueries.savedGame('WARRIOR')).toMatchObject({ depth: 7, level: 9 });
});

test('没写 replace 时直接读游戏文件，记下的摘要错了也拒绝', () => {
  GamesInProgress.delete('WARRIOR');
  expect(planOpen(fresh, null, 0)).toHaveProperty(
    'refused',
    expect.stringContaining('depth 7, level 9'),
  );
});

test('坏存档标 damaged，new 和 continue 的拒绝都说读不出来', () => {
  const mage = menuView('title', 1, true).classes.find((one) => one.heroClass === 'MAGE');
  expect(mage).toMatchObject({ saved: null, damaged: true });
  for (const request of [
    { kind: 'new', heroClass: 'MAGE', replace: false },
    { kind: 'continue', heroClass: 'MAGE' },
  ] as const) {
    expect(planOpen(request, null, 0)).toHaveProperty(
      'refused',
      expect.stringContaining('cannot be read'),
    );
  }
});
