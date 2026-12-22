// 覆盖：[Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#Random,Float,Int,IntRange,NormalIntRange,chances,index,oneOf,element,shuffle)。

import { expect, test, vi } from 'vitest';
import { Random } from './Random';

const ALMOST_ONE = 1 - 2 ** -53;

// 依次返回给定的数，用完再取就抛错，这样多取一次也会让测试失败。left 返回还剩几个没取。
function sequence(...numbers: number[]): { random: Random; left: () => number } {
  const queue = [...numbers];
  const random = new Random(() => {
    const value = queue.shift();
    if (value === undefined) {
      throw new Error('取随机数的次数比预期多');
    }
    return value;
  });
  return { random, left: () => queue.length };
}

test('不传来源时用 Math.random', () => {
  const spy = vi.spyOn(Math, 'random').mockReturnValue(0.25);
  try {
    expect(new Random().Float()).toBe(0.25);
  } finally {
    spy.mockRestore();
  }
});

test('Float 的三个重载', () => {
  const { random, left } = sequence(0.25, 0.25, 0.25, 0.25);
  expect(random.Float()).toBe(0.25);
  expect(random.Float(8)).toBe(2);
  expect(random.Float(2, 10)).toBe(4);
  expect(random.Float(10, 2)).toBe(8);
  expect(left()).toBe(0);
});

test('参数是 0 时不当成没传', () => {
  const { random } = sequence(0.5, 0.5, 0.25, 0.5);
  expect(random.Float(0)).toBe(0);
  expect(random.Float(0, 8)).toBe(4);
  expect(random.Float(8, 0)).toBe(6);
  expect(random.Int(-4, 0)).toBe(-2);
});

test('范围里只有一个值时也照样取随机数', () => {
  const { random, left } = sequence(0.5, 0.5, 0.5, 0.5, 0.5);
  expect(random.Int(1)).toBe(0);
  expect(random.Int(3, 3)).toBe(3);
  expect(random.IntRange(3, 3)).toBe(3);
  expect(random.NormalIntRange(3, 3)).toBe(3);
  expect(left()).toBe(0);
});

test('整数方法收到小数时抛错', () => {
  const { random } = sequence();
  expect(() => random.Int(2.5)).toThrow(TypeError);
  expect(() => random.Int(2.5, 5)).toThrow(TypeError);
  expect(() => random.Int(2, 5.5)).toThrow(TypeError);
  expect(() => random.IntRange(0, 5.5)).toThrow(TypeError);
  expect(() => random.NormalIntRange(0.5, 5)).toThrow(TypeError);
});

test('Int(max) 返回 0 到 max - 1', () => {
  const { random } = sequence(0, 0.5, ALMOST_ONE);
  expect(random.Int(5)).toBe(0);
  expect(random.Int(5)).toBe(2);
  expect(random.Int(5)).toBe(4);
});

test('Int(max) 在 max 小于等于 0 时返回 0，不取随机数', () => {
  const { random } = sequence();
  expect(random.Int(0)).toBe(0);
  expect(random.Int(-3)).toBe(0);
});

test('Int(min, max) 不含 max，IntRange 含 max', () => {
  const { random } = sequence(0, ALMOST_ONE, 0, ALMOST_ONE);
  expect(random.Int(3, 7)).toBe(3);
  expect(random.Int(3, 7)).toBe(6);
  expect(random.IntRange(3, 7)).toBe(3);
  expect(random.IntRange(3, 7)).toBe(7);
});

test('参数颠倒时向零截断，不是向下取整', () => {
  const { random } = sequence(0.5, 0.5, 0.25, 0.25);
  // 5 + (int)(0.5 * -3) = 5 - 1
  expect(random.Int(5, 2)).toBe(4);
  // 5 + (int)(0.5 * -3) = 5 - 1
  expect(random.IntRange(5, 1)).toBe(4);
  // 5 + (int)(0.5 * -3 / 2) = 5 - 0
  expect(random.NormalIntRange(5, 1)).toBe(5);
});

test('NormalIntRange 两端都含，每次取两个随机数', () => {
  const { random, left } = sequence(0, 0, ALMOST_ONE, ALMOST_ONE, 0.75, 0.25);
  expect(random.NormalIntRange(1, 6)).toBe(1);
  expect(random.NormalIntRange(1, 6)).toBe(6);
  // 1 + (int)((0.75 + 0.25) * 6 / 2)
  expect(random.NormalIntRange(1, 6)).toBe(4);
  expect(left()).toBe(0);
});

test('chances 按权重挑下标，取到的值等于累加和时算下一项', () => {
  const { random } = sequence(0, 0.24, 0.25, 0.99);
  const weights = [1, 0, 3];
  expect(random.chances(weights)).toBe(0);
  expect(random.chances(weights)).toBe(0);
  expect(random.chances(weights)).toBe(2);
  expect(random.chances(weights)).toBe(2);
});

test('chances 不会选中开头权重为 0 的项', () => {
  const { random } = sequence(0);
  expect(random.chances([0, 5])).toBe(1);
});

test('chances 在权重全为 0 或数组为空时抛错', () => {
  const { random } = sequence(0);
  expect(() => random.chances([0, 0])).toThrow(RangeError);
  expect(() => random.chances([])).toThrow(RangeError);
});

test('chances 在权重里有 NaN 时抛错，不会返回第一项', () => {
  const { random } = sequence(0, 0, 0);
  expect(() => random.chances([NaN, 1])).toThrow(RangeError);
  expect(() => random.chances([1, NaN])).toThrow(RangeError);
  expect(() => random.chances(new Map([['a', NaN]]))).toThrow(RangeError);
});

test('chances 按权重挑键', () => {
  const { random } = sequence(0, 0.25);
  const weights = new Map([
    ['a', 1],
    ['b', 3],
  ]);
  expect(random.chances(weights)).toBe('a');
  expect(random.chances(weights)).toBe('b');
});

test('chances 在映射全为 0 或为空时抛错', () => {
  const { random } = sequence(0);
  expect(() => random.chances(new Map([['a', 0]]))).toThrow(RangeError);
  expect(() => random.chances(new Map<string, number>())).toThrow(RangeError);
});

test('index 返回随机下标，集合为空时返回 0', () => {
  const { random, left } = sequence(ALMOST_ONE, 0.5, 0.5);
  expect(random.index(['a', 'b', 'c'])).toBe(2);
  expect(random.index(new Set(['a', 'b', 'c', 'd']))).toBe(2);
  expect(random.index([])).toBe(0);
  expect(left()).toBe(0);
});

test('oneOf 取一个参数，没有参数时抛错', () => {
  const { random, left } = sequence(0, ALMOST_ONE, 0);
  expect(random.oneOf('a', 'b', 'c')).toBe('a');
  expect(random.oneOf('a', 'b', 'c')).toBe('c');
  expect(() => random.oneOf()).toThrow(RangeError);
  expect(left()).toBe(0);
});

test('element 从数组取一个，数组为空时抛错', () => {
  const { random, left } = sequence(ALMOST_ONE, 0);
  expect(random.element(['a', 'b', 'c'])).toBe('c');
  expect(() => random.element([])).toThrow(RangeError);
  expect(left()).toBe(0);
});

test('element 只在前 max 个里取，max 超过长度时可能越界抛错', () => {
  const { random } = sequence(ALMOST_ONE, ALMOST_ONE);
  expect(random.element(['a', 'b', 'c'], 2)).toBe('b');
  expect(() => random.element(['a', 'b', 'c'], 4)).toThrow(RangeError);
});

test('elementOfCollection 从集合取一个，集合为空时返回 null 且不取随机数', () => {
  const { random, left } = sequence(0.5, 0.5);
  expect(random.elementOfCollection(new Set(['a', 'b']))).toBe('b');
  expect(random.elementOfCollection(['only'])).toBe('only');
  expect(random.elementOfCollection([])).toBeNull();
  expect(left()).toBe(0);
});

test('shuffle 每项和自己或后面的一项交换，换到自己时也取随机数', () => {
  const { random, left } = sequence(ALMOST_ONE, 0, 0.5);
  const array = ['a', 'b', 'c', 'd'];
  random.shuffle(array);
  // 第 0 项换第 3 项，第 1 项换自己，第 2 项换第 3 项
  expect(array).toEqual(['d', 'b', 'a', 'c']);
  expect(left()).toBe(0);
});

test('shuffle 用同一组下标打乱两个数组', () => {
  const { random } = sequence(ALMOST_ONE, 0.5);
  const u = ['a', 'b', 'c'];
  const v = [1, 2, 3, 4];
  random.shuffle(u, v);
  expect(u).toEqual(['c', 'a', 'b']);
  expect(v).toEqual([3, 1, 2, 4]);
});

test('shuffle 的第二个数组更短时抛错，前面的交换已经生效', () => {
  const { random } = sequence(0.5, 0.5);
  const u = ['a', 'b', 'c'];
  const v = [1, 2];
  expect(() => {
    random.shuffle(u, v);
  }).toThrow(RangeError);
  expect(u).toEqual(['b', 'c', 'a']);
  expect(v).toEqual([2, 1]);
});
