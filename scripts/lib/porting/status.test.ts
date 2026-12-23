// 覆盖率：声明接到条目上以后，条目、类型、包和仓库各是什么状态，比例怎么算；字段与常量和方法一样算条目。
import { describe, expect, it } from 'vitest';
import { summaryJsonOf, statusLines, renderCoverageMd } from './coverage-report.ts';
import type { IndexNode } from '../refs/index-reader.ts';
import { excludeIds } from './exclude.ts';
import { javaFileOf } from './ledger.ts';
import { isAttributeItem } from '../refs/kinds.ts';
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
const STR = `${P}STR@4`;
const TXT = `${P}TXT@5`;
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

/**
 * Hero.java：类里有字段 STR、常量 TXT、构造器、两个 ready 重载、actInteract，
 * 嵌套类 Doom（一个方法）与一个方法和属性都没有的枚举 Kind；
 * actInteract 里有一个匿名类，匿名类里声明了一个字段。
 */
const HERO_NODES: readonly IndexNode[] = [
  node('file', 'Hero.java', 'src/com/example/Hero.java', [1, 36]),
  node('class', 'Hero', 'com.example::Hero', [3, 36]),
  node('field', 'STR', 'com.example::Hero::STR', [4, 4]),
  node('constant', 'TXT', 'com.example::Hero::TXT', [5, 5]),
  node('method', 'Hero', 'com.example::Hero::Hero', [7, 8]),
  node('method', 'ready', 'com.example::Hero::ready', [10, 11]),
  node('method', 'ready', 'com.example::Hero::ready', [14, 15]),
  node('method', 'actInteract', 'com.example::Hero::actInteract', [18, 24]),
  // 匿名类和它里面声明的字段：不单列成条目，只算进文件级的字段数。
  node('class', '<Button$anon@20>', 'com.example::Hero::actInteract::<Button$anon@20>', [19, 21]),
  node('field', 'count', 'com.example::Hero::actInteract::<Button$anon@20>::count', [20, 20]),
  node('class', 'Doom', 'com.example::Hero::Doom', [26, 30]),
  node('method', 'onDeath', 'com.example::Hero::Doom::onDeath', [28, 29]),
  node('enum', 'Kind', 'com.example::Hero::Kind', [32, 35]),
];

/** HERO_NODES 对应的文件内容，36 行。 */
const HERO_TEXT = [
  'package com.example;',
  '',
  'public class Hero {',
  '\tpublic String STR;',
  '\tpublic static final String TXT = "x";',
  '',
  '\tpublic Hero() {',
  '\t}',
  '',
  '\tpublic boolean ready() {',
  '\t\treturn true;',
  '\t}',
  '',
  '\tpublic boolean ready( int n ) {',
  '\t\treturn true;',
  '\t}',
  '',
  '\tpublic void actInteract() {',
  '\t\tButton b = new Button() {',
  '\t\t\tpublic int count;',
  '\t\t};',
  '\t\t// 方法体',
  '\t\t// 占了好几行',
  '\t\t// 才结束',
  '\t}',
  '',
  '\tpublic class Doom {',
  '',
  '\t\tpublic void onDeath() {',
  '\t\t}',
  '\t}',
  '',
  '\tpublic enum Kind {',
  '\t\tA, B',
  '',
  '\t}',
  '}',
].join('\n');

/** Mob.java 的内容，10 行。 */
const MOB_TEXT = [
  'public class Mob {',
  '',
  '\tpublic boolean act() {',
  '\t\treturn true;',
  '\t}',
  '',
  '',
  '',
  '',
  '}',
].join('\n');

/** Level.java 的内容，5 行：一个方法和属性都没有的类。 */
const LEVEL_TEXT = ['public class Level {', '', '', '', '}'].join('\n');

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
        javaFileOf(
          `${GAME}:src/com/example/Hero.java`,
          'src/com/example/Hero.java',
          HERO_NODES,
          HERO_TEXT,
        ).record,
        javaFileOf(
          `${GAME}:src/com/example/Mob.java`,
          'src/com/example/Mob.java',
          [
            node('file', 'Mob.java', 'src/com/example/Mob.java', [1, 10]),
            node('class', 'Mob', 'com.example::Mob', [1, 10]),
            node('method', 'act', 'com.example::Mob::act', [3, 4]),
          ],
          MOB_TEXT,
        ).record,
        javaFileOf(
          `${GAME}:src/Level.java`,
          'src/Level.java',
          [
            node('file', 'Level.java', 'src/Level.java', [1, 5]),
            node('class', 'Level', 'src::Level', [1, 5]),
          ],
          LEVEL_TEXT,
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
      attributes: 2,
      started: 0,
      verified: 0,
      testable: 6,
      tested: 0,
      excluded: 0,
      untouched: 13,
      classes: { untouched: 5, ongoing: 0, complete: 0, verified: 0, excluded: 0 },
      portedRate: 0,
      testedRate: 0,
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
      kind: 'method',
      status: '已移植',
      testable: true,
      sources: [source('src/hero/Hero.ts', '对应')],
    });
    expect(coverage.summary.started).toBe(1);
  });

  it('重载分开算：两个同名方法只声明一个行号时另一个还是未开始', () => {
    const { coverage, statusOf } = coverageOf([hit(READY, 'src/hero/Hero.ts')]);
    expect(statusOf(READY_OVERLOAD)).toBe('未开始');
    expect(coverage.summary.started).toBe(1);
    expect(coverage.summary.untouched).toBe(12);
  });

  it('「覆盖」声明命中的条目是已验证，字段也一样；同一个条目两种声明都有时算已验证', () => {
    const { coverage, statusOf } = coverageOf([
      hit(ON_DEATH, 'src/Doom.test.ts', '覆盖'),
      hit(READY, 'src/hero/Hero.ts'),
      hit(READY, 'src/hero/Hero.test.ts', '覆盖'),
      hit(STR, 'src/hero/Hero.test.ts', '覆盖'),
    ]);
    expect(statusOf(ON_DEATH)).toBe('已验证');
    expect(statusOf(READY)).toBe('已验证');
    expect(statusOf(STR)).toBe('已验证');
    expect(coverage.items.find((item) => item.id === READY)?.sources).toHaveLength(2);
    expect(coverage.summary.verified).toBe(3);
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
        // 每条都写明是哪个条目（文件、种类、名字、行段），和「接不上」「冲突」两类问题的写法一致。
        message: 'src/com/example/Hero.java 方法 `ready` L10–11 已经排除（不做），这里又声明了它',
      },
    ]);
    expect(coverage.summary.excluded).toBe(2);
    expect(coverage.summary.started).toBe(0);
  });

  it('方法与属性条目没有类状态，类型条目有；条目的种类记在条目上', () => {
    const { coverage } = coverageOf([]);
    expect(coverage.items.find((item) => item.id === READY)).toEqual({
      id: READY,
      kind: 'method',
      status: '未开始',
      testable: true,
    });
    expect(coverage.items.find((item) => item.id === STR)).toEqual({
      id: STR,
      kind: 'field',
      status: '未开始',
    });
    expect(coverage.items.find((item) => item.id === HERO_CLASS)).toEqual({
      id: HERO_CLASS,
      kind: 'class',
      status: '未开始',
      classStatus: '未开始',
      classTestable: 4,
      classTested: 0,
    });
  });
});

describe('类的状态从它直接声明的条目推', () => {
  const heroAttributes = [CTOR, READY, READY_OVERLOAD, ACT_INTERACT, STR, TXT];
  const classOf = (hits: readonly Hit[], entries: readonly ExcludeEntry[] = []) =>
    coverageOf(hits, entries).coverage.items.find((item) => item.id === HERO_CLASS)?.classStatus;

  it('一个方法和属性都没开始：未开始，哪怕类型自己被声明了', () => {
    const { coverage } = coverageOf([hit(HERO_CLASS, 'src/hero/Hero.ts')]);
    const hero = coverage.items.find((item) => item.id === HERO_CLASS);
    expect(hero?.classStatus).toBe('未开始');
    expect(hero?.status).toBe('已移植');
  });

  it('做了一部分：进行', () => {
    const { coverage } = coverageOf([hit(READY, 'src/hero/Hero.ts')]);
    expect(coverage.items.find((item) => item.id === HERO_CLASS)?.classStatus).toBe('进行');
  });

  it('方法都移植了、常量还没开始：进行', () => {
    const hits = [CTOR, READY, READY_OVERLOAD, ACT_INTERACT, STR].map((id) =>
      hit(id, 'src/hero/Hero.ts'),
    );
    expect(classOf(hits)).toBe('进行');
  });

  it('全部移植了：完成，嵌套类型里的条目不算外层类型的', () => {
    const { coverage } = coverageOf(heroAttributes.map((id) => hit(id, 'src/hero/Hero.ts')));
    const classOf = (id: string) => coverage.items.find((item) => item.id === id)?.classStatus;
    expect(classOf(HERO_CLASS)).toBe('完成');
    expect(classOf(DOOM)).toBe('未开始');
  });

  it('全部有测试：已验证；有的只有移植声明时是完成', () => {
    const verified = heroAttributes.map((id) => hit(id, 'src/hero/Hero.test.ts', '覆盖'));
    expect(
      coverageOf(verified).coverage.items.find((item) => item.id === HERO_CLASS)?.classStatus,
    ).toBe('已验证');
    const mixed = [...verified.slice(1), hit(CTOR, 'src/hero/Hero.ts')];
    expect(
      coverageOf(mixed).coverage.items.find((item) => item.id === HERO_CLASS)?.classStatus,
    ).toBe('完成');
  });

  it('字段、常量不要求测试：可测试的方法都有测试就是已验证', () => {
    const methods = [CTOR, READY, READY_OVERLOAD, ACT_INTERACT];
    const hits = [
      ...methods.map((id) => hit(id, 'src/hero/Hero.test.ts', '覆盖')),
      ...[STR, TXT].map((id) => hit(id, 'src/hero/Hero.ts')),
    ];
    expect(classOf(hits)).toBe('已验证');
  });

  it('排除的不计入：其余的都移植了就是完成，排除一个常量也一样；类型自己被排除就是排除', () => {
    const entry: ExcludeEntry = {
      repo: GAME,
      file: 'src/com/example/Hero.java',
      name: 'actInteract',
      reason: '不做',
    };
    const hits = [CTOR, READY, READY_OVERLOAD, STR, TXT].map((id) => hit(id, 'src/hero/Hero.ts'));
    expect(classOf(hits, [entry])).toBe('完成');
    const constant: ExcludeEntry = { ...entry, name: 'TXT' };
    const others = [CTOR, READY, READY_OVERLOAD, ACT_INTERACT, STR].map((id) =>
      hit(id, 'src/hero/Hero.ts'),
    );
    expect(classOf(others, [constant])).toBe('完成');
    const whole: ExcludeEntry = { repo: GAME, file: 'src/com/example/Hero.java', reason: '不移植' };
    expect(classOf([], [whole])).toBe('排除');
  });

  it('一个方法和属性都没有的类型用自己的状态', () => {
    const classOf = (hits: readonly Hit[]) =>
      coverageOf(hits).coverage.items.find((item) => item.id === KIND)?.classStatus;
    expect(classOf([])).toBe('未开始');
    // 它一个可测试的方法都没有，移植完就是已验证。
    expect(classOf([hit(KIND, 'src/hero/Kind.ts')])).toBe('已验证');
    expect(classOf([hit(KIND, 'src/hero/Kind.test.ts', '覆盖')])).toBe('已验证');
  });

  it('方法和属性全被排除的类型用自己的状态', () => {
    // Doom 只有 onDeath 一个方法、没有属性：排除它以后就没有可算的条目了。
    const onDeath: ExcludeEntry = {
      repo: GAME,
      file: 'src/com/example/Hero.java',
      name: 'onDeath',
      reason: '不做',
    };
    const doomOf = (hits: readonly Hit[], entries: readonly ExcludeEntry[]) =>
      coverageOf(hits, entries).coverage.items.find((item) => item.id === DOOM)?.classStatus;
    expect(doomOf([], [onDeath])).toBe('未开始');
    expect(doomOf([hit(DOOM, 'src/doom/Doom.ts')], [onDeath])).toBe('已验证');
    expect(doomOf([hit(DOOM, 'src/doom/Doom.test.ts', '覆盖')], [onDeath])).toBe('已验证');
  });
});

describe('汇总', () => {
  it('比例的分母是类型加方法加属性，不含排除的条目', () => {
    const entry: ExcludeEntry = {
      repo: GAME,
      file: 'src/com/example/Hero.java',
      name: 'actInteract',
      reason: '不做',
    };
    const { coverage } = coverageOf([hit(READY, 'src/hero/Hero.ts')], [entry]);
    // 13 个条目，排除 1 个，分母是 12。
    expect(coverage.summary.portedRate).toBeCloseTo(1 / 12);
    expect(coverage.summary.testedRate).toBe(0);
  });

  it('已移植比例的分子含已验证的条目', () => {
    const { coverage } = coverageOf([
      hit(READY, 'src/hero/Hero.ts'),
      hit(MOB_ACT, 'src/mobs/Mob.test.ts', '覆盖'),
    ]);
    expect(coverage.summary.portedRate).toBeCloseTo(2 / 13);
    expect(coverage.summary.testedRate).toBeCloseTo(1 / 6);
  });

  it('有测试的比例只数有方法体的方法和构造器：字段有测试、接口方法和抽象方法都不进分子分母', () => {
    const text = [
      'public abstract class Mob {',
      '\tpublic int hp;',
      '\tpublic abstract void a(',
      '\t\tint n );',
      '\tpublic void b() {',
      '\t}',
      '}',
    ].join('\n');
    const file = 'src/Mob.java';
    const record = javaFileOf(
      `${GAME}:${file}`,
      file,
      [
        node('class', 'Mob', 'src::Mob', [1, 7]),
        node('field', 'hp', 'src::Mob::hp', [2, 2]),
        node('method', 'a', 'src::Mob::a', [3, 4]),
        node('method', 'b', 'src::Mob::b', [5, 6]),
      ],
      text,
    ).record;
    const prefix = `${GAME}:${file}#`;
    const hits = ['Mob', 'hp@2', 'a@3'].map((name) => hit(prefix + name, 't.test.ts', '覆盖'));
    const coverage = computeCoverage(
      { repos: [repoOf([record])] },
      [...hits, hit(`${prefix}b@5`, 'm.ts')],
      new Map(),
    );
    expect(coverage.summary).toMatchObject({ verified: 3, testable: 1, tested: 0, testedRate: 0 });
    expect(statusLines(coverage).join('\n')).toContain('有测试的方法 0 / 1（0.00%）');
    expect(coverage.items[0]).toMatchObject({ classStatus: '完成', classTestable: 1 });
  });

  it('countsOf 按条目自己记的种类数类型、方法、属性', () => {
    const { coverage } = coverageOf([hit(READY, 'src/hero/Hero.ts'), hit(STR, 'src/hero/Hero.ts')]);
    expect(countsOf(coverage.items)).toEqual({
      types: 5,
      methods: 6,
      attributes: 2,
      started: 2,
      verified: 0,
      testable: 6,
      tested: 0,
      excluded: 0,
      untouched: 11,
    });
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
    expect(summaryOf([])).toMatchObject({ portedRate: 0, testedRate: 0 });
    expect(countsOf([])).toEqual({
      types: 0,
      methods: 0,
      attributes: 0,
      started: 0,
      verified: 0,
      testable: 0,
      tested: 0,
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
    expect(lines).toContain('类型 5、方法 6、属性 2；排除 0。');
    expect(lines).toContain('只有「对应」声明的条目 1，有「覆盖」声明的条目 1');
    expect(lines).toContain('有测试的方法 1 / 6（16.67%）');
    expect(lines).toContain('未开始 11');
    expect(lines).toContain('进行 1');
    const md = renderCoverageMd(coverage, ledgerOf());
    expect(md).toContain('# 移植覆盖率');
    // 汇总表的四行：表头、分隔行、仓库一行、合计一行。数字的列右对齐，分隔行写 ---:；范围和提交左对齐。
    const tableLines = md
      .slice(md.indexOf('## 汇总'), md.indexOf('## 类的进度'))
      .split('\n')
      .filter((line) => line.startsWith('|'));
    expect(tableLines).toEqual([
      '| 范围 | 提交 | 类型 | 方法 | 属性 | 已移植 | 有覆盖声明 | 未开始 | 排除 | 移植率 | 有测试的方法 / 可测试的方法 | 占可测试的方法 |',
      '| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |',
      `| ${GAME} | aaaa111 | 5 | 6 | 2 | 1 | 1 | 11 | 0 | 15.38% | 1 / 6 | 16.67% |`,
      '| 合计 |  | 5 | 6 | 2 | 1 | 1 | 11 | 0 | 15.38% | 1 / 6 | 16.67% |',
    ]);
    // 每一行按 | 切开后的格数都与表头相同：少写一格、多写一格都对不上。
    const headerCells = (tableLines[0] ?? '').split('|').length;
    expect(tableLines.map((line) => line.split('|').length)).toEqual(
      tableLines.map(() => headerCells),
    );
    // Hero.java 的匿名类里还声明了一个字段：它不是条目，所以文件一节写的属性数是条目数 2，
    // 不是文件级的字段、常量、枚举常量数之和 3。
    const hero = ledgerOf().repos[0]?.java[0];
    expect(hero?.fields).toBe(2);
    expect(hero?.items.filter(isAttributeItem)).toHaveLength(2);
    expect(md).toContain(
      '类型 3、方法 5、属性 2：已移植 1、有覆盖声明 1、未开始 8、排除 0；有测试的方法 1 / 5（20.00%）。',
    );
    expect(md).toContain('类的进度：未开始 1、进行 1、完成 0、已验证 1、排除 0。');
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
