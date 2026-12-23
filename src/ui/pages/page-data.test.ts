import type { RankingView } from '@logic/GameInput';
import type { ItemRef } from '@logic/GameEvent';
import { expect, test } from 'vitest';
import { badgeGrid, lightSpecks, nextSparkDelay, rankingItemRows, statGroups } from './page-data';

test('徽章方阵按页面大小分行列', () => {
  expect(badgeGrid(135, 240)).toEqual({ columns: 4, rows: 7, size: 29 });
  expect(badgeGrid(240, 160)).toEqual({ columns: 7, rows: 4, size: 32 });
});

test('星光的间隔平均十秒', () => {
  expect(nextSparkDelay(0)).toBeCloseTo(0);
  expect(nextSparkDelay(1 - 1 / Math.E)).toBeCloseTo(10);
});

const refs = (n: number): ItemRef[] => Array.from({ length: n }, (_, i) => i);

test('装备四件并且快捷栏两件时，快捷栏的并排放', () => {
  expect(rankingItemRows(refs(4), refs(2)).compact).toHaveLength(2);
  expect(rankingItemRows(refs(4), refs(1))).toMatchObject({ compact: [] });
  expect(rankingItemRows(refs(3), refs(2)).labelled).toHaveLength(5);
});

test('时长不是数字时写 0', () => {
  const view: RankingView = {
    heroClass: 'MAGE',
    tier: 1,
    className: 'mage',
    level: 1,
    challenges: 0,
    strength: 10,
    health: 20,
    duration: Number.NaN,
    depth: 1,
    enemiesSlain: 0,
    goldCollected: 0,
    foodEaten: 0,
    potionsCooked: 0,
    ankhsUsed: 0,
    equipment: [],
    quickslots: [],
    badges: [],
  };
  expect(statGroups(view)[1]).toEqual([{ label: 'Game Duration', value: 0 }]);
});

test('光点在头像里面，一个接一个出现', () => {
  const specks = lightSpecks(24, 28, () => 0.999);
  expect(specks).toHaveLength(7);
  expect(specks.every((s) => s.x < 24 && s.y < 28)).toBe(true);
  expect(specks[6]?.delay).toBeCloseTo(0.3);
});
