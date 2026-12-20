// ledger.json 与 coverage.json 的形状守卫：只核对最上面几层，形状不对的每处记一句，写法带位置。
import { describe, expect, it } from 'vitest';
import { describe as describeValue } from './shape.ts';
import {
  coverageShapeErrors,
  fieldProblems,
  isCoverageFile,
  isLedger,
  ledgerShapeErrors,
} from './shape.ts';
import type { CoverageFile, Ledger } from './types.ts';

const COMMIT = 'aaaa1111bbbb2222cccc3333dddd4444eeee5555';
const REPO = { repo: 'original/game', commit: COMMIT, java: [] };
const LEDGER = { repos: [REPO] };
const COVERAGE = {
  summary: {},
  byRepo: [],
  items: [{ id: 'original/game:src/Hero.java#Hero', status: '已移植' }],
  excluded: [],
  unresolved: [],
  conflicts: [],
  testOnly: [],
  ignored: [],
  errors: [],
  repos: [{ repo: 'original/game', commit: COMMIT }],
};
const STATUSES = '「未开始」、「已移植」、「已验证」、「排除」之一';

describe('ledgerShapeErrors：清单的形状', () => {
  it('形状对时没有问题；更深处的字段不在这里核对', () => {
    expect(ledgerShapeErrors(JSON.parse(JSON.stringify(LEDGER)))).toEqual([]);
    // 文件里的字段、条目里的字段、多出来的字段都不核对：它们由写文件那一头的类型检查保证。
    expect(ledgerShapeErrors({ repos: [], extra: 1 })).toEqual([]);
    expect(ledgerShapeErrors({ repos: [{ ...REPO, java: [{ file: 5 }], extra: true }] })).toEqual(
      [],
    );
  });

  it('根不是对象', () => {
    expect(ledgerShapeErrors([])).toEqual(['(根): 必须是对象，现在是数组']);
    expect(ledgerShapeErrors(null)).toEqual(['(根): 必须是对象，现在是「null」']);
    expect(ledgerShapeErrors('x')).toEqual(['(根): 必须是对象，现在是「x」']);
  });

  it('repos 缺了或不是数组', () => {
    expect(ledgerShapeErrors({})).toEqual(['(根): 缺少必填的属性 repos']);
    expect(ledgerShapeErrors({ repos: {} })).toEqual(['repos: 必须是数组，现在是对象']);
  });

  it('每个仓库要有字符串的 repo 与 commit，和数组的 java', () => {
    expect(ledgerShapeErrors({ repos: [{ repo: 5 }] })).toEqual([
      'repos[0].repo: 必须是字符串，现在是「5」',
      'repos[0]: 缺少必填的属性 commit',
      'repos[0]: 缺少必填的属性 java',
    ]);
    const broken = { repos: [REPO, { ...REPO, commit: 'aaaa' }, { ...REPO, java: 'x' }] };
    expect(ledgerShapeErrors(broken)).toEqual(['repos[2].java: 必须是数组，现在是「x」']);
  });

  it('仓库不是对象时只说这一句', () => {
    expect(ledgerShapeErrors({ repos: [null, 3] })).toEqual([
      'repos[0]: 必须是对象，现在是「null」',
      'repos[1]: 必须是对象，现在是「3」',
    ]);
  });

  it('isLedger：形状对才认作清单，认作清单的就是读进来的那个对象', () => {
    const raw: unknown = { ...LEDGER, extra: '原样留着' };
    expect(isLedger(raw)).toBe(true);
    const ledger: Ledger | null = isLedger(raw) ? raw : null;
    expect(ledger).toEqual(raw);
    expect(isLedger({ repos: [{ repo: 'x' }] })).toBe(false);
  });
});

describe('coverageShapeErrors：覆盖率的形状', () => {
  it('形状对时没有问题', () => {
    expect(coverageShapeErrors(COVERAGE)).toEqual([]);
  });

  it('顶层十个键各是哪种 JSON 值：summary 是对象，其余是数组', () => {
    const missing = [
      'byRepo',
      'items',
      'excluded',
      'unresolved',
      'conflicts',
      'testOnly',
      'ignored',
      'errors',
      'repos',
    ];
    expect(coverageShapeErrors({ summary: [] })).toEqual([
      'summary: 必须是对象，现在是数组',
      ...missing.map((key) => `(根): 缺少必填的属性 ${key}`),
    ]);
    expect(coverageShapeErrors({ ...COVERAGE, summary: {}, errors: 'x' })).toEqual([
      'errors: 必须是数组，现在是「x」',
    ]);
  });

  it('少了 testOnly 这个键的旧覆盖率文件不认：说缺了哪个属性，先重新跑 status', () => {
    const legacy = Object.fromEntries(
      Object.entries(COVERAGE).filter(([key]) => key !== 'testOnly'),
    );
    expect(coverageShapeErrors(legacy)).toEqual(['(根): 缺少必填的属性 testOnly']);
    expect(isCoverageFile(legacy)).toBe(false);
  });

  it.each(['未开始', '已移植', '已验证', '排除'])('条目的状态是「%s」时算对', (status) => {
    expect(coverageShapeErrors({ ...COVERAGE, items: [{ id: 'x#A', status }] })).toEqual([]);
  });

  it('条目的状态不合法、id 不是字符串、缺 status，各记一句', () => {
    const items = [
      { id: 'x#A', status: '完成' },
      { id: 7, status: '排除' },
      { id: 'x#C' },
      { id: 'x#D', status: null },
    ];
    expect(coverageShapeErrors({ ...COVERAGE, items })).toEqual([
      `items[0].status: 必须是${STATUSES}，现在是「完成」`,
      'items[1].id: 必须是字符串，现在是「7」',
      'items[2]: 缺少必填的属性 status',
      `items[3].status: 必须是${STATUSES}，现在是「null」`,
    ]);
  });

  it('条目不是对象；items 不是数组时不再逐项核对', () => {
    expect(coverageShapeErrors({ ...COVERAGE, items: ['x'] })).toEqual([
      'items[0]: 必须是对象，现在是「x」',
    ]);
    expect(coverageShapeErrors({ ...COVERAGE, items: 'x' })).toEqual([
      'items: 必须是数组，现在是「x」',
    ]);
  });

  it('repos 里每项要有字符串的 repo 与 commit', () => {
    expect(coverageShapeErrors({ ...COVERAGE, repos: [{ repo: 'original/game' }, 'x'] })).toEqual([
      'repos[0]: 缺少必填的属性 commit',
      'repos[1]: 必须是对象，现在是「x」',
    ]);
  });

  it('isCoverageFile：形状对才认作覆盖率文件', () => {
    const raw: unknown = COVERAGE;
    expect(isCoverageFile(raw)).toBe(true);
    const coverage: CoverageFile | null = isCoverageFile(raw) ? raw : null;
    expect(coverage).toEqual(COVERAGE);
    expect(isCoverageFile({ items: [] })).toBe(false);
  });
});

describe('核对一个字段、描述一个值', () => {
  it('fieldProblems：对时是空数组，缺了说缺哪个，类型不对说现在是什么', () => {
    expect(fieldProblems('repos[0]', 'commit', 'string', 'aaaa')).toEqual([]);
    expect(fieldProblems('repos[0]', 'commit', 'string', undefined)).toEqual([
      'repos[0]: 缺少必填的属性 commit',
    ]);
    expect(fieldProblems('repos[0]', 'java', 'array', 5)).toEqual([
      'repos[0].java: 必须是数组，现在是「5」',
    ]);
    // 顶层的字段前面不写「(根).」。
    expect(fieldProblems('(根)', 'repos', 'array', 5)).toEqual(['repos: 必须是数组，现在是「5」']);
  });

  it('describe：数组与对象只说种类，别的值写在「」里，超过 40 个字符的截掉', () => {
    expect(describeValue([])).toBe('数组');
    expect(describeValue({})).toBe('对象');
    expect(describeValue(undefined)).toBe('「undefined」');
    expect(describeValue('x'.repeat(41))).toBe(`「${'x'.repeat(40)}…」`);
    expect(describeValue('x'.repeat(40))).toBe(`「${'x'.repeat(40)}」`);
  });
});
