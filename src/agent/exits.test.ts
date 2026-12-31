import { expect, test } from 'vitest';
import { findExits } from './exits';
import { cellAt, knownFrom } from './testing/known-fixture';

const NONE: ReadonlySet<number> = new Set();

test('通到未知处的通道和门各是一个出口', () => {
  const k = knownFrom(['  #####', '  #...#', '...@..+', '  #...#', '  #####']);
  const { exits, more } = findExits(k, NONE);
  expect(exits.map((exit) => [exit.pos, exit.dir, exit.door])).toEqual([
    [[1, 2], 'W', false],
    [[6, 2], 'E', true],
  ]);
  expect(more).toBe(0);
});

test('只和未知格子斜着相邻的墙角不算出口', () => {
  const k = knownFrom([' ### ', '#.@.#', '#...#', ' ### ']);
  expect(findExits(k, NONE).exits).toEqual([]);
});

test('只被测绘过的格子算出口，走到过仍没揭开的不再列', () => {
  const k = knownFrom(['######', '#@..m#', '######']);
  expect(findExits(k, NONE).exits).toEqual([{ pos: [4, 1], door: false, dir: 'E', steps: 3 }]);
  expect(findExits(k, new Set([cellAt(4, 1)])).exits).toEqual([]);
});

test('最多列 4 个，其余只给个数', () => {
  // 一条横通道，每隔 4 格向上开一个通向未知处的缺口，一共 6 个。
  const k = knownFrom([
    '',
    '#.###.###.###.###.###.#',
    '#@....................#',
    '#######################',
  ]);
  const { exits, more } = findExits(k, NONE);
  expect(exits.map((exit) => exit.pos[0])).toEqual([1, 5, 9, 13]);
  expect(more).toBe(2);
});

test('door 只标代表格本身是门的出口', () => {
  // 归在一起的格子里有门，但离英雄最近的那一格是空地。
  const [exit] = findExits(knownFrom(['######', '#@..+', '######']), NONE).exits;
  expect(exit?.door).toBe(true);
  const [near] = findExits(knownFrom([' #####', '.@.+##', '######']), NONE).exits;
  expect(near?.door).toBe(false);
});
