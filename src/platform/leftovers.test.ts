import { expect, test } from 'vitest';
import { isNewer, Leftovers, type Leftover, verdict } from './leftovers';

const at = (session: string, seq: number) => ({ session, seq });
const leftover: Leftover = {
  stamp: at('a', 5),
  base: at('b', 2),
  full: false,
  files: new Map([['f', null]]),
};

test.each([
  ['全部文件，空库', true, null, true, 'apply'],
  ['部分文件，空库', false, null, true, 'keep'],
  ['数据库还是读入时的样子', false, at('b', 2), false, 'apply'],
  ['别的页面写过', true, at('c', 1), false, 'drop'],
  ['写过以后文件都删光了', true, at('c', 1), true, 'drop'],
] as const)('怎么处理：%s', (_title, full, current, empty, expected) => {
  expect(verdict({ ...leftover, full }, current, empty)).toBe(expected);
});

test.each([
  ['数据库还是读入时的样子', at('b', 2), true],
  ['这个页面自己更早的写入成功了', at('a', 4), true],
  ['离开时的写入成功了', at('a', 5), false],
  ['别的页面写过', at('c', 1), false],
  ['读入时的那个页面后来又写过', at('b', 3), false],
  ['数据库是空的', null, false],
])('%s', (_title, current, expected) => {
  expect(isNewer(leftover, current)).toBe(expected);
});

test('读入时数据库从没写过：仍然没写过时要并，别人写过就不并', () => {
  const first: Leftover = { ...leftover, base: null };
  expect(isNewer(first, null)).toBe(true);
  expect(isNewer(first, at('c', 1))).toBe(false);
});

function oneBackup(text: string): Leftovers {
  const items = new Map([
    ['x:one', text],
    ['别的键', '1'],
  ]);
  return new Leftovers(
    {
      get length() {
        return items.size;
      },
      key: (index: number) => [...items.keys()][index] ?? null,
      getItem: (key: string) => items.get(key) ?? null,
      setItem: () => {},
      removeItem: (key: string) => {
        items.delete(key);
      },
    },
    'x:',
  );
}

test.each(['', '{'])('不完整的备份单独列出来：%s', (text) => {
  expect(oneBackup(text).read()).toEqual({ found: [], unfinished: ['x:one'], unknown: false });
});

test.each(['null', '{"stamp":1}', '{"stamp":{"session":"a","seq":1},"base":null}'])(
  '完整而认不出写法的备份不当作不完整：%s',
  (text) => {
    expect(oneBackup(text).read()).toEqual({ found: [], unfinished: [], unknown: true });
  },
);

test('早期写法的备份没有 full：当作只有一部分文件，不当作新版本', () => {
  const stamp = { session: 'a', seq: 1 };
  const read = oneBackup(
    JSON.stringify({ stamp, base: null, files: [['warrior.dat', '1']] }),
  ).read();
  expect(read.unknown).toBe(false);
  expect(read.found.map(({ leftover }) => leftover)).toEqual([
    { stamp, base: null, full: false, files: new Map([['warrior.dat', '1']]) },
  ]);
});
