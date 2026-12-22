import { expect, test } from 'vitest';
import { ExpiringCache, uploadAction } from './cache';

const uploaded = { width: 4, height: 2, version: 1 };

test.each([
  [undefined, uploaded, 'create'],
  [uploaded, { ...uploaded, width: 8 }, 'create'],
  [uploaded, { ...uploaded, height: 4 }, 'create'],
  [uploaded, { ...uploaded, version: 2 }, 'update'],
  // 版本号变小也是变了。
  [uploaded, { ...uploaded, version: 0 }, 'update'],
  [uploaded, { ...uploaded }, 'keep'],
] as const)('已经上传的是 %o，现在要 %o：%s', (before, wanted, action) => {
  expect(uploadAction(before, wanted)).toBe(action);
});

function cache(lifetime: number) {
  const released: string[] = [];
  const entries = new ExpiringCache<string, string>(lifetime, (value) => released.push(value));
  const ticks = (count: number): void => {
    for (let i = 0; i < count; i += 1) {
      entries.tick();
    }
  };
  return { entries, released, ticks };
}

test('很久没用到的删掉，还在用的留着', () => {
  const { entries, released, ticks } = cache(10);
  entries.set('a', 'A');
  entries.set('b', 'B');
  for (let i = 0; i < 30; i += 1) {
    entries.get('a');
    ticks(1);
  }
  expect(released).toEqual(['B']);
  expect(entries.get('a')).toBe('A');
  expect(entries.get('b')).toBeUndefined();
});

test('换掉一项时删掉旧的值，放回同一个值不删', () => {
  const { entries, released } = cache(10);
  entries.set('a', 'A');
  entries.set('a', 'A');
  entries.set('a', 'A2');
  expect(released).toEqual(['A']);
});

test.each([
  [true, ['A']],
  [false, []],
])('清空时要不要逐个删：%s', (release, expected) => {
  const { entries, released } = cache(10);
  entries.set('a', 'A');
  entries.clear(release);
  expect(released).toEqual(expected);
  expect(entries.get('a')).toBeUndefined();
});
