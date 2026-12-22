import { expect, test } from 'vitest';
import { at, present, setAt } from './at';

test('读得到的项原样返回，包括 0、false、空字符串和 null', () => {
  expect(at([5, 6, 7], 0)).toBe(5);
  expect(at([5, 6, 7], 2)).toBe(7);
  expect(at([0], 0)).toBe(0);
  expect(at([false], 0)).toBe(false);
  expect(at([''], 0)).toBe('');
  expect(at([null], 0)).toBeNull();
});

test('读的下标越界或者不是整数时抛错，并写出下标和长度', () => {
  expect(() => at([5, 6], 2)).toThrow(new RangeError('下标 2 越界，数组长度是 2。'));
  for (const index of [-1, 0.5, NaN]) {
    expect(() => at([5, 6], index)).toThrow(RangeError);
  }
  expect(() => at([], 0)).toThrow(RangeError);
});

test('写得到的项写进去，第一项和最后一项都行', () => {
  const array = [1, 2, 3];
  setAt(array, 0, 7);
  setAt(array, 2, 9);
  expect(array).toEqual([7, 2, 9]);
});

test('写的下标越界或者不是整数时抛错，数组不变', () => {
  const array = [1, 2];
  for (const index of [2, -1, 0.5, NaN]) {
    expect(() => {
      setAt(array, index, 9);
    }).toThrow(RangeError);
  }
  expect(Object.keys(array)).toEqual(['0', '1']);
  expect(array).toEqual([1, 2]);
});

test('present 有值时原样返回，0、false 和空字符串也算有值', () => {
  const value = {};
  expect(present(value, '英雄')).toBe(value);
  expect(present(0, '英雄')).toBe(0);
  expect(present(false, '英雄')).toBe(false);
  expect(present('', '英雄')).toBe('');
});

test('present 遇到 null 和 undefined 抛错，并写出是什么', () => {
  expect(() => present<number>(null, '英雄')).toThrow(new TypeError('英雄：没有值。'));
  expect(() => present<number>(undefined, '英雄')).toThrow(TypeError);
});
