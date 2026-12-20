// 调研覆盖的测试：成员一级用手工构造的成员表，每条「怎样才算指到」各一个用例；
// 仓库一级在临时目录里现写仓库和文档，索引与钉住提交的内容用手写的替身，不依赖工作区里的文件，也不联网。
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  aggregateCoverage,
  type JavaTree,
  listJavaTrees,
  memberCoverageOf,
  researchLinks,
} from './coverage.ts';
import type { IndexNode, IndexReader } from './index-reader.ts';
import { openIndex } from './index-reader.ts';
import { gitBlobs, type PinnedEntry } from './lock.ts';
import type { AttributeKind, AttributeItem, LedgerItem, MethodItem, TypeItem } from './members.ts';
import type { MemberLookup } from './repo-members.ts';
import { buildIndex } from './query.ts';

vi.mock('./index-reader.ts', () => ({ openIndex: vi.fn() }));
vi.mock('./lock.ts', async (importOriginal) => {
  const actual = await importOriginal<typeof import('./lock.ts')>();
  return { ...actual, gitBlobs: vi.fn() };
});

let root: string;

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'refs-coverage-'));
});

afterEach(() => {
  rmSync(root, { recursive: true, force: true });
  vi.mocked(openIndex).mockReset();
  vi.mocked(gitBlobs).mockReset();
  // 用例不另设索引时，索引是一个空索引（里面一个文件都没有）。
  vi.mocked(openIndex).mockResolvedValue(handIndex([], []));
});

/** text 也可以给字节。 */
function write(rel: string, text: string | Uint8Array): void {
  const abs = join(root, rel);
  mkdirSync(dirname(abs), { recursive: true });
  writeFileSync(abs, text);
}

// 成员表的替身：像 PointF.java 那样的一个类。
const FILE = 'com/watabou/utils/PointF.java';
const ID = `original/PD-classes:${FILE}`;

function type(
  name: string,
  startLine: number,
  endLine: number,
  declEndLine: number | null,
): TypeItem {
  return {
    id: `${ID}#${name}`,
    kind: 'class',
    name,
    owner: null,
    startLine,
    endLine,
    declEndLine,
    fields: 0,
    constants: 0,
    enumMembers: 0,
    anonymous: 0,
  };
}

function method(name: string, startLine: number, endLine: number, constructor = false): MethodItem {
  return {
    id: `${ID}#${name}@${startLine}`,
    kind: 'method',
    name,
    owner: 'PointF',
    startLine,
    endLine,
    constructor,
    signature: '',
    anonymous: 0,
  };
}

function attribute(kind: AttributeKind, name: string, line: number): AttributeItem {
  return {
    id: `${ID}#${name}@${line}`,
    kind,
    name,
    owner: 'PointF',
    startLine: line,
    endLine: line,
  };
}

// 第 20 行类声明（左花括号也在这一行）；常量 PI、字段 x、y 各占一行；三个构造器；set 的两个重载；scale。
const POINT_F: readonly LedgerItem[] = [
  type('PointF', 20, 52, 20),
  attribute('constant', 'PI', 22),
  attribute('field', 'x', 23),
  attribute('field', 'y', 24),
  method('PointF', 26, 26, true),
  method('PointF', 28, 31, true),
  method('PointF', 33, 36, true),
  method('set', 38, 41),
  method('set', 43, 46),
  method('scale', 48, 51),
];

/** 另一个文件：带注解的枚举，声明占三行（注解 55、声明 56、左花括号 57），枚举常量写在同一行。 */
const ALIGN = 'com/watabou/utils/Align.java';
const ALIGN_ITEMS: readonly LedgerItem[] = [
  {
    ...type('Align', 55, 59, 57),
    id: `original/PD-classes:${ALIGN}#Align`,
    kind: 'enum',
    enumMembers: 2,
  },
  { ...attribute('enumMember', 'LEFT', 58), id: `original/PD-classes:${ALIGN}#LEFT@58` },
  { ...attribute('enumMember', 'RIGHT', 58), id: `original/PD-classes:${ALIGN}#RIGHT@58` },
];

/** 手工的成员数据：files 是按路径排好的文件清单；membersOf 给表里有的文件。 */
function lookupOf(
  tables: ReadonlyMap<string, readonly LedgerItem[]>,
  extra: Partial<MemberLookup> = {},
): MemberLookup & { asked: readonly string[] } {
  const files = [...tables.keys()].sort();
  const asked: string[] = [];
  const lookup: MemberLookup & { asked: readonly string[] } = {
    files,
    total: [...tables.values()].reduce((sum, items) => sum + items.length, 0),
    unavailable: null,
    memberCountOf: (file) => tables.get(file)?.length ?? 0,
    membersOf: (file) => {
      asked.push(file);
      const items = tables.get(file);
      return items === undefined ? null : { items, anonymousMethodSpans: [] };
    },
    ...extra,
    asked,
  };
  return lookup;
}

function pointedOf(
  lookup: MemberLookup,
  fragments: ReadonlyMap<string, readonly string[]>,
): readonly string[] {
  // 有链接的文件里，没列进 partial 的成员就是被指到的。
  const coverage = memberCoverageOf(lookup, fragments);
  const missing = new Set(coverage.partial.flatMap((file) => file.missing.map((m) => m.id)));
  return [...fragments.keys()]
    .sort()
    .flatMap((file) => lookup.membersOf(file)?.items ?? [])
    .map((item) => item.id)
    .filter((id) => !missing.has(id));
}

describe('memberCoverageOf：一条链接怎样才算指到一个成员', () => {
  const lookup = (): MemberLookup & { asked: readonly string[] } =>
    lookupOf(
      new Map([
        [FILE, POINT_F],
        [ALIGN, ALIGN_ITEMS],
      ]),
    );

  it('链接整个落在方法里算指到这个方法', () => {
    expect(pointedOf(lookup(), new Map([[FILE, ['L49-L50']]]))).toEqual([`${ID}#scale@48`]);
    // 只写一行、正好是单行构造器的，也算整个落在里面。
    expect(pointedOf(lookup(), new Map([[FILE, ['L26']]]))).toEqual([`${ID}#PointF@26`]);
  });

  it('链接比方法大不算，哪怕只多出一行', () => {
    const coverage = memberCoverageOf(lookup(), new Map([[FILE, ['L47-L52']]]));
    expect(coverage.pointed).toBe(0);
    expect(coverage.partial).toEqual([{ file: FILE, missing: POINT_F.map(missingOf) }]);
  });

  it('链接横跨两个方法时什么都不算', () => {
    expect(pointedOf(lookup(), new Map([[FILE, ['L40-L44']]]))).toEqual([]);
  });

  it('链接盖住字段、常量的行，而且没伸进任何方法时，被盖住的都算', () => {
    expect(pointedOf(lookup(), new Map([[FILE, ['L22-L24']]]))).toEqual([
      `${ID}#PI@22`,
      `${ID}#x@23`,
      `${ID}#y@24`,
    ]);
    // 多带一行空行也一样：链接没有伸进任何一个方法。
    expect(pointedOf(lookup(), new Map([[FILE, ['L22-L25']]]))).toEqual([
      `${ID}#PI@22`,
      `${ID}#x@23`,
      `${ID}#y@24`,
    ]);
    // 再往外伸到方法上（哪怕把整个方法都盖住了），字段也不算了。
    expect(pointedOf(lookup(), new Map([[FILE, ['L22-L27']]]))).toEqual([]);
  });

  it('链接伸进方法时，它盖住的字段也不算', () => {
    // 第 38 行起是方法 set 的声明，链接到第 39 行伸进了它。
    expect(pointedOf(lookup(), new Map([[FILE, ['L23-L39']]]))).toEqual([]);
  });

  it('类声明从注解行到左花括号都被盖住才算，漏掉注解行不算', () => {
    const fragments = (range: string) => new Map([[ALIGN, [range]]]);
    expect(pointedOf(lookup(), fragments('L55-L57'))).toEqual([
      `original/PD-classes:${ALIGN}#Align`,
    ]);
    expect(pointedOf(lookup(), fragments('L56-L57'))).toEqual([]);
    // 漏掉左花括号那一行也不算。
    expect(pointedOf(lookup(), fragments('L55-L56'))).toEqual([]);
  });

  it('枚举常量按字段、常量的规则算：盖住它的行、没伸进方法就算', () => {
    expect(pointedOf(lookup(), new Map([[ALIGN, ['L58-L59']]]))).toEqual([
      `original/PD-classes:${ALIGN}#LEFT@58`,
      `original/PD-classes:${ALIGN}#RIGHT@58`,
    ]);
  });

  it('只写名字的链接指到这个名字的每个成员，重载都算；名字后面带一对空括号也一样', () => {
    expect(pointedOf(lookup(), new Map([[FILE, ['set']]]))).toEqual([
      `${ID}#set@38`,
      `${ID}#set@43`,
    ]);
    expect(pointedOf(lookup(), new Map([[FILE, ['scale()']]]))).toEqual([`${ID}#scale@48`]);
    // 与类同名的构造器和类声明自己都叫 PointF，全部算。
    expect(pointedOf(lookup(), new Map([[FILE, ['PointF']]]))).toEqual([
      `${ID}#PointF`,
      `${ID}#PointF@26`,
      `${ID}#PointF@28`,
      `${ID}#PointF@33`,
    ]);
  });

  it('名字带行号段时在同名的成员里选行段包含它的', () => {
    expect(pointedOf(lookup(), new Map([[FILE, ['set:39-40']]]))).toEqual([`${ID}#set@38`]);
    expect(pointedOf(lookup(), new Map([[FILE, ['PointF:29-30']]]))).toEqual([`${ID}#PointF@28`]);
    // 同名的成员里没有行段包含它的：什么都不算。
    expect(pointedOf(lookup(), new Map([[FILE, ['PointF:40-45']]]))).toEqual([]);
  });

  it('一个片段里逗号分开的几项取并集；同一个成员被几条链接指到只算一次', () => {
    const coverage = memberCoverageOf(
      lookup(),
      new Map([[FILE, ['scale,L22-L24', 'scale', 'L48-L51', 'x,L23']]]),
    );
    expect(coverage.pointed).toBe(4);
    const missing = coverage.partial[0]?.missing ?? [];
    expect(missing.map((member) => member.name).join(',')).toBe(
      'PointF,PointF,PointF,PointF,set,set',
    );
    // constructor 只在方法条目上有意义：构造器是 true。
    expect(missing.map((member) => member.constructor)).toEqual([
      false,
      true,
      true,
      true,
      false,
      false,
    ]);
  });

  it('遇到问题不报错，选中了什么就算什么', () => {
    const coverage = memberCoverageOf(
      lookup(),
      new Map([[FILE, ['L5-L3', 'nosuch', 'L1-L18', 'scale:99-100', 'bad item']]]),
    );
    expect(coverage.pointed).toBe(0);
    expect(coverage.unavailable).toBeNull();
  });

  it('没有片段的链接什么都不选，但文件算被引用过：它的成员都列进没指到的', () => {
    const coverage = memberCoverageOf(lookup(), new Map([[FILE, ['']]]));
    expect(coverage.pointed).toBe(0);
    expect(coverage.partial).toEqual([{ file: FILE, missing: POINT_F.map(missingOf) }]);
    expect(coverage.total).toBe(POINT_F.length + ALIGN_ITEMS.length);
  });

  it('没有链接指向的文件不问成员表，也不列进没指到的文件', () => {
    const data = lookup();
    const coverage = memberCoverageOf(data, new Map([[FILE, ['scale']]]));
    expect(data.asked).toEqual([FILE]);
    expect(coverage.partial.map((file) => file.file)).toEqual([FILE]);
  });

  it('没指到的文件按路径排，文件里的成员按起始行排', () => {
    const data = lookupOf(
      new Map([
        ['b/Z.java', POINT_F.map((item) => item)],
        [FILE, POINT_F],
      ]),
    );
    const coverage = memberCoverageOf(
      data,
      new Map([
        ['b/Z.java', ['scale']],
        [FILE, ['scale']],
      ]),
    );
    expect(coverage.partial.map((file) => file.file)).toEqual(['b/Z.java', FILE]);
    expect(coverage.partial[1]?.missing.map((member) => member.startLine)).toEqual([
      20, 22, 23, 24, 26, 28, 33, 38, 43,
    ]);
  });

  it('成员数算不出来的仓库：total 是 null、原因照抄，能算的文件照常算', () => {
    const data = lookupOf(new Map([[FILE, POINT_F]]), {
      total: null,
      unavailable: '索引打不开',
      memberCountOf: () => 0,
    });
    const coverage = memberCoverageOf(data, new Map([[FILE, ['scale']]]));
    expect(coverage).toMatchObject({ total: null, pointed: 1, unavailable: '索引打不开' });
  });
});

function missingOf(item: LedgerItem) {
  return {
    id: item.id,
    kind: item.kind,
    name: item.name,
    startLine: item.startLine,
    endLine: item.endLine,
    constructor: item.kind === 'method' && item.constructor,
  };
}

describe('listJavaTrees 与 aggregateCoverage', () => {
  const lock = (): Map<string, PinnedEntry> =>
    new Map([
      ['espd', { commit: 'test' }],
      ['original/pixel-dungeon', { commit: 'test' }],
    ]);

  function writeRepos(): void {
    write('pd.ignore/espd/src/a/A.java', 'class X {\n  int f;\n  void m() {}\n}\n');
    for (const file of [
      'pd.ignore/espd/src/a/B.java',
      'pd.ignore/espd/src/b/C.java',
      'pd.ignore/espd/src/b/D.java',
      'pd.ignore/espd/src/b/E.java',
      'pd.ignore/espd/src/c/F.java',
      'pd.ignore/original/pixel-dungeon/X.java',
    ])
      write(file, 'class X {\n  int f;\n  void m() {}\n}\n');
    // 不计入的文件：生成物、工具自己的目录、测试源码、BuildConfig.java。
    for (const file of [
      'pd.ignore/espd/build/generated/G.java',
      'pd.ignore/espd/.git/objects/H.java',
      'pd.ignore/espd/.codegraph/Y.java',
      'pd.ignore/espd/test/T.java',
      'pd.ignore/espd/androidTest/AT.java',
      'pd.ignore/espd/src/BuildConfig.java',
    ])
      write(file, 'class X {}\n');
    write('pd.ignore/empty/README.md', '# 没有源码的仓库\n');
  }

  it('每个仓库的 Java 文件相对各自仓库的根，跳过 test、androidTest、BuildConfig.java 与 .git、build、.codegraph 等目录', () => {
    writeRepos();
    // 一个 Java 文件都没有的仓库也在表里，列表为空。
    expect(listJavaTrees(root, lock())).toEqual([
      { repoKey: 'empty', files: [] },
      {
        repoKey: 'espd',
        files: [
          'src/a/A.java',
          'src/a/B.java',
          'src/b/C.java',
          'src/b/D.java',
          'src/b/E.java',
          'src/c/F.java',
        ],
      },
      { repoKey: 'original/pixel-dungeon', files: ['X.java'] },
    ]);
  });

  it('pd.ignore 不存在时没有仓库', () => {
    expect(listJavaTrees(root, new Map()).length).toBe(0);
  });

  it('只统计 docs/research/ 下的引用，别的文档与 TS 注释里的引用不算', async () => {
    writeRepos();
    write(
      'docs/research/plan.md',
      '[A](/pd.ignore/espd/src/a/A.java) [C](/pd.ignore/espd/src/b/C.java#L1-L2)\n',
    );
    write('docs/plan.md', '[B](/pd.ignore/espd/src/a/B.java)\n');
    write('src/x.ts', '// 见 [E](../pd.ignore/espd/src/b/E.java)\nconst x = 1;\n');

    const trees = listJavaTrees(root, lock());
    const coverage = await aggregateCoverage(root, buildIndex(root), trees, lock());
    expect(coverage.repos.map((repo) => [repo.repoKey, repo.total, repo.covered])).toEqual([
      ['espd', 6, 2],
      ['original/pixel-dungeon', 1, 0],
    ]);
    expect(coverage.repos[0]).toMatchObject({
      uncoveredPackages: [
        { rel: 'src/b', files: 2 },
        { rel: 'src/a', files: 1 },
        { rel: 'src/c', files: 1 },
      ],
      uncovered: ['src/a/B.java', 'src/b/D.java', 'src/b/E.java', 'src/c/F.java'],
    });
    expect(coverage.missing).toEqual(['empty']);
  });

  it('researchLinks：每个仓库一份「文件 → 各条链接的片段」，没有片段的是空串', () => {
    writeRepos();
    write(
      'docs/research/plan.md',
      '[A](/pd.ignore/espd/src/a/A.java#f) [A](/pd.ignore/espd/src/a/A.java)\n',
    );
    write(
      'docs/research/other.md',
      '[C](/pd.ignore/espd/src/b/C.java#L1-L2) [B](/pd.ignore/espd/src/a/B.java)\n',
    );
    write('docs/plan.md', '[E](/pd.ignore/espd/src/b/E.java#m)\n');
    const links = researchLinks(buildIndex(root), listJavaTrees(root, lock()));
    // 先后跟着索引里的引用：按所在文档、行、列排。
    expect([...(links.get('espd') ?? [])]).toEqual([
      ['src/b/C.java', ['L1-L2']],
      ['src/a/B.java', ['']],
      ['src/a/A.java', ['f', '']],
    ]);
    expect([...(links.get('original/pixel-dungeon') ?? [])]).toEqual([]);
  });

  it('索引打不开时成员数算不出来，原因写明，不报错；文件一级照常算', async () => {
    writeRepos();
    write('docs/research/plan.md', '[A](/pd.ignore/espd/src/a/A.java#f)\n');
    vi.mocked(openIndex).mockRejectedValue(new Error('下没有 .codegraph 索引'));
    const trees = listJavaTrees(root, lock());
    const coverage = await aggregateCoverage(root, buildIndex(root), trees, lock());
    expect(coverage.repos[0]).toMatchObject({
      repoKey: 'espd',
      total: 6,
      covered: 1,
      members: { total: null, pointed: 0, partial: [] },
    });
    expect(coverage.repos[0]?.members.unavailable).toContain('pd.ignore/espd 的索引打不开');
    expect(coverage.repos[1]?.members.unavailable).toContain('pd.ignore/original 的索引打不开');
  });

  it('upstream.lock.json 里没有这个仓库时成员数也算不出来', async () => {
    writeRepos();
    const partial = new Map<string, PinnedEntry>([['espd', { commit: 'test' }]]);
    const coverage = await aggregateCoverage(
      root,
      buildIndex(root),
      listJavaTrees(root, partial),
      partial,
    );
    expect(coverage.repos[1]?.members.unavailable).toBe(
      'upstream.lock.json 里没有 original/pixel-dungeon 的提交，成员数算不出来',
    );
  });

  it('成员从各仓库自己的索引现算：原版两个仓库共用的索引里路径多一段仓库目录名；被引用的文件读内容，其余的只数个数', async () => {
    writeRepos();
    // A.java 按名字指到字段 f；X.java 按行号段指到方法 m（第 3 行整个落在它里面）；C.java 只有文件链接。
    write(
      'docs/research/plan.md',
      '[A](/pd.ignore/espd/src/a/A.java#f) [C](/pd.ignore/espd/src/b/C.java) [X](/pd.ignore/original/pixel-dungeon/X.java#L3-L3)\n',
    );
    const nodes = (): IndexNode[] => [
      { kind: 'file', name: 'X.java', qualifiedName: 'X', startLine: 1, endLine: 4, signature: '' },
      { kind: 'class', name: 'X', qualifiedName: 'X', startLine: 1, endLine: 4, signature: '' },
      { kind: 'field', name: 'f', qualifiedName: 'X::f', startLine: 2, endLine: 2, signature: '' },
      {
        kind: 'method',
        name: 'm',
        qualifiedName: 'X::m',
        startLine: 3,
        endLine: 3,
        signature: 'void m()',
      },
    ];
    const trees = listJavaTrees(root, lock());
    // espd 用自己目录下的索引，路径就是仓库里的路径；原版的索引在 pd.ignore/original 下，路径前面多出仓库目录名。
    const paths = {
      espd: trees[1]?.files ?? [],
      original: ['pixel-dungeon/X.java'],
    };
    vi.mocked(openIndex).mockImplementation(async (indexRoot) => {
      // espd 用自己目录下的索引；原版共用的那个索引里，路径前面多出仓库目录名。
      const files = indexRoot.endsWith('/espd') ? paths.espd : paths.original;
      return handIndex(
        files,
        files.map((file) => [file, nodes()]),
      );
    });
    // 测试目录不是 git 仓库，钉住提交的内容改从工作区读。
    vi.mocked(gitBlobs).mockImplementation(
      (repoPath, _commit, wanted) =>
        new Map(wanted.map((file) => [file, readFileSync(join(repoPath, file), 'utf8')])),
    );
    const coverage = await aggregateCoverage(root, buildIndex(root), trees, lock());
    expect(coverage.repos[0]).toMatchObject({
      repoKey: 'espd',
      total: 6,
      covered: 2,
      members: {
        total: 18,
        pointed: 1,
        unavailable: null,
        partial: [
          {
            file: 'src/a/A.java',
            missing: [
              { id: 'espd:src/a/A.java#X', kind: 'class', name: 'X', startLine: 1, endLine: 4 },
              { id: 'espd:src/a/A.java#m@3', kind: 'method', name: 'm', startLine: 3, endLine: 3 },
            ],
          },
          {
            file: 'src/b/C.java',
            missing: [
              { id: 'espd:src/b/C.java#X', kind: 'class', name: 'X', startLine: 1, endLine: 4 },
              { id: 'espd:src/b/C.java#f@2', kind: 'field', name: 'f', startLine: 2, endLine: 2 },
              { id: 'espd:src/b/C.java#m@3', kind: 'method', name: 'm', startLine: 3, endLine: 3 },
            ],
          },
        ],
      },
    });
    expect(coverage.repos[1]).toMatchObject({
      repoKey: 'original/pixel-dungeon',
      total: 1,
      covered: 1,
      members: {
        total: 3,
        pointed: 1,
        partial: [
          {
            file: 'X.java',
            missing: [
              {
                id: 'original/pixel-dungeon:X.java#X',
                kind: 'class',
                name: 'X',
                startLine: 1,
                endLine: 4,
              },
              {
                id: 'original/pixel-dungeon:X.java#f@2',
                kind: 'field',
                name: 'f',
                startLine: 2,
                endLine: 2,
              },
            ],
          },
        ],
      },
    });
    // 只有被引用的文件读了内容：A.java、C.java、X.java。
    expect(
      vi.mocked(gitBlobs).mock.calls.map(([repoPath, , wanted]) => [repoPath, wanted]),
    ).toEqual([
      [join(root, 'pd.ignore/espd'), ['src/a/A.java', 'src/b/C.java']],
      [join(root, 'pd.ignore/original/pixel-dungeon'), ['X.java']],
    ]);
  });

  it('清单里有文件不在索引里时成员总数算不出来，原因里列出文件', async () => {
    writeRepos();
    write('docs/research/plan.md', '[A](/pd.ignore/espd/src/a/A.java#f)\n');
    const trees: JavaTree[] = listJavaTrees(root, lock());
    const espd = trees[1];
    if (espd === undefined) throw new Error('测试仓库没写出来');
    const indexed = espd.files.filter((file) => file !== 'src/b/D.java' && file !== 'src/c/F.java');
    vi.mocked(openIndex).mockImplementation(async (indexRoot) => {
      if (!indexRoot.endsWith('/espd')) throw new Error('没有索引');
      return handIndex(indexed, [['src/a/A.java', nodesOfX()]]);
    });
    vi.mocked(gitBlobs).mockImplementation(
      (repoPath, _commit, wanted) =>
        new Map(wanted.map((file) => [file, readFileSync(join(repoPath, file), 'utf8')])),
    );
    const coverage = await aggregateCoverage(root, buildIndex(root), trees, lock());
    expect(coverage.repos[0]?.members).toMatchObject({
      total: null,
      pointed: 1,
    });
    expect(coverage.repos[0]?.members.unavailable).toContain('2 个 Java 文件不在索引里');
    expect(coverage.repos[0]?.members.unavailable).toContain('src/b/D.java、src/c/F.java');
  });
});

/** 一个文件里的节点：class X（第 1–4 行，左花括号在第 1 行）、字段 f（第 2 行）、方法 m（第 3 行）。 */
function nodesOfX(): IndexNode[] {
  return [
    { kind: 'file', name: 'X.java', qualifiedName: 'X', startLine: 1, endLine: 4, signature: '' },
    { kind: 'class', name: 'X', qualifiedName: 'X', startLine: 1, endLine: 4, signature: '' },
    { kind: 'field', name: 'f', qualifiedName: 'X::f', startLine: 2, endLine: 2, signature: '' },
    {
      kind: 'method',
      name: 'm',
      qualifiedName: 'X::m',
      startLine: 3,
      endLine: 3,
      signature: 'void m()',
    },
  ];
}

/** 手写的索引：文件列表就是 paths，节点表只有 nodes 里列的这些。 */
function handIndex(
  paths: readonly string[],
  nodes: readonly (readonly [string, readonly IndexNode[]])[],
): IndexReader {
  const table = new Map(nodes);
  return {
    files: () => paths.map((path) => ({ path, contentHash: null })),
    file: (path) => (paths.includes(path) ? { path, contentHash: null } : null),
    nodesIn: (path) => table.get(path) ?? [],
    nodesInFiles: (wanted) =>
      new Map(
        wanted.flatMap((path) => {
          const list = table.get(path);
          return list === undefined ? [] : [[path, list] as const];
        }),
      ),
    close: () => {},
  };
}
