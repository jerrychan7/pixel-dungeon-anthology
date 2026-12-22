// 覆盖：[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#WIDTH,HEIGHT,LENGTH,NEIGHBOURS4,NEIGHBOURS8,NEIGHBOURS9,fieldOfView,passable,losBlocking,flamable,secret,solid,avoid,water,pit,discoverable,distance,adjacent)。

import { resetAll } from '@logic/reset';
import { expect, test } from 'vitest';
import { LevelGrid, writableGrid } from './LevelGrid';

test('地图是 32 乘 32', () => {
  expect([LevelGrid.WIDTH, LevelGrid.HEIGHT, LevelGrid.LENGTH]).toEqual([32, 32, 1024]);
});

test('相邻格子的次序和原版一样', () => {
  expect(LevelGrid.NEIGHBOURS4).toEqual([-32, 1, 32, -1]);
  expect(LevelGrid.NEIGHBOURS8).toEqual([1, -1, 32, -32, 33, -31, 31, -33]);
  expect(LevelGrid.NEIGHBOURS9).toEqual([0, 1, -1, 32, -32, 33, -31, 31, -33]);
});

test('每种标志各有一个数组，开始时全是假，改了可写的版本就能读到，重置以后又全是假', () => {
  const names = [
    'fieldOfView',
    'passable',
    'losBlocking',
    'flamable',
    'secret',
    'solid',
    'avoid',
    'water',
    'pit',
    'discoverable',
  ] as const;
  const allFalse = Array.from({ length: 1024 }, () => false);
  for (const name of names) {
    expect(LevelGrid[name]).toEqual(allFalse);
  }
  for (const [i, name] of names.entries()) {
    writableGrid[name][i] = true;
  }
  for (const [i, name] of names.entries()) {
    expect(LevelGrid[name].indexOf(true)).toBe(i);
    expect(LevelGrid[name].lastIndexOf(true)).toBe(i);
  }
  resetAll();
  for (const name of names) {
    expect(LevelGrid[name]).toEqual(allFalse);
  }
});

test('距离取横向和纵向里大的那个', () => {
  const cell = (x: number, y: number) => x + y * 32;
  expect(LevelGrid.distance(cell(5, 5), cell(5, 5))).toBe(0);
  expect(LevelGrid.distance(cell(5, 5), cell(6, 6))).toBe(1);
  expect(LevelGrid.distance(cell(2, 9), cell(8, 5))).toBe(6);
  expect(LevelGrid.distance(cell(8, 5), cell(6, 15))).toBe(10);
  // 编号只差 1，但在一行的两头。
  expect(LevelGrid.distance(31, 32)).toBe(31);
});

test('八个方向都相邻，自己和隔一格的不相邻', () => {
  const center = 5 + 5 * 32;
  for (const step of LevelGrid.NEIGHBOURS8) {
    expect(LevelGrid.adjacent(center, center + step)).toBe(true);
  }
  for (const step of [0, 2, -2, 30, 34, 64, -64]) {
    expect(LevelGrid.adjacent(center, center + step)).toBe(false);
  }
});

test('一行的最后一格和下一行的第一格也算相邻，和原版一样', () => {
  expect(LevelGrid.adjacent(31, 32)).toBe(true);
  expect(LevelGrid.adjacent(0, 31)).toBe(true);
});
