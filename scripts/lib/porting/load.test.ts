// load.ts：读 porting.ignore/ 下生成好的两个文件。形状在 shape.ts 核对，读进来的对象原样交出去；清单还要和锁里钉住的提交对得上。
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { COVERAGE_JSON, LEDGER_JSON, loadCoverage, loadLedger, OUTPUT_DIR } from './load.ts';

const COMMIT = 'aaaa1111bbbb2222cccc3333dddd4444eeee5555';
const OTHER = 'ffff0000ffff0000ffff0000ffff0000ffff0000';
const REPO = 'original/pixel-dungeon';
const FILE = 'src/com/example/Hero.java';
const PREFIX = `${REPO}:${FILE}`;
/** 一份最小的清单：一个仓库，一个文件，一个类。 */
const LEDGER = {
  repos: [
    {
      repo: REPO,
      commit: COMMIT,
      files: 1,
      byExtension: { java: 1 },
      resources: [],
      java: [
        {
          file: FILE,
          lines: 3,
          parsed: true,
          types: 1,
          methods: 0,
          fields: 0,
          constants: 0,
          enumMembers: 0,
          anonymousClasses: 0,
          anonymousMethods: 0,
          items: [
            {
              id: `${PREFIX}#Hero`,
              kind: 'class',
              name: 'Hero',
              owner: null,
              startLine: 1,
              endLine: 3,
              declEndLine: 1,
              fields: 0,
              constants: 0,
              enumMembers: 0,
              anonymous: 0,
            },
          ],
        },
      ],
    },
  ],
};
const COVERAGE = {
  summary: {},
  byRepo: [],
  items: [{ id: `${PREFIX}#Hero`, kind: 'class', status: '未开始', classStatus: '未开始' }],
  excluded: [],
  unresolved: [],
  conflicts: [],
  testOnly: [],
  ignored: [],
  errors: [],
  repos: [{ repo: REPO, commit: COMMIT }],
};
const STATUSES = '「未开始」、「已移植」、「已验证」、「排除」之一';
const KINDS =
  '「class」、「interface」、「enum」、「method」、「field」、「constant」、「enumMember」之一';
const STALE = '清单过期了，重新跑 pnpm run porting generate。';

let root: string;
let errors: string[];

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'porting-load-'));
  errors = [];
  mkdirSync(join(root, OUTPUT_DIR));
});
afterEach(() => {
  rmSync(root, { recursive: true, force: true });
});

describe('loadLedger', () => {
  const put = (value: unknown): void => {
    writeFileSync(join(root, OUTPUT_DIR, LEDGER_JSON), JSON.stringify(value));
  };
  const lock = (entries: Record<string, { commit: string }>): void => {
    writeFileSync(join(root, 'upstream.lock.json'), JSON.stringify(entries));
  };

  it('文件缺了：说先跑 generate，返回 null', () => {
    expect(loadLedger(root, errors)).toBeNull();
    expect(errors).toEqual(['没有 porting.ignore/ledger.json，先跑 pnpm run porting generate。']);
  });

  it('内容不是 JSON：错误里带文件路径', () => {
    writeFileSync(join(root, OUTPUT_DIR, LEDGER_JSON), '{');
    expect(loadLedger(root, errors)).toBeNull();
    expect(errors).toHaveLength(1);
    expect(errors[0]).toContain(`${join(root, OUTPUT_DIR, LEDGER_JSON)} 不是合法的 JSON：`);
  });

  it('形状不对：逐处列出来，最后说先重新跑 generate，返回 null', () => {
    put({ repos: [{ repo: 5 }] });
    expect(loadLedger(root, errors)).toBeNull();
    expect(errors).toEqual([
      'ledger.json 的形状不对：repos[0].repo: 必须是字符串，现在是「5」',
      'ledger.json 的形状不对：repos[0]: 缺少必填的属性 commit',
      'ledger.json 的形状不对：repos[0]: 缺少必填的属性 java',
      'porting.ignore/ledger.json 的形状不对，先重新跑 pnpm run porting generate。',
    ]);
  });

  it('问题超过 20 处时只列前 20 处，再说一共多少处', () => {
    put({ repos: Array.from({ length: 25 }, (_, index) => ({ repo: `r${index}` })) });
    expect(loadLedger(root, errors)).toBeNull();
    expect(errors).toHaveLength(22);
    expect(errors[0]).toBe('ledger.json 的形状不对：repos[0]: 缺少必填的属性 commit');
    expect(errors[19]).toBe('ledger.json 的形状不对：repos[9]: 缺少必填的属性 java');
    expect(errors.slice(20)).toEqual([
      '……共 50 条。',
      'porting.ignore/ledger.json 的形状不对，先重新跑 pnpm run porting generate。',
    ]);
  });

  it('类型条目没有 declEndLine 的旧格式清单：算形状不对，说先重新跑 generate，返回 null', () => {
    // 旧代码生成的清单：类型条目没有 declEndLine，也没有属性条目。读进来照常算比例不会有人发现，所以在这里拦下。
    const legacy = {
      repos: [
        {
          repo: REPO,
          commit: COMMIT,
          java: [
            {
              file: FILE,
              items: [
                { id: `${PREFIX}#Hero`, kind: 'class', name: 'Hero', startLine: 1, endLine: 3 },
              ],
            },
          ],
        },
      ],
    };
    put(legacy);
    expect(loadLedger(root, errors)).toBeNull();
    expect(errors).toEqual([
      'ledger.json 的形状不对：repos[0].java[0].items[0]: 缺少必填的属性 declEndLine',
      'porting.ignore/ledger.json 的形状不对，先重新跑 pnpm run porting generate。',
    ]);
  });

  it('清单里条目的 kind 缺了或不是认识的种类：算形状不对，说先重新跑 generate，返回 null', () => {
    put({
      repos: [
        {
          repo: REPO,
          commit: COMMIT,
          java: [
            {
              file: FILE,
              items: [
                { id: `${PREFIX}#Hero`, kind: 'class', declEndLine: 1 },
                { id: `${PREFIX}#STR@2`, name: 'STR' },
              ],
            },
          ],
        },
      ],
    });
    expect(loadLedger(root, errors)).toBeNull();
    expect(errors).toEqual([
      'ledger.json 的形状不对：repos[0].java[0].items[1]: 缺少必填的属性 kind',
      'porting.ignore/ledger.json 的形状不对，先重新跑 pnpm run porting generate。',
    ]);

    errors = [];
    put({
      repos: [
        {
          repo: REPO,
          commit: COMMIT,
          java: [{ file: FILE, items: [{ id: `${PREFIX}#STR@2`, kind: '成员' }] }],
        },
      ],
    });
    expect(loadLedger(root, errors)).toBeNull();
    expect(errors).toEqual([
      `ledger.json 的形状不对：repos[0].java[0].items[0].kind: 必须是${KINDS}，现在是「成员」`,
      'porting.ignore/ledger.json 的形状不对，先重新跑 pnpm run porting generate。',
    ]);
  });

  it('形状对：交回去的就是读进来的那个对象，多出来的字段也在；提交和锁里钉住的一样', () => {
    lock({ [REPO]: { commit: COMMIT } });
    const raw = {
      generatedAt: '2026-01-01',
      repos: [{ ...LEDGER.repos[0], extra: '多出来的字段' }],
    };
    put(raw);
    expect(loadLedger(root, errors)).toEqual(raw);
    expect(errors).toEqual([]);
  });

  it('清单里的提交和锁里钉住的不一样：算过期', () => {
    lock({ [REPO]: { commit: OTHER } });
    put(LEDGER);
    expect(loadLedger(root, errors)).toBeNull();
    expect(errors).toEqual([
      `清单里 ${REPO} 的提交（${COMMIT.slice(0, 7)}）和 upstream.lock.json 钉住的（${OTHER.slice(0, 7)}）不一样，${STALE}`,
    ]);
  });

  it('锁里钉住的仓库清单里没有、清单里的仓库锁里没有：都算过期', () => {
    lock({ [REPO]: { commit: COMMIT }, 'original/PD-classes': { commit: OTHER } });
    put(LEDGER);
    expect(loadLedger(root, errors)).toBeNull();
    expect(errors).toEqual([`清单里没有 original/PD-classes，${STALE}`]);

    errors = [];
    lock({ [REPO]: { commit: COMMIT } });
    put({ repos: [...LEDGER.repos, { ...LEDGER.repos[0], repo: 'original/extra' }] });
    expect(loadLedger(root, errors)).toBeNull();
    expect(errors).toEqual([`清单里有 original/extra，upstream.lock.json 没有钉住它，${STALE}`]);
  });
});

describe('loadCoverage', () => {
  const put = (value: unknown): void => {
    writeFileSync(join(root, OUTPUT_DIR, COVERAGE_JSON), JSON.stringify(value));
  };

  it('文件缺了：说先跑 status，返回 null', () => {
    expect(loadCoverage(root, errors)).toBeNull();
    expect(errors).toEqual(['没有 porting.ignore/coverage.json，先跑 pnpm run porting status。']);
  });

  it('条目的状态不合法：列出来，最后说先重新跑 status', () => {
    put({ ...COVERAGE, items: [{ id: `${PREFIX}#Hero`, kind: 'class', status: '完成' }] });
    expect(loadCoverage(root, errors)).toBeNull();
    expect(errors).toEqual([
      `coverage.json 的形状不对：items[0].status: 必须是${STATUSES}，现在是「完成」`,
      'porting.ignore/coverage.json 的形状不对，先重新跑 pnpm run porting status。',
    ]);
  });

  it('条目的 kind 缺了或不是认识的种类（旧代码生成的覆盖率）：算形状不对，说先重新跑 status，返回 null', () => {
    put({ ...COVERAGE, items: [{ id: `${PREFIX}#Hero`, status: '未开始' }] });
    expect(loadCoverage(root, errors)).toBeNull();
    expect(errors).toEqual([
      'coverage.json 的形状不对：items[0]: 缺少必填的属性 kind',
      'porting.ignore/coverage.json 的形状不对，先重新跑 pnpm run porting status。',
    ]);

    errors = [];
    put({
      ...COVERAGE,
      items: [{ id: `${PREFIX}#Hero`, kind: '成员', status: '未开始' }],
    });
    expect(loadCoverage(root, errors)).toBeNull();
    expect(errors[0]).toBe(
      'coverage.json 的形状不对：items[0].kind: 必须是「class」、「interface」、「enum」、「method」、「field」、「constant」、「enumMember」之一，现在是「成员」',
    );
  });

  it('形状对：原样交出去，不看清单的提交', () => {
    put(COVERAGE);
    expect(loadCoverage(root, errors)).toEqual(COVERAGE);
    expect(errors).toEqual([]);
  });
});
