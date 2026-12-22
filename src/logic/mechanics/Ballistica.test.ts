// 覆盖：[Ballistica.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/Ballistica.java#trace,distance,cast)。

import type { MockInstance } from 'vitest';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { Actor } from '@logic/actors/Actor';
import { Char } from '@logic/actors/Char';
import { LevelGrid, writableGrid } from '@logic/levels/LevelGrid';
import { resetAll } from '@logic/reset';
import { Ballistica } from './Ballistica';

const { WIDTH, HEIGHT } = LevelGrid;

const cell = (x: number, y: number): number => y * WIDTH + x;

// 弹道只看格子上有没有角色。
class Someone extends Char {}

let occupied: Set<number>;
let findChar: MockInstance<typeof Actor.findChar>;

// 除最外一圈以外都能走。
beforeEach(() => {
  resetAll();
  occupied = new Set();
  const someone = new Someone();
  findChar = vi
    .spyOn(Actor, 'findChar')
    .mockImplementation((pos) => (occupied.has(pos) ? someone : null));
  for (let y = 1; y < HEIGHT - 1; y++) {
    writableGrid.passable.fill(true, cell(1, y), cell(WIDTH - 1, y));
  }
});

afterEach(() => {
  vi.restoreAllMocks();
});

function wall(x: number, y: number): void {
  writableGrid.passable[cell(x, y)] = false;
  writableGrid.losBlocking[cell(x, y)] = true;
}

// 有效的那一段，写成 [列, 行]。
function trace(): number[][] {
  return Ballistica.trace
    .slice(0, Ballistica.distance)
    .map((c) => [c % WIDTH, Math.trunc(c / WIDTH)]);
}

describe('经过的格子', () => {
  test.each([
    [
      '右',
      13,
      10,
      [
        [11, 10],
        [12, 10],
        [13, 10],
      ],
    ],
    [
      '左',
      7,
      10,
      [
        [9, 10],
        [8, 10],
        [7, 10],
      ],
    ],
    [
      '下',
      10,
      13,
      [
        [10, 11],
        [10, 12],
        [10, 13],
      ],
    ],
    [
      '上',
      10,
      7,
      [
        [10, 9],
        [10, 8],
        [10, 7],
      ],
    ],
    [
      '斜着',
      13,
      13,
      [
        [11, 11],
        [12, 12],
        [13, 13],
      ],
    ],
    [
      '斜着往回',
      7,
      7,
      [
        [9, 9],
        [8, 8],
        [7, 7],
      ],
    ],
    [
      '横向为主',
      14,
      11,
      [
        [11, 10],
        [12, 11],
        [13, 11],
        [14, 11],
      ],
    ],
    [
      '横向为主，格数是奇数',
      15,
      12,
      [
        [11, 10],
        [12, 11],
        [13, 11],
        [14, 12],
        [15, 12],
      ],
    ],
    [
      '纵向为主',
      9,
      14,
      [
        [10, 11],
        [9, 12],
        [9, 13],
        [9, 14],
      ],
    ],
  ])('朝%s', (_name, x, y, path) => {
    expect(Ballistica.cast(cell(10, 10), cell(x, y), false, true)).toBe(cell(x, y));
    // 走到终点才停的，终点写两次。
    expect(trace()).toEqual([[10, 10], ...path, [x, y]]);
  });

  test('起点就是终点', () => {
    expect(Ballistica.cast(cell(5, 5), cell(5, 5), false, true)).toBe(cell(5, 5));
    expect(trace()).toEqual([
      [5, 5],
      [5, 5],
    ]);
  });

  test('起点就是终点、又不在终点停时，朝左上走到被挡住', () => {
    expect(Ballistica.cast(cell(3, 4), cell(3, 4), true, true)).toBe(cell(1, 2));
    expect(trace()).toEqual([
      [3, 4],
      [2, 3],
      [1, 2],
    ]);
  });
});

describe('magic', () => {
  test('为真时越过终点，保持同样的斜率，直到被挡住', () => {
    expect(Ballistica.cast(cell(24, 10), cell(26, 11), true, true)).toBe(cell(30, 13));
    expect(trace()).toEqual([
      [24, 10],
      [25, 11],
      [26, 11],
      [27, 12],
      [28, 12],
      [29, 13],
      [30, 13],
    ]);
  });

  test('横穿整张地图也不越界', () => {
    expect(Ballistica.cast(cell(1, 1), cell(2, 1), true, false)).toBe(cell(WIDTH - 2, 1));
    expect(Ballistica.distance).toBe(WIDTH - 2);
  });
});

describe('被挡住', () => {
  test('墙：返回前一格，墙不算有效项', () => {
    wall(13, 10);
    expect(Ballistica.cast(cell(10, 10), cell(15, 10), false, true)).toBe(cell(12, 10));
    expect(trace()).toEqual([
      [10, 10],
      [11, 10],
      [12, 10],
    ]);
  });

  test('紧挨着墙：返回起点，distance 是 1', () => {
    wall(11, 10);
    expect(Ballistica.cast(cell(10, 10), cell(15, 10), true, true)).toBe(cell(10, 10));
    expect(trace()).toEqual([[10, 10]]);
  });

  test('不能走、也不挡视线的格子，例如雕像，也在前一格停', () => {
    writableGrid.passable[cell(12, 10)] = false;
    expect(Ballistica.cast(cell(10, 10), cell(15, 10), false, true)).toBe(cell(11, 10));
  });

  test('能走但挡视线的格子，例如关着的门，停在它上面', () => {
    writableGrid.losBlocking[cell(12, 10)] = true;
    expect(Ballistica.cast(cell(10, 10), cell(15, 10), false, false)).toBe(cell(12, 10));
    expect(trace()).toEqual([
      [10, 10],
      [11, 10],
      [12, 10],
    ]);
  });

  test('要避开的格子能越过', () => {
    writableGrid.passable[cell(12, 10)] = false;
    writableGrid.avoid[cell(12, 10)] = true;
    expect(Ballistica.cast(cell(10, 10), cell(15, 10), false, true)).toBe(cell(15, 10));
  });
});

describe('hitChars', () => {
  test('为真时停在角色身上，那一格只写一次；起点上的角色不算', () => {
    occupied.add(cell(10, 10)).add(cell(12, 10));
    expect(Ballistica.cast(cell(10, 10), cell(15, 10), false, true)).toBe(cell(12, 10));
    expect(trace()).toEqual([
      [10, 10],
      [11, 10],
      [12, 10],
    ]);
  });

  test('为假时穿过角色', () => {
    occupied.add(cell(12, 10));
    expect(Ballistica.cast(cell(10, 10), cell(15, 10), false, false)).toBe(cell(15, 10));
    expect(findChar).not.toHaveBeenCalled();
  });
});

test('每次都从头写', () => {
  Ballistica.cast(cell(10, 10), cell(15, 10), false, true);
  Ballistica.cast(cell(5, 5), cell(6, 5), false, true);
  expect(trace()).toEqual([
    [5, 5],
    [6, 5],
    [6, 5],
  ]);
});

test('起点在地图外时抛错', () => {
  expect(() => Ballistica.cast(cell(5, HEIGHT), cell(5, HEIGHT + 3), false, true)).toThrow(
    RangeError,
  );
});
