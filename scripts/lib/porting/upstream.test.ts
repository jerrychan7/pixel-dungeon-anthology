// generate 开始前对 upstream.lock.json 的核对：它是手写的，commit 的写法、字段的类型、条目键的写法错了就在这里报出来。
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { groupByExtension, lockProblems } from './upstream.ts';

const COMMIT = 'aaaa1111bbbb2222cccc3333dddd4444eeee5555';
const GAME = 'original/game';
const AT = `upstream.lock.json 的 ${GAME}`;
const GOOD = {
  url: 'https://github.com/example/game',
  version: 'v1.0',
  commit: COMMIT,
  committed: '2026-01-01',
};
/** 条目的键不是 pd.ignore/ 下的目录名时的那句话。 */
const notDir = (key: string): string =>
  `upstream.lock.json 的 ${key}：键要是 pd.ignore/ 下的目录名，也就是从 pd.ignore/ 算起的相对路径，如 original/pixel-dungeon`;
/** commit 的写法不对时的那句话；位数不是 40 时多说一句有几位。 */
const badCommit = (key: string, commit: string): string =>
  `upstream.lock.json 的 ${key}：commit 必须是 40 位小写十六进制，现在是「${commit}」${
    commit.length === 40 ? '' : `，只有 ${commit.length} 位`
  }`;

describe('lockProblems：upstream.lock.json', () => {
  const dirs: string[] = [];
  /** 在临时目录里写一份锁文件，返回对它的核对结果。 */
  const check = (lock: unknown): readonly string[] => {
    const dir = mkdtempSync(join(tmpdir(), 'porting-lock-'));
    dirs.push(dir);
    writeFileSync(join(dir, 'upstream.lock.json'), JSON.stringify(lock));
    return lockProblems(dir);
  };
  afterEach(() => {
    for (const dir of dirs.splice(0)) rmSync(dir, { recursive: true, force: true });
  });

  it('写法都对时没有问题：version 可以是 null，多一个 note 也不管', () => {
    expect(check({ [GAME]: GOOD })).toEqual([]);
    expect(
      check({
        'original/PD-classes': {
          ...GOOD,
          version: null,
          commit: 'bbbb2222cccc3333dddd4444eeee5555ffff6666',
        },
        'shattered-pixel-dungeon': { ...GOOD, note: '多出来一个字段' },
      }),
    ).toEqual([]);
  });

  it('commit 少一位', () => {
    const short = COMMIT.slice(0, 39);
    expect(check({ [GAME]: { ...GOOD, commit: short } })).toEqual([badCommit(GAME, short)]);
    expect(badCommit(GAME, short)).toBe(
      `${AT}：commit 必须是 40 位小写十六进制，现在是「${short}」，只有 39 位`,
    );
  });

  it('commit 里有大写字母', () => {
    const upper = COMMIT.toUpperCase();
    expect(check({ [GAME]: { ...GOOD, commit: upper } })).toEqual([badCommit(GAME, upper)]);
    expect(badCommit(GAME, upper)).toBe(
      `${AT}：commit 必须是 40 位小写十六进制，现在是「${upper}」`,
    );
  });

  it('commit 缺了，或者不是字符串', () => {
    const { url, version, committed } = GOOD;
    expect(check({ [GAME]: { url, version, committed } })).toEqual([
      `${AT}: 缺少必填的属性 commit`,
    ]);
    expect(check({ [GAME]: { ...GOOD, commit: 1234 } })).toEqual([
      `${AT}.commit: 必须是字符串，现在是「1234」`,
    ]);
  });

  it('url、committed 要是字符串，version 要是字符串或 null', () => {
    const { version, commit } = GOOD;
    expect(check({ [GAME]: { version, commit } })).toEqual([
      `${AT}: 缺少必填的属性 url`,
      `${AT}: 缺少必填的属性 committed`,
    ]);
    expect(check({ [GAME]: { ...GOOD, url: 5, version: 7, committed: 20260101 } })).toEqual([
      `${AT}.url: 必须是字符串，现在是「5」`,
      `${AT}.version: 必须是字符串，现在是「7」`,
      `${AT}.committed: 必须是字符串，现在是「20260101」`,
    ]);
  });

  it('条目不是对象', () => {
    expect(check({ [GAME]: 1 })).toEqual([`${AT} 应该是对象，现在是「1」`]);
    expect(check({ [GAME]: null })).toEqual([`${AT} 应该是对象，现在是「null」`]);
  });

  it('条目的键要是 pd.ignore/ 下的目录名', () => {
    for (const key of ['../outside', 'a//b', './a', '/abs/path', 'a/..']) {
      expect(check({ [key]: GOOD })).toEqual([notDir(key)]);
    }
    // 键写错时，这个条目里别的毛病照样报。
    expect(check({ '../outside': { ...GOOD, commit: 'short' } })).toEqual([
      notDir('../outside'),
      badCommit('../outside', 'short'),
    ]);
  });

  it('几个条目都有问题时按文件里的顺序逐条报，每条带着自己的键', () => {
    const short = COMMIT.slice(1);
    expect(
      check({
        [GAME]: { ...GOOD, commit: short },
        'original/PD-classes': GOOD,
        'remixed-dungeon': { ...GOOD, committed: 20260101 },
      }),
    ).toEqual([
      badCommit(GAME, short),
      'upstream.lock.json 的 remixed-dungeon.committed: 必须是字符串，现在是「20260101」',
    ]);
  });

  it('根不是对象', () => {
    expect(check([])).toEqual(['upstream.lock.json 不是对象，现在是数组']);
    expect(check('x')).toEqual(['upstream.lock.json 不是对象，现在是「x」']);
  });

  it('文件读不了或不是 JSON 时抛错', () => {
    expect(() => lockProblems(join(tmpdir(), 'porting-no-such-dir'))).toThrow('读不了 ');
    const dir = mkdtempSync(join(tmpdir(), 'porting-lock-'));
    dirs.push(dir);
    const file = join(dir, 'upstream.lock.json');
    writeFileSync(file, '{');
    expect(() => lockProblems(dir)).toThrow(`${file} 不是合法的 JSON：`);
  });
});

describe('groupByExtension', () => {
  it('小写扩展名按字典序分组，「无扩展名」排最后，组内路径排序', () => {
    expect(groupByExtension(['b.png', 'a.java', 'B.PNG', '.gitignore', 'c', 'a.md'])).toEqual([
      { ext: 'java', files: ['a.java'] },
      { ext: 'md', files: ['a.md'] },
      { ext: 'png', files: ['B.PNG', 'b.png'] },
      { ext: '无扩展名', files: ['.gitignore', 'c'] },
    ]);
    expect(groupByExtension([])).toEqual([]);
  });
});
