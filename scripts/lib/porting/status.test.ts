// 覆盖率：声明接到条目上以后，条目、类型、包和仓库各是什么状态，比例怎么算。
import { describe, expect, it } from 'vitest';
import { summaryJsonOf, statusLines, renderCoverageMd } from './coverage-report.ts';
import type { IndexNode } from './index-reader.ts';
import { excludeIds } from './exclude.ts';
import { javaFileOf } from './ledger.ts';
import {
  classCountsOf,
  computeCoverage,
  countsOf,
  packageOf,
  summaryOf,
  type Hit,
} from './status.ts';
import type {
  ClaimSource,
  ExcludeEntry,
  Issue,
  ItemStatus,
  Ledger,
  LedgerRepo,
  Marker,
} from './types.ts';

const GAME = 'original/game';
const P = `original/game:src/com/example/Hero.java#`;
const HERO_CLASS = `${P}Hero`;
const CTOR = `${P}Hero@7`;
const READY = `${P}ready@10`;
const READY_OVERLOAD = `${P}ready@14`;
const ACT_INTERACT = `${P}actInteract@18`;
const DOOM = `${P}Doom`;
const ON_DEATH = `${P}onDeath@28`;
const KIND = `${P}Kind`;
const MOB_ACT = `${GAME}:src/com/example/Mob.java#act@3`;

function node(
  kind: string,
  name: string,
  qualifiedName: string,
  lines: readonly [number, number],
): IndexNode {
  return { kind, name, qualifiedName, startLine: lines[0], endLine: lines[1], signature: '' };
}

/** Hero.java：类里有构造器、两个 ready 重载、actInteract、嵌套类 Doom（一个方法）与没有方法的枚举 Kind。 */
const HERO_NODES: readonly IndexNode[] = [
  node('file', 'Hero.java', 'src/com/example/Hero.java', [1, 36]),
  node('class', 'Hero', 'com.example::Hero', [3, 36]),
  node('field', 'STR', 'com.example::Hero::STR', [4, 4]),
  node('method', 'Hero', 'com.example::Hero::Hero', [7, 8]),
  node('method', 'ready', 'com.example::Hero::ready', [10, 11]),
  node('method', 'ready', 'com.example::Hero::ready', [14, 15]),
  node('method', 'actInteract', 'com.example::Hero::actInteract', [18, 24]),
  node('class', 'Doom', 'com.example::Hero::Doom', [26, 30]),
  node('method', 'onDeath', 'com.example::Hero::Doom::onDeath', [28, 29]),
  node('enum', 'Kind', 'com.example::Hero::Kind', [32, 35]),
];

function repoOf(java: readonly LedgerRepo['java'][number][]): LedgerRepo {
  return {
    repo: GAME,
    commit: 'aaaa1111',
    files: java.length,
    byExtension: { java: java.length },
    resources: [],
    java,
  };
}

function ledgerOf(): Ledger {
  return {
    repos: [
      repoOf([
        javaFileOf(`${GAME}:src/com/example/Hero.java`, 'src/com/example/Hero.java', HERO_NODES, 36)
          .record,
        javaFileOf(
          `${GAME}:src/com/example/Mob.java`,
          'src/com/example/Mob.java',
          [
            node('file', 'Mob.java', 'src/com/example/Mob.java', [1, 10]),
            node('class', 'Mob', 'com.example::Mob', [1, 10]),
            node('method', 'act', 'com.example::Mob::act', [3, 4]),
          ],
          10,
        ).record,
        javaFileOf(
          `${GAME}:src/Level.java`,
          'src/Level.java',
          [
            node('file', 'Level.java', 'src/Level.java', [1, 5]),
            node('class', 'Level', 'src::Level', [1, 5]),
          ],
          5,
        ).record,
      ]),
    ],
  };
}

const source = (file: string, marker: Marker, line = 1): ClaimSource => ({
  file,
  line,
  col: 7,
  marker,
});

const hit = (id: string, file: string, marker: Marker = '对应'): Hit => ({
  id,
  source: source(file, marker),
});

/** 不排除任何条目时直接算；要排除时先经 excludeIds。 */
function coverageOf(hits: readonly Hit[], entries: readonly ExcludeEntry[] = []) {
  const ledger = ledgerOf();
  const excluded = excludeIds(ledger, entries);
  expect(excluded.errors).toEqual([]);
  const coverage = computeCoverage(ledger, hits, excluded.ids);
  const statusOf = (id: string): ItemStatus | undefined =>
    coverage.items.find((item) => item.id === id)?.status;
  return { coverage, statusOf };
}

describe('条目的状态', () => {
  it('没有任何声明时全部未开始，比例是 0', () => {
    const { coverage } = coverageOf([]);
    expect(coverage.summary).toEqual({
      types: 5,
      methods: 6,
      started: 0,
      verified: 0,
      excluded: 0,
      untouched: 11,
      classes: { untouched: 5, ongoing: 0, complete: 0, verified: 0, excluded: 0 },
      portedRate: 0,
      verifiedRate: 0,
    });
    expect(coverage.excluded).toEqual([]);
    expect(coverage.conflicts).toEqual([]);
  });

  it('「对应」声明命中的条目是已移植，并记下声明在哪里', () => {
    const { coverage, statusOf } = coverageOf([hit(READY, 'src/hero/Hero.ts')]);
    expect(statusOf(READY)).toBe('已移植');
    expect(statusOf(READY_OVERLOAD)).toBe('未开始');
    expect(coverage.items.find((item) => item.id === READY)).toEqual({
      id: READY,
      status: '已移植',
      sources: [source('src/hero/Hero.ts', '对应')],
    });
    expect(coverage.summary.started).toBe(1);
  });

  it('重载分开算：两个同名方法只声明一个行号时另一个还是未开始', () => {
    const { coverage, statusOf } = coverageOf([hit(READY, 'src/hero/Hero.ts')]);
    expect(statusOf(READY_OVERLOAD)).toBe('未开始');
    expect(coverage.summary.started).toBe(1);
    expect(coverage.summary.untouched).toBe(10);
  });

  it('「覆盖」声明命中的条目是已验证；同一个条目两种声明都有时算已验证', () => {
    const { coverage, statusOf } = coverageOf([
      hit(ON_DEATH, 'src/Doom.test.ts', '覆盖'),
      hit(READY, 'src/hero/Hero.ts'),
      hit(READY, 'src/hero/Hero.test.ts', '覆盖'),
    ]);
    expect(statusOf(ON_DEATH)).toBe('已验证');
    expect(statusOf(READY)).toBe('已验证');
    expect(coverage.items.find((item) => item.id === READY)?.sources).toHaveLength(2);
    expect(coverage.summary.verified).toBe(2);
  });

  it('排除优先于声明；被排除的条目又有声明时记为冲突', () => {
    const entry: ExcludeEntry = {
      repo: GAME,
      file: 'src/com/example/Hero.java',
      name: 'ready',
      reason: '不做',
    };
    const { coverage, statusOf } = coverageOf([hit(READY, 'src/hero/Hero.ts')], [entry]);
    expect(statusOf(READY_OVERLOAD)).toBe('排除');
    expect(statusOf(READY)).toBe('排除');
    expect(coverage.excluded).toEqual([
      { id: READY, reason: '不做' },
      { id: READY_OVERLOAD, reason: '不做' },
    ]);
    expect(coverage.conflicts).toEqual([
      {
        ...source('src/hero/Hero.ts', '对应'),
        message: '这个条目已经排除（不做），这里又声明了它',
      },
    ]);
    expect(coverage.summary.excluded).toBe(2);
    expect(coverage.summary.started).toBe(0);
  });

  it('方法条目没有类状态，类型条目有', () => {
    const { coverage } = coverageOf([]);
    expect(coverage.items.find((item) => item.id === READY)).toEqual({
      id: READY,
      status: '未开始',
    });
    expect(coverage.items.find((item) => item.id === HERO_CLASS)).toEqual({
      id: HERO_CLASS,
      status: '未开始',
      classStatus: '未开始',
    });
  });
});

describe('类的状态从它的方法推', () => {
  const heroMethods = [CTOR, READY, READY_OVERLOAD, ACT_INTERACT];

  it('一个方法都没开始：未开始，哪怕类型自己被声明了', () => {
    const { coverage } = coverageOf([hit(HERO_CLASS, 'src/hero/Hero.ts')]);
    const hero = coverage.items.find((item) => item.id === HERO_CLASS);
    expect(hero?.classStatus).toBe('未开始');
    expect(hero?.status).toBe('已移植');
  });

  it('做了一部分：进行', () => {
    const { coverage } = coverageOf([hit(READY, 'src/hero/Hero.ts')]);
    expect(coverage.items.find((item) => item.id === HERO_CLASS)?.classStatus).toBe('进行');
  });

  it('全部移植了：完成，嵌套类型的方法不算外层类型的', () => {
    const { coverage } = coverageOf(heroMethods.map((id) => hit(id, 'src/hero/Hero.ts')));
    const classOf = (id: string) => coverage.items.find((item) => item.id === id)?.classStatus;
    expect(classOf(HERO_CLASS)).toBe('完成');
    expect(classOf(DOOM)).toBe('未开始');
  });

  it('全部有测试：已验证；有的只有移植声明时是完成', () => {
    const verified = heroMethods.map((id) => hit(id, 'src/hero/Hero.test.ts', '覆盖'));
    expect(
      coverageOf(verified).coverage.items.find((item) => item.id === HERO_CLASS)?.classStatus,
    ).toBe('已验证');
    const mixed = [...verified.slice(1), hit(CTOR, 'src/hero/Hero.ts')];
    expect(
      coverageOf(mixed).coverage.items.find((item) => item.id === HERO_CLASS)?.classStatus,
    ).toBe('完成');
  });

  it('排除的方法不计入：其余方法都移植了就是完成；类型自己被排除就是排除', () => {
    const entry: ExcludeEntry = {
      repo: GAME,
      file: 'src/com/example/Hero.java',
      name: 'actInteract',
      reason: '不做',
    };
    const hits = [CTOR, READY, READY_OVERLOAD].map((id) => hit(id, 'src/hero/Hero.ts'));
    expect(
      coverageOf(hits, [entry]).coverage.items.find((item) => item.id === HERO_CLASS)?.classStatus,
    ).toBe('完成');
    const whole: ExcludeEntry = { repo: GAME, file: 'src/com/example/Hero.java', reason: '不移植' };
    expect(
      coverageOf([], [whole]).coverage.items.find((item) => item.id === HERO_CLASS)?.classStatus,
    ).toBe('排除');
  });

  it('没有方法的类型用自己的状态', () => {
    const classOf = (hits: readonly Hit[]) =>
      coverageOf(hits).coverage.items.find((item) => item.id === KIND)?.classStatus;
    expect(classOf([])).toBe('未开始');
    expect(classOf([hit(KIND, 'src/hero/Kind.ts')])).toBe('完成');
    expect(classOf([hit(KIND, 'src/hero/Kind.test.ts', '覆盖')])).toBe('已验证');
  });
});

describe('汇总', () => {
  it('比例的分母是类型加方法，不含排除的条目', () => {
    const entry: ExcludeEntry = {
      repo: GAME,
      file: 'src/com/example/Hero.java',
      name: 'actInteract',
      reason: '不做',
    };
    const { coverage } = coverageOf([hit(READY, 'src/hero/Hero.ts')], [entry]);
    // 11 个条目，排除 1 个，分母是 10。
    expect(coverage.summary.portedRate).toBeCloseTo(0.1);
    expect(coverage.summary.verifiedRate).toBe(0);
  });

  it('已移植比例的分子含已验证的条目', () => {
    const { coverage } = coverageOf([
      hit(READY, 'src/hero/Hero.ts'),
      hit(MOB_ACT, 'src/mobs/Mob.test.ts', '覆盖'),
    ]);
    expect(coverage.summary.portedRate).toBeCloseTo(2 / 11);
    expect(coverage.summary.verifiedRate).toBeCloseTo(1 / 11);
  });

  it('按仓库汇总，再按包分组，包是文件所在的目录', () => {
    const { coverage } = coverageOf([hit(MOB_ACT, 'src/mobs/Mob.ts')]);
    expect(coverage.byRepo).toHaveLength(1);
    const repo = coverage.byRepo[0];
    expect(repo?.repo).toBe(GAME);
    expect(repo?.started).toBe(1);
    expect(repo?.packages.map((pkg) => [pkg.pkg, pkg.files, pkg.started])).toEqual([
      ['src', 1, 0],
      ['src/com/example', 2, 1],
    ]);
    expect(packageOf('Level.java')).toBe('（根目录）');
  });

  it('没有任何条目时比例是 0，不是 NaN', () => {
    expect(summaryOf([])).toMatchObject({ portedRate: 0, verifiedRate: 0 });
    expect(countsOf([])).toEqual({
      types: 0,
      methods: 0,
      started: 0,
      verified: 0,
      excluded: 0,
      untouched: 0,
    });
    expect(classCountsOf([])).toEqual({
      untouched: 0,
      ongoing: 0,
      complete: 0,
      verified: 0,
      excluded: 0,
    });
  });

  it('终端汇总与 coverage.md 列出数字和声明来源', () => {
    const { coverage } = coverageOf([
      hit(READY, 'src/hero/Hero.ts'),
      hit(ON_DEATH, 'src/doom/Doom.test.ts', '覆盖'),
    ]);
    const lines = statusLines(coverage).join('\n');
    expect(lines).toContain('已移植 1');
    expect(lines).toContain('已验证 1');
    expect(lines).toContain('未开始 9');
    expect(lines).toContain('进行 1');
    const md = renderCoverageMd(coverage, ledgerOf());
    expect(md).toContain('# 移植覆盖率');
    expect(md).toContain('src/hero/Hero.ts');
    expect(md).toContain('src/doom/Doom.test.ts');
  });

  it('只有覆盖声明、没有对应声明的条目：终端汇总、coverage.md、--json 的 counts 里都有', () => {
    const { coverage } = coverageOf([]);
    const issue: Issue = {
      file: 'src/doom/Doom.test.ts',
      line: 1,
      col: 7,
      message: `条目 ${ON_DEATH} 只有测试的「覆盖：」声明，没有任何源文件的「对应」声明。在对应源文件开头的「对应」里补上它，或去掉测试里的这条。`,
    };
    const title = '只有覆盖声明、没有对应声明的条目';
    const withIssue = { ...coverage, testOnly: [issue] };
    expect(statusLines(withIssue).join('\n')).toContain(
      `${title}：1 处\n  src/doom/Doom.test.ts:1:7 条目 ${ON_DEATH} 只有测试的「覆盖：」声明`,
    );
    const md = renderCoverageMd(withIssue, ledgerOf());
    expect(md).toContain(
      `## ${title}\n- \`src/doom/Doom.test.ts:1:7\`：条目 ${ON_DEATH} 只有测试的「覆盖：」声明`,
    );
    expect(summaryJsonOf(withIssue).counts).toEqual({
      unresolved: 0,
      conflicts: 0,
      testOnly: 1,
      ignored: 0,
      errors: 0,
    });
    // 没有这样的条目时：终端写着 0 处，coverage.md 的这一节写着「没有。」。
    expect(statusLines(coverage).join('\n')).toContain(`${title}：0 处`);
    expect(renderCoverageMd(coverage, ledgerOf())).toContain(`## ${title}\n没有。`);
  });

  it('--json 的汇总里有总数与各类问题的个数', () => {
    const { coverage } = coverageOf([hit(READY, 'src/hero/Hero.ts')]);
    const json = summaryJsonOf(coverage);
    expect(json.summary.started).toBe(1);
    expect(json.summary.classes.ongoing).toBe(1);
    expect(json.byRepo[0]?.repo).toBe(GAME);
    expect(json.counts).toEqual({
      unresolved: 0,
      conflicts: 0,
      testOnly: 0,
      ignored: 0,
      errors: 0,
    });
  });
});
