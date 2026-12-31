import { expect, test } from 'vitest';
import { drawMap, LEGEND, RARE } from './map';
import { Memory } from './memory';
import { nearest } from './nearest';
import { cellAt, knownFrom } from './testing/known-fixture';
import type { MapRequest } from './types';

// 三个房间排成一行，中间两道门；英雄在最左边。
const ROOMS = ['#############', '#@.#..#""#&.#', '#..+..+..:..#', '#~~#..#..#..#', '#############'];

function draw(request: MapRequest, rows = ROOMS): readonly string[] {
  return drawMap(knownFrom(rows), new Memory(1), request).rows;
}

test('range 按穿过的门数扩散，门算近的那一侧，墙照画', () => {
  expect(draw({ range: 0 })).toEqual(['####', '#@.#', '#..+', '#~~#', '####']);
  expect(draw({ range: 1 })).toEqual(['#######', '#@.#..#', '#..+..+', '#~~#..#', '#######']);
  expect(draw({ range: 'all' })).toEqual(ROOMS);
});

test('站在门上时两侧都是 0', () => {
  expect(draw({ range: 0 }, ['#####', '#.#.#', '#.@.#', '#####'])).toEqual([
    '#####',
    '#.#.#',
    '#.@.#',
    '#####',
  ]);
});

test('steps 按走几步裁，裁到画出的格子', () => {
  const map = drawMap(knownFrom(ROOMS), new Memory(1), { range: 1, steps: 1 });
  expect(map).toMatchObject({ x0: 0, y0: 0, rows: ['####', '#@.#', '#..', '#  #'] });
});

test('少见的符号在末尾说明，没画到的不说明', () => {
  expect(drawMap(knownFrom(ROOMS), new Memory(1), { range: 'all' }).notes).toEqual(['& statue']);
  expect(drawMap(knownFrom(ROOMS), new Memory(1), { range: 0 }).notes).toEqual([]);
});

test('only 只画一类，其余地面画点，墙保留', () => {
  expect(draw({ range: 'all', only: 'flammable' })).toEqual([
    '#############',
    '#@.#..#""#&.#',
    '#..+..+..:..#',
    '#..#..#..#..#',
    '#############',
  ]);
  expect(draw({ range: 'all', only: 'unexplored' }, ['####', '#@.. ', '####'])).toEqual([
    '####',
    '#@.?',
    '####',
  ]);
});

test('nearest 给最多 3 处，走不上去的算走到旁边', () => {
  const k = knownFrom(ROOMS);
  const memory = new Memory(1);
  expect(nearest(k, memory, 'water')).toEqual([{ pos: [1, 3], steps: 2 }]);
  expect(nearest(k, memory, 'door')).toEqual([
    { pos: [3, 2], steps: 2 },
    { pos: [6, 2], steps: 5 },
  ]);
  expect(nearest(k, memory, 'trap')).toEqual([]);
  const locked = knownFrom(['#####', '#@.L#', '#####']);
  expect(nearest(locked, memory, 'door')).toEqual([{ pos: [3, 1], steps: 2 }]);
  const item = knownFrom(ROOMS, { heaps: [{ cell: cellAt(2, 2), kind: 'item', name: 'key' }] });
  expect(nearest(item, new Memory(1), 'item')).toEqual([{ pos: [2, 2], steps: 1 }]);
});

test('地图用的符号没有小写字母，小写字母只给敌人', () => {
  for (const symbol of [...Object.keys(LEGEND), ...Object.keys(RARE)]) {
    expect(symbol).not.toMatch(/[a-z]/);
  }
});

test('only 模式下走不上去的地形和告示牌保留原符号', () => {
  expect(draw({ range: 'all', only: 'door' }, ['@&=_SL^O.~'])).toEqual(['@&=_SL^O..']);
});

test('nearest 见过但走不到时给坐标，没见过才是空的', () => {
  const k = knownFrom(['######', '#@&~~#', '######']);
  expect(nearest(k, new Memory(1), 'water')).toEqual([{ pos: [3, 1], steps: null }]);
  expect(nearest(k, new Memory(1), 'trap')).toEqual([]);
});

test('nearest 不列脚下那格', () => {
  const k = knownFrom(['#####', '#@.+#', '#####'], {
    heaps: [{ cell: cellAt(1, 1), kind: 'item', name: 'key' }],
  });
  expect(nearest(k, new Memory(1), 'item')).toEqual([]);
});

test('nearest 和 only 的 unexplored 不算走过没用的出口', () => {
  const k = knownFrom(['######', '#@..m#', '######']);
  const memory = new Memory(1);
  expect(nearest(k, memory, 'unexplored')).toEqual([{ pos: [4, 1], steps: 3 }]);
  memory.observe(k);
  memory.markTried(cellAt(4, 1));
  expect(nearest(k, memory, 'unexplored')).toEqual([]);
  expect(drawMap(k, memory, { range: 'all', only: 'unexplored' }).rows).toEqual([
    '######',
    '#@...#',
    '######',
  ]);
});
