// 1.9.2a 的部分对照 [ShadowCaster.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/mechanics/ShadowCaster.java#castShadow,losBlocking)。
// 覆盖：[ShadowCaster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/ShadowCaster.java#MAX_DISTANCE,WIDTH,HEIGHT,distance,limits,losBlocking,fieldOfView,rounding,obs,castShadow,scanSector,SIZE,a1,a2,length,limit,reset,add,isBlocked,nextRow)。

import { beforeEach, describe, expect, test } from 'vitest';
import { Actor } from '@logic/actors/Actor';
import { Char } from '@logic/actors/Char';
import { LevelGrid, writableGrid } from '@logic/levels/LevelGrid';
import { ShadowCaster } from './ShadowCaster';

const { WIDTH, HEIGHT, LENGTH } = LevelGrid;

class Standing extends Char {}

beforeEach(() => {
  Actor.clear();
  writableGrid.losBlocking.fill(false);
});

function cast(x: number, y: number, distance: number): boolean[] {
  const view = Array.from({ length: LENGTH }, () => false);
  ShadowCaster.castShadow(x, y, view, distance);
  return view;
}

// 把小图的左上角放在第 left 列、第 top 行，# 是挡视线的格子，@ 是中心。
// 结果画成同样大小的图，看不见的格子是空格。
function look(rows: string[], distance: number, left = 0, top = 0): string[] {
  let center = { x: -1, y: -1 };
  rows.forEach((row, y) => {
    Array.from(row).forEach((c, x) => {
      writableGrid.losBlocking[(top + y) * WIDTH + left + x] = c === '#';
      if (c === '@') {
        center = { x: left + x, y: top + y };
      }
    });
  });
  const view = cast(center.x, center.y, distance);
  return rows.map((row, y) =>
    Array.from(row, (c, x) => (view[(top + y) * WIDTH + left + x] === true ? c : ' ')).join(''),
  );
}

function open(size: number): string[] {
  const middle = (size - 1) / 2;
  return Array.from({ length: size }, (_row, y) =>
    Array.from({ length: size }, (_cell, x) => (x === middle && y === middle ? '@' : '.')).join(''),
  );
}

// 预期的图用另外按 Java 逐句写的脚本算出。
describe('没有遮挡时看得见的范围', () => {
  test('距离 0 只看得见自己', () => {
    expect(look(open(3), 0, 5, 5)).toEqual(['   ', ' @ ', '   ']);
  });

  test('距离 1', () => {
    expect(look(open(5), 1, 5, 5)).toEqual(['     ', ' ... ', ' .@. ', ' ... ', '     ']);
  });

  test('距离 2', () => {
    expect(look(open(7), 2, 5, 5)).toEqual([
      '       ',
      '  ...  ',
      ' ..... ',
      ' ..@.. ',
      ' ..... ',
      '  ...  ',
      '       ',
    ]);
  });

  test('距离 3', () => {
    expect(look(open(9), 3, 5, 5)).toEqual([
      '         ',
      '  .....  ',
      ' ....... ',
      ' ....... ',
      ' ...@... ',
      ' ....... ',
      ' ....... ',
      '  .....  ',
      '         ',
    ]);
  });

  // widths[k]：离中心 k 行的那一行，左右各看得到几格。
  test.each([
    [4, [4, 4, 4, 3, 2]],
    [5, [5, 5, 5, 4, 3, 2]],
    [6, [6, 6, 6, 5, 5, 4, 2]],
    [7, [7, 7, 7, 7, 6, 5, 4, 3]],
  ])('距离 %i', (distance, widths) => {
    const view = cast(16, 16, distance);
    const expected = Array.from({ length: LENGTH }, (_cell, cell) => {
      const width = widths[Math.abs(Math.trunc(cell / WIDTH) - 16)];
      return width !== undefined && Math.abs((cell % WIDTH) - 16) <= width;
    });
    expect(view).toEqual(expected);
  });

  test('距离 8', () => {
    expect(look(open(19), 8, 5, 5)).toEqual([
      '                   ',
      '      .......      ',
      '    ...........    ',
      '   .............   ',
      '  ...............  ',
      '  ...............  ',
      ' ................. ',
      ' ................. ',
      ' ................. ',
      ' ........@........ ',
      ' ................. ',
      ' ................. ',
      ' ................. ',
      '  ...............  ',
      '  ...............  ',
      '   .............   ',
      '    ...........    ',
      '      .......      ',
      '                   ',
    ]);
  });
});

describe('遮挡', () => {
  test('墙本身看得见，墙后面看不见，几个方向各不相同', () => {
    const rows = [
      '###################',
      '#........#........#',
      '#..#.....#...#....#',
      '#........#........#',
      '#......#....##....#',
      '#..##.............#',
      '#........@..#.....#',
      '#.....#...........#',
      '#...#.....#..#....#',
      '#........#........#',
      '#..#...#....#.....#',
      '#........#........#',
      '#..............#..#',
      '###################',
    ];
    expect(look(rows, 8, 6, 9)).toEqual([
      '     #### #####    ',
      '     .... ....     ',
      '  .#. ... ...#     ',
      ' ..... ..#....  .. ',
      ' ......#....##.... ',
      ' ..##............. ',
      ' ........@..#      ',
      ' .....#........... ',
      '     .....#..#.... ',
      '   ......#..... .. ',
      '  .#...#.   #....  ',
      '  ....... .  ....  ',
      '   ... ..     .#   ',
      '    ##### ##       ',
    ]);
  });

  test('到处都挡视线时，只看得见周围一圈', () => {
    writableGrid.losBlocking.fill(true);
    const view = cast(10, 10, 8);
    expect(view.flatMap((seen, cell) => (seen ? [cell] : []))).toEqual(
      LevelGrid.NEIGHBOURS9.map((d) => 10 * WIDTH + 10 + d).toSorted((a, b) => a - b),
    );
  });

  // 离中心 (3, 2) 和 (4, 4) 的两格挡视线。单精度下 (6, 5) 看不见，双精度下看得见。
  test.each([
    [1, 1, false],
    [-1, 1, false],
    [1, -1, false],
    [-1, -1, false],
    [1, 1, true],
    [-1, 1, true],
    [1, -1, true],
    [-1, -1, true],
  ])('斜率按单精度算：横向 %i、纵向 %i、行列对调 %s', (sx, sy, swap) => {
    const cell = (p: number, q: number): number => {
      const [dx, dy] = swap ? [p, q] : [q, p];
      return (16 + sy * dy) * WIDTH + 16 + sx * dx;
    };
    writableGrid.losBlocking[cell(3, 2)] = true;
    writableGrid.losBlocking[cell(4, 4)] = true;
    const view = cast(16, 16, 8);
    expect(view[cell(6, 5)]).toBe(false);
    // 旁边的一格看得见，说明不是整片都看不见。
    expect(view[cell(6, 1)]).toBe(true);
  });
});

describe('地图边缘', () => {
  test('中心在左上角附近，不跨行', () => {
    const rows = [
      '...#....',
      '.@......',
      '.#..#...',
      '...#....',
      '........',
      '.#..#...',
      '........',
      '........',
    ];
    expect(look(rows, 8)).toEqual([
      '...#....',
      '.@......',
      '.#..#...',
      '. .#..  ',
      '   . ...',
      '   .# ..',
      '    .   ',
      '    ..  ',
    ]);
  });

  test.each([
    [0, 0],
    [WIDTH - 1, 0],
    [0, HEIGHT - 1],
    [WIDTH - 1, HEIGHT - 1],
  ])('中心在角上（%i, %i），只看得见自己和相邻的三格', (x, y) => {
    const seen = cast(x, y, 1).flatMap((on, cell) => (on ? [cell] : []));
    const near = (cell: number): boolean =>
      Math.abs((cell % WIDTH) - x) <= 1 && Math.abs(Math.trunc(cell / WIDTH) - y) <= 1;
    expect(seen).toHaveLength(4);
    expect(seen.every(near)).toBe(true);
  });
});

describe('传进来的数组和参数', () => {
  test('写进传进来的数组，原来的内容全部清掉', () => {
    const view = Array.from({ length: LENGTH }, () => true);
    ShadowCaster.castShadow(10, 10, view, 1);
    expect(view.filter(Boolean)).toHaveLength(9);
  });

  test.each([9, -1])('距离是 %i 时抛错', (distance) => {
    expect(() => cast(10, 10, distance)).toThrow(RangeError);
  });

  test('中心不在地图里时抛错', () => {
    expect(() => cast(0, HEIGHT, 8)).toThrow(RangeError);
  });
});

// 站在某一格上的角色，只用到位置和挡不挡视线。
function stand(x: number, y: number, losBlocking: boolean): void {
  const actor = new Standing();
  actor.pos = y * WIDTH + x;
  actor.losBlocking = losBlocking;
  Actor.add(actor);
}

describe('挡视线的角色', () => {
  const view = (): string[] => look(['.....', '.....', '@....', '.....', '.....'], 4, 5, 5);

  test('后面的格子看不见，关卡的表不变；走开以后又看得见', () => {
    const before = view();
    stand(6, 7, true);
    const behind = view();
    expect(behind[2]).toBe('@.   ');
    expect(LevelGrid.losBlocking.some(Boolean)).toBe(false);
    Actor.clear();
    expect(view()).toEqual(before);
  });

  test('别的角色不挡', () => {
    const before = view();
    stand(6, 7, false);
    expect(view()).toEqual(before);
  });
});
