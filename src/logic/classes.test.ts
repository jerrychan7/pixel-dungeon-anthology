import { NotRegisteredError } from '@shared/NotRegisteredError';
import { beforeEach, expect, test } from 'vitest';
import * as classes from './classes';
import { classSet } from './classes';
import { resetAll } from './reset';

class Slow {}
class Gold {}

// Classes 里登记的类随移植增加，测试不依赖其中任何一个，所以名字按普通字符串传。
const table: {
  fillClasses(classes: object): void;
  classOf(name: string): unknown;
} = classes;

beforeEach(() => {
  resetAll();
});

test('没有登记就取时抛 NotRegisteredError，并写出名字', () => {
  expect(() => table.classOf('Slow')).toThrow('classOf：Slow 还没有登记。');
  expect(() => table.classOf('Slow')).toThrow(NotRegisteredError);
});

test('登记以后取到同一个类，分几次登记都有效，同一个类可以再登记', () => {
  table.fillClasses({ Slow });
  table.fillClasses({ Gold, Slow });
  expect(table.classOf('Slow')).toBe(Slow);
  expect(table.classOf('Gold')).toBe(Gold);
});

test('同一个名字换成不同的类时抛错，原来的不变', () => {
  table.fillClasses({ Slow });
  expect(() => {
    table.fillClasses({ Slow: Gold });
  }).toThrow('fillClasses：Slow 已经登记成另一个类。');
  expect(table.classOf('Slow')).toBe(Slow);
});

test('登记 undefined 时当场抛错', () => {
  expect(() => {
    table.fillClasses({ Slow: undefined });
  }).toThrow('fillClasses：Slow 是 undefined');
});

test('重置以后要重新登记，这时可以换成别的类', () => {
  table.fillClasses({ Slow });
  resetAll();
  expect(() => table.classOf('Slow')).toThrow(NotRegisteredError);
  table.fillClasses({ Slow: Gold });
  expect(table.classOf('Slow')).toBe(Gold);
});

test('classSet 到第一次调用才取类，以后返回同一个集合，重置以后重新取', () => {
  let count = 0;
  const immunities = classSet(() => {
    count += 1;
    return [Slow];
  });
  expect(count).toBe(0);
  const first = immunities();
  expect(first.has(Slow)).toBe(true);
  expect(first.has(Gold)).toBe(false);
  expect(immunities()).toBe(first);
  expect(count).toBe(1);
  resetAll();
  expect(immunities()).not.toBe(first);
  expect(count).toBe(2);
});

test('classSet 里有 undefined 时抛错', () => {
  const list: (typeof Slow)[] = [Slow];
  list.length = 2;
  expect(() => classSet(() => list)()).toThrow(NotRegisteredError);
});
