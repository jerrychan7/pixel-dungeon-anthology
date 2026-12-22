// 覆盖：[Patch.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Patch.java#cur,off,generate)。

import { beforeEach, describe, expect, test } from 'vitest';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { clock, connect, files } from '@logic/outside';
import { FakeView } from '@logic/testing/FakeView';
import { resetLogic } from '@logic/testing/reset-logic';
import { Random } from '@platform/Random';
import { Patch } from './Patch';

const { WIDTH, HEIGHT, LENGTH } = LevelGrid;
const SEED = 0.5;

let view: FakeView;
let taken = 0;

beforeEach(() => {
  view = new FakeView();
  resetLogic({ seed: 1, output: view });
  taken = 0;
});

function at(x: number, y: number): number {
  return x + y * WIDTH;
}

// 让第 n 次取到的随机数由 value(n) 决定。
function useNumbers(value: (n: number) => number): void {
  taken = 0;
  const random = new Random(() => {
    const result = value(taken);
    taken += 1;
    return result;
  });
  connect({ random, clock, files, output: view });
}

// 一开始只有 cells 里的格子为真。
function generateFrom(cells: Iterable<number>, nGen: number): number[] {
  const alive = new Set(cells);
  useNumbers((n) => (alive.has(n) ? 0 : 0.9));
  return cellsOf(Patch.generate(SEED, nGen));
}

function cellsOf(patch: readonly boolean[]): number[] {
  return patch.flatMap((on, cell) => (on ? [cell] : []));
}

const ALL = Array.from({ length: LENGTH }, (_, cell) => cell);

function isBorder(cell: number): boolean {
  const x = cell % WIDTH;
  const y = Math.trunc(cell / WIDTH);
  return x === 0 || y === 0 || x === WIDTH - 1 || y === HEIGHT - 1;
}

const BORDER = ALL.filter((cell) => isBorder(cell));
const CORNERS = [at(1, 1), at(WIDTH - 2, 1), at(1, HEIGHT - 2), at(WIDTH - 2, HEIGHT - 2)];

describe('一开始', () => {
  test('按编号从小到大每格取一个数，小于 seed 才为真', () => {
    useNumbers((n) => (n === 3 ? 0.49 : n === 40 ? 0.5 : 0.51));
    expect(cellsOf(Patch.generate(SEED, 0))).toEqual([3]);
    expect(taken).toBe(LENGTH);
  });

  test('为真的机会由 seed 决定', () => {
    useNumbers((n) => (n === 3 ? 0.29 : 0.4));
    expect(cellsOf(Patch.generate(0.3, 0))).toEqual([3]);
  });

  test('取的个数和遍数无关', () => {
    useNumbers(() => 0.9);
    expect(Patch.generate(SEED, 6)).toHaveLength(LENGTH);
    expect(taken).toBe(LENGTH);
  });
});

describe('每一遍', () => {
  const center = at(10, 10);
  const around = LevelGrid.NEIGHBOURS8.map((n) => center + n);

  test.each([
    { count: 4, expected: false },
    { count: 5, expected: true },
  ])('自己为假，周围 $count 格为真', ({ count, expected }) => {
    expect(generateFrom(around.slice(0, count), 1).includes(center)).toBe(expected);
  });

  test.each([
    { count: 3, expected: false },
    { count: 4, expected: true },
  ])('自己为真，周围 $count 格为真', ({ count, expected }) => {
    expect(generateFrom([center, ...around.slice(0, count)], 1).includes(center)).toBe(expected);
  });

  test.each(around)('格子 %i 也算在周围八格里', (missing) => {
    const five = around.filter((cell) => cell !== missing).slice(0, 4);
    expect(generateFrom([missing, ...five], 1)).toContain(center);
  });

  test('只看上一遍的结果，这一遍先算的格子不影响后算的', () => {
    // 3 乘 3 的方块：四个角各有 3 格相邻，一起消失；边和中间留下，得到十字。
    const block = [center, ...around];
    const cross = [center - WIDTH, center - 1, center, center + 1, center + WIDTH];
    expect(generateFrom(block, 1)).toEqual(cross);
    // 十字的四个端点各有 3 格相邻，中间有 4 格：只剩中间，再下一遍全部消失。
    expect(generateFrom(block, 2)).toEqual([center]);
    expect(generateFrom(block, 3)).toEqual([]);
  });

  test('四边以内的格子全都要算', () => {
    const inside = ALL.filter((cell) => !isBorder(cell));
    expect(generateFrom(ALL, 1)).toEqual(inside);
  });
});

describe('两个数组重复使用', () => {
  test('返回内部的数组，下一次调用会改写它', () => {
    useNumbers(() => 0);
    const first = Patch.generate(SEED, 0);
    expect(first[5]).toBe(true);
    useNumbers(() => 0.9);
    expect(Patch.generate(SEED, 0)).toBe(first);
    expect(first[5]).toBe(false);
  });

  test('奇数遍的结果，四边是以前的调用留下的', () => {
    generateFrom(ALL, 1);
    expect(generateFrom([], 1)).toEqual(BORDER);
  });

  test('第二遍会读到以前留下的四边：四个内角各有 5 格相邻，变成真', () => {
    generateFrom(ALL, 1);
    expect(generateFrom([], 2)).toEqual(CORNERS);
  });

  test('重置以后不留下以前的内容，同一个种子得到同样的结果', () => {
    const run = (): number[] => cellsOf(Patch.generate(0.45, 5));
    const first = run();
    expect(first.length).toBeGreaterThan(0);
    resetLogic({ seed: 1, output: view });
    expect(run()).toEqual(first);

    generateFrom(ALL, 1);
    resetLogic({ seed: 1, output: view });
    expect(generateFrom([], 1)).toEqual([]);
  });
});
