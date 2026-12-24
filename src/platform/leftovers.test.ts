import { expect, test, vi } from 'vitest';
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

test.each(['', '{', 'null', '{"stamp":1}', '{"stamp":{"session":"a","seq":1},"base":null}'])(
  '内容不对的备份删掉：%s',
  (text) => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const items = new Map([
      ['x:one', text],
      ['别的键', '1'],
    ]);
    const store = {
      get length() {
        return items.size;
      },
      key: (index: number) => [...items.keys()][index] ?? null,
      getItem: (key: string) => items.get(key) ?? null,
      setItem: () => {},
      removeItem: (key: string) => {
        items.delete(key);
      },
    };
    expect(new Leftovers(store, 'x:').read()).toEqual([]);
    expect([...items.keys()]).toEqual(['别的键']);
    vi.restoreAllMocks();
  },
);
