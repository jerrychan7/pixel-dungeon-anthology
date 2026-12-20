// 覆盖： [BArray.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/utils/BArray.java#BArray,and,or,not,is,isOneOf,isNot,isNotOneOf)。

import { expect, test } from 'vitest';
import { BArray } from './BArray';

test('and 在 result 为 null 时分配新数组并逐项与', () => {
  const result = BArray.and([true, true, false, false], [true, false, true, false], null);
  expect(result).toEqual([true, false, false, false]);
});

test('and 复用传入的 result 数组并保留长度以外的元素', () => {
  const result = [false, false, true];
  const returned = BArray.and([true, false], [true, true], result);
  expect(returned).toBe(result);
  expect(result).toEqual([true, false, true]);
});

test('or 在 result 为 null 时分配新数组并逐项或', () => {
  const result = BArray.or([true, false, false], [false, false, true], null);
  expect(result).toEqual([true, false, true]);
});

test('or 复用传入的 result 数组并保留长度以外的元素', () => {
  const result = [false, false, true];
  const returned = BArray.or([true, false], [false, false], result);
  expect(returned).toBe(result);
  expect(result).toEqual([true, false, true]);
});

test('not 在 result 为 null 时分配新数组并逐项取反', () => {
  const result = BArray.not([true, false, true], null);
  expect(result).toEqual([false, true, false]);
});

test('not 复用传入的 result 数组并保留长度以外的元素', () => {
  const result = [false, false, true];
  const returned = BArray.not([true, false], result);
  expect(returned).toBe(result);
  expect(result).toEqual([false, true, true]);
});

test('is 比较整数与单个值', () => {
  const result = BArray.is([1, 2, 3, 2], null, 2);
  expect(result).toEqual([false, true, false, true]);
});

test('is 复用传入的 result 数组并保留长度以外的元素', () => {
  const result = [false, false, true];
  const returned = BArray.is([1, 2], result, 2);
  expect(returned).toBe(result);
  expect(result).toEqual([false, true, true]);
});

test('isOneOf 在可变参数中匹配任意值', () => {
  const result = BArray.isOneOf([1, 2, 3, 4], null, 2, 4);
  expect(result).toEqual([false, true, false, true]);
});

test('isOneOf 在可变参数为空时全部为 false', () => {
  expect(BArray.isOneOf([1, 2, 3], null)).toEqual([false, false, false]);
});

test('isOneOf 复用传入的 result 数组并保留长度以外的元素', () => {
  const result = [true, true, true];
  const returned = BArray.isOneOf([1, 2], result, 2);
  expect(returned).toBe(result);
  expect(result).toEqual([false, true, true]);
});

test('isNot 比较整数与单个值并取反', () => {
  const result = BArray.isNot([1, 2, 3, 2], null, 2);
  expect(result).toEqual([true, false, true, false]);
});

test('isNot 复用传入的 result 数组并保留长度以外的元素', () => {
  const result = [false, false, true];
  const returned = BArray.isNot([1, 2], result, 2);
  expect(returned).toBe(result);
  expect(result).toEqual([true, false, true]);
});

test('isNotOneOf 在可变参数中匹配任意值后取反', () => {
  const result = BArray.isNotOneOf([1, 2, 3, 4], null, 2, 4);
  expect(result).toEqual([true, false, true, false]);
});

test('isNotOneOf 在可变参数为空时全部为 true', () => {
  expect(BArray.isNotOneOf([1, 2, 3], null)).toEqual([true, true, true]);
});

test('isNotOneOf 复用传入的 result 数组并保留长度以外的元素', () => {
  const result = [false, false, true];
  const returned = BArray.isNotOneOf([1, 2], result, 2);
  expect(returned).toBe(result);
  expect(result).toEqual([true, false, true]);
});

test('and 在 result 比 a 短时抛 RangeError', () => {
  expect(() => BArray.and([true, false, true], [true, false, true], [true, false])).toThrow(
    new RangeError('BArray.and：result 的长度是 2，比需要的长度 3 短。'),
  );
});

test('and 在 b 比 a 短时抛 RangeError', () => {
  expect(() => BArray.and([true, false, true], [true, false], null)).toThrow(
    new RangeError('BArray.and：b 的长度是 2，比需要的长度 3 短。'),
  );
});

test('and 在 b 比 a 长时不抛错，只按 a 的长度计算', () => {
  expect(BArray.and([true, false], [false, true, true, true], null)).toEqual([false, false]);
});

test('or 在 result 比 a 短时抛 RangeError', () => {
  expect(() => BArray.or([true, false, true], [true, false, true], [true, false])).toThrow(
    new RangeError('BArray.or：result 的长度是 2，比需要的长度 3 短。'),
  );
});

test('or 在 b 比 a 短时抛 RangeError', () => {
  expect(() => BArray.or([true, false, true], [true, false], null)).toThrow(
    new RangeError('BArray.or：b 的长度是 2，比需要的长度 3 短。'),
  );
});

test('or 在 b 比 a 长时不抛错，只按 a 的长度计算', () => {
  expect(BArray.or([true, false], [true, false, false, false], null)).toEqual([true, false]);
});

test('not 在 result 比 a 短时抛 RangeError', () => {
  expect(() => BArray.not([true, false, true], [true, false])).toThrow(
    new RangeError('BArray.not：result 的长度是 2，比需要的长度 3 短。'),
  );
});

test('is 在 result 比 a 短时抛 RangeError', () => {
  expect(() => BArray.is([1, 2, 3], [true, false], 2)).toThrow(
    new RangeError('BArray.is：result 的长度是 2，比需要的长度 3 短。'),
  );
});

test('isOneOf 在 result 比 a 短时抛 RangeError', () => {
  expect(() => BArray.isOneOf([1, 2, 3], [true, false], 2, 3)).toThrow(
    new RangeError('BArray.isOneOf：result 的长度是 2，比需要的长度 3 短。'),
  );
});

test('isNot 在 result 比 a 短时抛 RangeError', () => {
  expect(() => BArray.isNot([1, 2, 3], [true, false], 2)).toThrow(
    new RangeError('BArray.isNot：result 的长度是 2，比需要的长度 3 短。'),
  );
});

test('isNotOneOf 在 result 比 a 短时抛 RangeError', () => {
  expect(() => BArray.isNotOneOf([1, 2, 3], [true, false], 2, 3)).toThrow(
    new RangeError('BArray.isNotOneOf：result 的长度是 2，比需要的长度 3 短。'),
  );
});

test('抛错时 result 没有被写入，内容和抛错前一样', () => {
  const shortResult = [false, false];
  expect(() => BArray.and([true, true, true], [true, true, true], shortResult)).toThrow(RangeError);
  expect(shortResult).toEqual([false, false]);

  const longEnoughResult = [false, false, false];
  expect(() => BArray.or([true, true, true], [true], longEnoughResult)).toThrow(RangeError);
  expect(longEnoughResult).toEqual([false, false, false]);
});

test('空输入数组对所有运算返回空结果', () => {
  expect(BArray.and([], [], null)).toEqual([]);
  expect(BArray.or([], [], null)).toEqual([]);
  expect(BArray.not([], null)).toEqual([]);
  expect(BArray.is([], null, 1)).toEqual([]);
  expect(BArray.isOneOf([], null, 1, 2)).toEqual([]);
  expect(BArray.isNot([], null, 1)).toEqual([]);
  expect(BArray.isNotOneOf([], null, 1, 2)).toEqual([]);
});

test('空输入数组不会覆盖传入 result 中已有的元素', () => {
  const result = [true, false];
  expect(BArray.and([], [], result)).toBe(result);
  expect(BArray.or([], [], result)).toBe(result);
  expect(BArray.not([], result)).toBe(result);
  expect(BArray.is([], result, 1)).toBe(result);
  expect(BArray.isOneOf([], result, 1)).toBe(result);
  expect(BArray.isNot([], result, 1)).toBe(result);
  expect(BArray.isNotOneOf([], result, 1)).toBe(result);
  expect(result).toEqual([true, false]);
});
