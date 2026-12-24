import type { Bundlable } from '@logic/Bundlable';
import type { StoredClass } from './class-ids';
import { NotRegisteredError } from '@shared/NotRegisteredError';
import { beforeEach, expect, test } from 'vitest';
import { classOfId, fillClassIds, idOfClass } from './class-ids';
import { resetAll } from './reset';

class Fire implements Bundlable {
  restoreFromBundle(): void {}
  storeInBundle(): void {}
}
class BigFire extends Fire {}
class Water extends Fire {}

const entry = (id: string, cl: new () => Bundlable): StoredClass => ({ id, restorable: true, cl });

beforeEach(() => {
  resetAll();
});

test('类和编号两个方向都能查，子类不算父类', () => {
  fillClassIds([entry('actors.blobs.Fire', Fire), entry('actors.blobs.BigFire', BigFire)]);
  expect(idOfClass(Fire)).toBe('actors.blobs.Fire');
  expect(idOfClass(new BigFire().constructor)).toBe('actors.blobs.BigFire');
  expect(classOfId('actors.blobs.Fire')).toBe(Fire);
  expect(classOfId('actors.blobs.BigFire')).toBe(BigFire);
});

test('查不到类的编号时抛 NotRegisteredError，查不到编号的类时返回 null', () => {
  fillClassIds([entry('actors.blobs.Fire', Fire)]);
  expect(() => idOfClass(BigFire)).toThrow('idOfClass：BigFire 没有编号。');
  expect(() => idOfClass(BigFire)).toThrow(NotRegisteredError);
  expect(() => idOfClass(undefined)).toThrow('idOfClass：undefined 没有编号。');
  expect(classOfId('Fire')).toBeNull();
});

test('整张表还没有填时，两个方向都抛 NotRegisteredError，重置以后也一样', () => {
  expect(() => classOfId('actors.blobs.Fire')).toThrow(NotRegisteredError);
  expect(() => idOfClass(Fire)).toThrow(NotRegisteredError);
  fillClassIds([entry('actors.blobs.Fire', Fire)]);
  resetAll();
  expect(() => classOfId('actors.blobs.Fire')).toThrow('还没有填类的编号表');
});

test('重新填会换掉整张表', () => {
  fillClassIds([entry('actors.blobs.Fire', Fire)]);
  fillClassIds([entry('actors.blobs.Water', Water)]);
  expect(idOfClass(Water)).toBe('actors.blobs.Water');
  expect(() => idOfClass(Fire)).toThrow('没有编号');
  expect(classOfId('actors.blobs.Fire')).toBeNull();
});

test('编号重复、类重复都抛错，原来的表不变', () => {
  fillClassIds([entry('old', Fire)]);
  expect(() => {
    fillClassIds([entry('a', Water), entry('a', BigFire)]);
  }).toThrow('编号 a 或类 BigFire 重复了');
  expect(() => {
    fillClassIds([entry('a', Water), entry('b', Water)]);
  }).toThrow('编号 b 或类 Water 重复了');
  expect(idOfClass(Fire)).toBe('old');
  expect(classOfId('a')).toBeNull();
});

test('旧编号和现有编号或别的旧编号重复时抛错', () => {
  const renamed = (id: string, cl: new () => Fire, aliases: string[]): StoredClass => ({
    id,
    restorable: true,
    cl,
    aliases,
  });
  for (const entries of [
    [entry('a', Water), renamed('b', Fire, ['a'])],
    [renamed('b', Fire, ['a']), entry('a', Water)],
    [renamed('b', Fire, ['x']), renamed('c', BigFire, ['x'])],
    [renamed('b', Fire, ['x', 'x'])],
  ]) {
    expect(() => {
      fillClassIds(entries);
    }).toThrow('重复了');
  }
});
