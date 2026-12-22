// 覆盖：[SparseArray.java](/pd.ignore/original/PD-classes/com/watabou/utils/SparseArray.java#SparseArray,keyArray,values)。

import { expect, test } from 'vitest';
import { SparseArray } from './SparseArray';

function sample(): SparseArray<string> {
  const array = new SparseArray<string>();
  array.put(10, 'ten');
  array.put(-1, 'minus one');
  array.put(2, 'two');
  return array;
}

test('keyArray 和 values 按键的升序返回，和放入的先后无关', () => {
  const array = sample();
  expect(array.keyArray()).toEqual([-1, 2, 10]);
  expect(array.values()).toEqual(['minus one', 'two', 'ten']);
});

test('空的稀疏数组返回空数组', () => {
  const array = new SparseArray<string>();
  expect(array.keyArray()).toEqual([]);
  expect(array.values()).toEqual([]);
  expect(array.size()).toBe(0);
});

test('keyArray 和 values 返回副本，遍历时可以删除', () => {
  const array = sample();
  const seen: string[] = [];
  const keys = array.keyArray();
  for (const value of array.values()) {
    seen.push(value);
    array.remove(-1);
    array.remove(2);
    array.remove(10);
  }
  expect(seen).toEqual(['minus one', 'two', 'ten']);
  expect(keys).toEqual([-1, 2, 10]);
  expect(array.size()).toBe(0);
});

test('get 取不存在的键得到 null，put 替换已有的值', () => {
  const array = sample();
  expect(array.get(3)).toBeNull();
  expect(array.get(2)).toBe('two');
  array.put(2, 'TWO');
  expect(array.get(2)).toBe('TWO');
  expect(array.size()).toBe(3);
});

test('delete 和 remove 删除一个键，键不存在时什么也不做', () => {
  const array = sample();
  array.delete(2);
  array.remove(3);
  expect(array.get(2)).toBeNull();
  expect(array.keyArray()).toEqual([-1, 10]);
  array.remove(-1);
  expect(array.values()).toEqual(['ten']);
});

test('clear 删除全部键，之后还能再放', () => {
  const array = sample();
  array.clear();
  expect(array.size()).toBe(0);
  expect(array.get(2)).toBeNull();
  expect(array.values()).toEqual([]);
  array.put(5, 'five');
  expect(array.keyArray()).toEqual([5]);
  expect(array.values()).toEqual(['five']);
});

test('valueAt 按键的升序取值，越界抛错', () => {
  const array = sample();
  expect(array.valueAt(0)).toBe('minus one');
  expect(array.valueAt(2)).toBe('ten');
  expect(() => array.valueAt(3)).toThrow(RangeError);
  expect(() => array.valueAt(-1)).toThrow(RangeError);
});
