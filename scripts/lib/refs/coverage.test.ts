// 调研覆盖的测试：成员一级用手工构造的成员表，每条「怎样才算指到」各一个用例；
// 仓库一级在临时目录里现写仓库和文档，索引与钉住提交的文件树、内容用手写的替身，不依赖工作区里的文件，也不联网。
// 夹具（几个仓库的样子、替身索引）在 coverage-fixture.ts，和 query-cli.test.ts 共用。
import { mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  aggregateCoverage,
  type JavaTree,
  listJavaTrees,
  memberCoverageOf,
  researchIndex,
  researchLinks,
} from './coverage.ts';
import { handIndex, nodesOfX, treeOfWorkspace, write } from './coverage-fixture.ts';
import { openIndex } from './index-reader.ts';
import { rebuildIndexRemedy, recreateIndexRemedy } from './index-problems.ts';
import { gitBlobs, gitTree, headOf, type PinnedEntry } from './lock.ts';
import type { AttributeKind, AttributeItem, LedgerItem, MethodItem, TypeItem } from './members.ts';
import { remedyOf, type MemberLookup } from './repo-members.ts';
import { buildIndex } from './query.ts';

vi.mock('./index-reader.ts', () => ({ openIndex: vi.fn() }));
vi.mock('./lock.ts', async (importOriginal) => {
  const actual = await importOriginal<typeof import('./lock.ts')>();
  return { ...actual, gitBlobs: vi.fn(), gitTree: vi.fn(), headOf: vi.fn(actual.headOf) };
});

let root: string;

/** 索引不存在时建索引的做法一句（lib/refs/index-problems.ts）。 */
const REBUILD = (indexDir: string): string => rebuildIndexRemedy(indexDir);
/** 索引与钉住提交的内容不一致时同步索引的做法一句。 */
const SYNC = (indexDir: string): string => `先同步索引：${indexDir} && pnpm exec codegraph sync`;
/** 索引打不开时删掉重建的做法一句（lib/refs/index-problems.ts）。 */
const RECREATE = (indexDir: string): string => recreateIndexRemedy(indexDir);

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'refs-coverage-'));
});

afterEach(() => {
  rmSync(root, { recursive: true, force: true });
  vi.mocked(openIndex).mockReset();
  vi.mocked(gitBlobs).mockReset();
  vi.mocked(gitTree).mockReset();
  vi.mocked(headOf).mockReset();
  // 用例不另设时：取不到工作区的 HEAD，按「工作区在钉住的提交上」给做法。
  vi.mocked(headOf).mockReturnValue(null);
  // 用例不另设时：索引是一个空索引（里面一个文件都没有）；钉住提交的文件树就是工作区；内容从工作区读。
  vi.mocked(openIndex).mockResolvedValue(handIndex([], []));
  vi.mocked(gitTree).mockImplementation((repoPath) => treeOfWorkspace(repoPath));
  vi.mocked(gitBlobs).mockImplementation((repoPath, _commit, wanted) => {
    const got = new Map<string, string | null>();
    for (const file of wanted) {
      try {
        got.set(file, readText(join(repoPath, file)));
      } catch {
        got.set(file, null);
      }
    }
    return got;
  });
});

function readText(file: string): string {
  return readFileSync(file, 'utf8');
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
    hasBody: true,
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
const ALIGN_ID = `original/PD-classes:${ALIGN}`;
const ALIGN_ITEMS: readonly LedgerItem[] = [
  {
    ...type('Align', 55, 59, 57),
    id: `${ALIGN_ID}#Align`,
    kind: 'enum',
    enumMembers: 2,
  },
  { ...attribute('enumMember', 'LEFT', 58), id: `${ALIGN_ID}#LEFT@58` },
  { ...attribute('enumMember', 'RIGHT', 58), id: `${ALIGN_ID}#RIGHT@58` },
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
    reason: null,
    remedy: null,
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

function missingOf(item: LedgerItem) {
  return {
    id: item.id,
    kind: item.kind,
    name: item.name,
    startLine: item.startLine,
    endLine: item.endLine,
    declEndLine: 'declEndLine' in item ? item.declEndLine : null,
    constructor: item.kind === 'method' && item.constructor,
  };
}

/** 有链接的文件里，没列进 partial 的成员就是被指到的。 */
function pointedOf(
  lookup: MemberLookup,
  fragments: ReadonlyMap<string, readonly string[]>,
): readonly string[] {
  const coverage = memberCoverageOf(lookup, fragments, 'espd');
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
    const coverage = memberCoverageOf(lookup(), new Map([[FILE, ['L47-L52']]]), 'espd');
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
    expect(pointedOf(lookup(), fragments('L55-L57'))).toEqual([`${ALIGN_ID}#Align`]);
    expect(pointedOf(lookup(), fragments('L56-L57'))).toEqual([]);
    // 漏掉左花括号那一行也不算。
    expect(pointedOf(lookup(), fragments('L55-L56'))).toEqual([]);
  });

  it('枚举常量按字段、常量的规则算：盖住它的行、没伸进方法就算', () => {
    expect(pointedOf(lookup(), new Map([[ALIGN, ['L58-L59']]]))).toEqual([
      `${ALIGN_ID}#LEFT@58`,
      `${ALIGN_ID}#RIGHT@58`,
    ]);
  });

  it('只写名字的链接指到这个名字的每个成员，重载都算；名字后面带一对空括号的不算', () => {
    expect(pointedOf(lookup(), new Map([[FILE, ['set']]]))).toEqual([
      `${ID}#set@38`,
      `${ID}#set@43`,
    ]);
    // 调研规则下名字要和成员的名字一字不差：#scale() 什么都选不到。
    expect(pointedOf(lookup(), new Map([[FILE, ['scale()']]]))).toEqual([]);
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

  it('多行的字段：行段盖住全部几行才算，少一行不算', () => {
    // 字段 DATA 的初始化写了三行（第 6–8 行），前后都是空行。
    const data = { ...attribute('constant', 'DATA', 6), endLine: 8, id: `${ID}#DATA@6` };
    const table = lookupOf(new Map([[FILE, [...POINT_F, data]]]));
    const fragments = (range: string) => new Map([[FILE, [range]]]);
    expect(pointedOf(table, fragments('L6-L8'))).toEqual([`${ID}#DATA@6`]);
    // 多盖住上下的空行没关系，只要没伸进方法。
    expect(pointedOf(table, fragments('L5-L8'))).toEqual([`${ID}#DATA@6`]);
    expect(pointedOf(table, fragments('L6-L9'))).toEqual([`${ID}#DATA@6`]);
    // 少一行就不算盖住整个声明。
    expect(pointedOf(table, fragments('L6-L7'))).toEqual([]);
    expect(pointedOf(table, fragments('L7-L8'))).toEqual([]);
  });

  it('起始行是注解行的方法：行段只要整个落在它里面就算，比它大就不算', () => {
    // 方法 foo 的注解在第 4 行、声明在第 5 行、右花括号在第 9 行，成员表里是 [4, 9]。
    const foo = { ...method('foo', 4, 9), owner: 'PointF', id: `${ID}#foo@4` };
    const table = lookupOf(new Map([[FILE, [...POINT_F, foo]]]));
    const fragments = (range: string) => new Map([[FILE, [range]]]);
    expect(pointedOf(table, fragments('L4-L9'))).toEqual([`${ID}#foo@4`]);
    expect(pointedOf(table, fragments('L5-L9'))).toEqual([`${ID}#foo@4`]);
    expect(pointedOf(table, fragments('L4-L6'))).toEqual([`${ID}#foo@4`]);
    expect(pointedOf(table, fragments('foo:5-9'))).toEqual([`${ID}#foo@4`]);
    // 多出一行（第 3 行）就比方法大，不算。
    expect(pointedOf(table, fragments('L3-L9'))).toEqual([]);
  });

  it('一个片段里逗号分开的几项取并集；同一个成员被几条链接指到只算一次', () => {
    const coverage = memberCoverageOf(
      lookup(),
      new Map([[FILE, ['scale,L22-L24', 'scale', 'L48-L51', 'x,L23']]]),
      'espd',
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

  it('同一个文件被多条链接指到时，各条链接指到的成员取并集；别的文件里指向同名成员的链接不算到这个文件头上', () => {
    // PointF.java 里两条链接各指一个成员（字段 x、方法 scale）；Align.java 里也有一条指向 scale 的链接，那里没有这个成员。
    const lookup = (): MemberLookup & { asked: readonly string[] } =>
      lookupOf(
        new Map([
          [FILE, POINT_F],
          [ALIGN, ALIGN_ITEMS],
        ]),
      );
    const links = (ofFile: readonly string[]): Map<string, readonly string[]> =>
      new Map([
        [FILE, ofFile],
        [ALIGN, ['scale']],
      ]);
    // 只有 Align.java 那条：它没有指到任何成员，PointF.java 的 scale 也不算被指到。
    const onlyOther = memberCoverageOf(lookup(), links([]), 'espd');
    expect(onlyOther.pointed).toBe(0);
    // 两条链接各指一个：都算已指到，共 2 个；别的成员（比如 y）没有指到。
    const two = memberCoverageOf(lookup(), links(['x', 'scale']), 'espd');
    expect(two.pointed).toBe(2);
    const missing = (file: string): readonly string[] =>
      two.partial.find((entry) => entry.file === file)?.missing.map((member) => member.name) ?? [];
    expect(missing(FILE)).toEqual(
      POINT_F.map((member) => member.name).filter((name) => name !== 'x' && name !== 'scale'),
    );
    // Align.java 的成员一个都没指到。
    expect(missing(ALIGN)).toEqual(ALIGN_ITEMS.map((member) => member.name));
    // 已经指到的个数不重复计：再指一次 x（写成行段）和 scale 仍是 2。
    const again = memberCoverageOf(lookup(), links(['x', 'scale', 'scale', 'L23']), 'espd');
    expect(again.pointed).toBe(2);
  });

  it('没指到的成员里 declEndLine：类型是左花括号那一行，别的成员是 null', () => {
    const coverage = memberCoverageOf(
      lookup(),
      new Map([
        [FILE, ['scale']],
        [ALIGN, ['']],
      ]),
      'espd',
    );
    // partial 按路径排：Align.java 在 PointF.java 前面。
    expect(coverage.partial.map((file) => file.missing[0]?.declEndLine)).toEqual([57, 20]);
    expect(
      coverage.partial.flatMap((file) => file.missing).map((member) => member.declEndLine),
    ).toEqual([57, null, null, 20, null, null, null, null, null, null, null, null]);
  });

  it('遇到问题不报错，选中了什么就算什么', () => {
    const coverage = memberCoverageOf(
      lookup(),
      new Map([[FILE, ['L5-L3', 'nosuch', 'L1-L18', 'scale:99-100', 'bad item']]]),
      'espd',
    );
    expect(coverage.pointed).toBe(0);
    expect(coverage.unavailable).toBeNull();
    expect(coverage.remedy).toBeNull();
  });

  it('没有片段的链接什么都不选，但文件算被引用过：它的成员都列进没指到的', () => {
    const coverage = memberCoverageOf(lookup(), new Map([[FILE, ['']]]), 'espd');
    expect(coverage.pointed).toBe(0);
    expect(coverage.partial).toEqual([{ file: FILE, missing: POINT_F.map(missingOf) }]);
    expect(coverage.total).toBe(POINT_F.length + ALIGN_ITEMS.length);
  });

  it('没有链接指向的文件不问成员表，也不列进没指到的文件', () => {
    const data = lookup();
    const coverage = memberCoverageOf(data, new Map([[FILE, ['scale']]]), 'espd');
    expect(data.asked).toEqual([FILE]);
    expect(coverage.partial.map((file) => file.file)).toEqual([FILE]);
  });

  it('没指到的文件按路径排，不管链接的先后；文件里的成员按起始行排', () => {
    const data = lookupOf(
      new Map([
        ['b/Z.java', POINT_F.map((item) => item)],
        [FILE, POINT_F],
      ]),
    );
    // 链接的先后是 PointF.java 在前、Z.java 在后，输出里 Z.java 排在前面。
    const coverage = memberCoverageOf(
      data,
      new Map([
        [FILE, ['scale']],
        ['b/Z.java', ['scale']],
      ]),
      'espd',
    );
    expect(coverage.partial.map((file) => file.file)).toEqual(['b/Z.java', FILE]);
    expect(coverage.partial[1]?.missing.map((member) => member.startLine)).toEqual([
      20, 22, 23, 24, 26, 28, 33, 38, 43,
    ]);
  });

  it('成员数算不出来的仓库：total 是 null、原因和做法照抄成员数据给的（原因前面补上仓库键），能算的文件照常算', () => {
    const data = lookupOf(new Map([[FILE, POINT_F]]), {
      total: null,
      unavailable: '/r/pd.ignore/espd 的索引打不开：没有 .codegraph 目录',
      reason: 'index',
      remedy: REBUILD('pd.ignore/espd'),
      memberCountOf: () => 0,
    });
    const coverage = memberCoverageOf(data, new Map([[FILE, ['scale']]]), 'espd');
    // 索引出错的原因和做法都由成员数据给出，原因只有索引路径和错误信息；写进结果时在前面补上仓库键。
    expect(coverage).toMatchObject({
      total: null,
      pointed: 1,
      unavailable: 'espd：/r/pd.ignore/espd 的索引打不开：没有 .codegraph 目录',
      remedy: REBUILD('pd.ignore/espd'),
    });
  });

  it('做法句和原因句是两回事：原因是索引不是按钉住的提交建的时，原因里不再说这句，做法按工作区在不在钉住的提交上给', () => {
    const stale = (head: string | null): MemberLookup =>
      lookupOf(new Map([[FILE, POINT_F]]), {
        total: null,
        unavailable: '1 个 Java 文件不在索引里（/r/pd.ignore/espd），如 x/X.java',
        reason: 'staleIndex',
        remedy: remedyOf('staleIndex', {
          repoKey: 'espd',
          commit: 'c0ffee',
          head,
          indexDir: 'pd.ignore/espd',
        }),
      });
    // 工作区在钉住的提交上：原因照抄，做法是同步索引。
    const same = memberCoverageOf(stale('c0ffee'), new Map([[FILE, ['scale']]]), 'espd');
    expect(same.unavailable).toBe(
      'espd：1 个 Java 文件不在索引里（/r/pd.ignore/espd），如 x/X.java',
    );
    expect(same.remedy).toBe(`索引不是按钉住的提交建的，${SYNC('pd.ignore/espd')}`);
    // 工作区不在钉住的提交上：做法先检出再同步索引。原因句里的「工作区现在在 …」由成员数据（repo-members.ts）加在原因里。
    const moved = memberCoverageOf(stale('d4e5f6a'), new Map([[FILE, ['scale']]]), 'espd');
    expect(moved.remedy).toBe(
      `先到 pd.ignore/espd 下执行 git checkout c0ffee，再同步索引：pd.ignore/espd && pnpm exec codegraph sync`,
    );
  });

  it('手写的成员数据不守约定时抛错，不悄悄给出一个看着正常的结果', () => {
    // 总数算不出来，原因却是 null。
    const noReason = lookupOf(new Map(), { total: null });
    expect(() => memberCoverageOf(noReason, new Map(), 'espd')).toThrow(
      'espd 的成员数据不一致：成员总数算不出来，却没有说明原因',
    );
    // 有原因，却没有写出原因的文字。
    const noText = lookupOf(new Map(), { total: null, reason: 'index' });
    expect(() => memberCoverageOf(noText, new Map(), 'espd')).toThrow(
      'espd 的成员数据不一致：原因属于 index，却没有写出原因',
    );
    // 原因是 null、文字却有：算不算得出来以原因为准，同样抛错。
    const noKind = lookupOf(new Map(), { total: null, unavailable: 'x' });
    expect(() => memberCoverageOf(noKind, new Map(), 'espd')).toThrow(
      'espd 的成员数据不一致：成员总数算不出来，却没有说明原因',
    );
    // 有原因、有文字，却没有做法：不悄悄给它配一个做法。
    const noRemedy = lookupOf(new Map(), {
      total: null,
      reason: 'index',
      unavailable: 'x',
      remedy: null,
    });
    expect(() => memberCoverageOf(noRemedy, new Map(), 'espd')).toThrow(
      'espd 的成员数据不一致：原因属于 index，却没有做法',
    );
  });
});

describe('listJavaTrees', () => {
  const lock = (): Map<string, PinnedEntry> =>
    new Map([
      ['empty', { commit: 'test' }],
      ['espd', { commit: 'test' }],
      ['original/PD-classes', { commit: 'test' }],
      ['original/pixel-dungeon', { commit: 'test' }],
      ['zeta', { commit: 'test' }],
    ]);

  /** 几个仓库：espd 有源码，empty 只有 README，原版两个仓库各一个文件，zeta 排在它们后面。 */
  function writeRepos(): void {
    write(root, 'pd.ignore/espd/src/a/A.java', 'class X {\n  int f;\n  void m() {}\n}\n');
    for (const file of [
      'pd.ignore/espd/src/a/B.java',
      'pd.ignore/espd/src/b/C.java',
      'pd.ignore/espd/src/b/D.java',
      'pd.ignore/espd/src/b/E.java',
      'pd.ignore/espd/src/c/F.java',
      'pd.ignore/original/pixel-dungeon/X.java',
      'pd.ignore/original/PD-classes/Y.java',
      'pd.ignore/zeta/Z.java',
    ])
      write(root, file, 'class X {\n  int f;\n  void m() {}\n}\n');
    // 不计入的文件：生成物、工具自己的目录、测试源码、BuildConfig.java。
    for (const file of [
      'pd.ignore/espd/build/generated/G.java',
      'pd.ignore/espd/.git/objects/H.java',
      'pd.ignore/espd/.codegraph/Y.java',
      'pd.ignore/espd/node_modules/pkg/N.java',
      'pd.ignore/espd/test/T.java',
      'pd.ignore/espd/androidTest/AT.java',
      'pd.ignore/espd/src/BuildConfig.java',
    ])
      write(root, file, 'class X {}\n');
    write(root, 'pd.ignore/empty/README.md', '# 没有源码的仓库\n');
  }

  it('每个仓库的 Java 文件相对各自仓库的根，跳过 test、androidTest、BuildConfig.java 与 .git、build、.codegraph 等目录', () => {
    writeRepos();
    // 一个 Java 文件都没有的仓库也在表里，列表为空；清单都读自钉住提交的文件树。
    const trees = listJavaTrees(root, lock());
    expect(trees.map((tree) => [tree.repoKey, tree.fromPinnedTree])).toEqual([
      ['empty', true],
      ['espd', true],
      ['original/PD-classes', true],
      ['original/pixel-dungeon', true],
      ['zeta', true],
    ]);
    expect(trees.find((tree) => tree.repoKey === 'espd')?.files).toEqual([
      'src/a/A.java',
      'src/a/B.java',
      'src/b/C.java',
      'src/b/D.java',
      'src/b/E.java',
      'src/c/F.java',
    ]);
    expect(trees.find((tree) => tree.repoKey === 'original/pixel-dungeon')?.files).toEqual([
      'X.java',
    ]);
  });

  it('pd.ignore/ 下的仓库是软链、或者仓库里有子目录是软链时，照样从链过去的目录里列 Java 文件；悬空的软链不算', () => {
    // 仓库本体放在 pd.ignore/ 之外，pd.ignore/ 下只有软链。
    write(root, 'elsewhere/espd/src/a/A.java', 'class X {\n  int f;\n  void m() {}\n}\n');
    write(root, 'elsewhere/PD-classes/Y.java', 'class X {\n  int f;\n  void m() {}\n}\n');
    // espd 里还有一个子目录是指向仓库外面的软链。
    write(root, 'elsewhere/shared/N.java', 'class X {}\n');
    symlinkSync(join(root, 'elsewhere/shared'), join(root, 'elsewhere/espd/src/linked'), 'dir');
    mkdirSync(join(root, 'pd.ignore/original'), { recursive: true });
    symlinkSync(join(root, 'elsewhere/espd'), join(root, 'pd.ignore/espd'), 'dir');
    symlinkSync(
      join(root, 'elsewhere/PD-classes'),
      join(root, 'pd.ignore/original/PD-classes'),
      'dir',
    );
    symlinkSync(join(root, 'elsewhere/nothing'), join(root, 'pd.ignore/gone'), 'dir');
    const trees = listJavaTrees(root, lock());
    expect(trees.map((tree) => [tree.repoKey, tree.files])).toEqual([
      ['espd', ['src/a/A.java', 'src/linked/N.java']],
      ['original/PD-classes', ['Y.java']],
    ]);
    // 读不到钉住提交的文件树时按工作区列，走的是另一段代码，也要跟过软链。
    vi.mocked(gitTree).mockReturnValue(null);
    const byWorkspace = listJavaTrees(root, lock());
    expect(byWorkspace.map((tree) => [tree.repoKey, tree.files, tree.fromPinnedTree])).toEqual([
      ['espd', ['src/a/A.java', 'src/linked/N.java'], false],
      ['original/PD-classes', ['Y.java'], false],
    ]);
  });

  it('软链指回祖先目录、或者两个软链指向同一个目录时，按真实路径认出来不再进：列文件能结束，同一个文件不列两遍', () => {
    write(root, 'elsewhere/espd/src/a/A.java', 'class X {}\n');
    write(root, 'elsewhere/shared/N.java', 'class X {}\n');
    // 一个软链指回仓库自己，另一个指回它所在的目录：不防的话会一直转下去。
    // 名字取得很长：不防环时路径很快超过系统允许的长度、报 ENAMETOOLONG，用例很快失败；名字短时要走很深才出错，慢得像卡死。
    const back = `${join(root, 'elsewhere/espd/src')}/${'b'.repeat(180)}`;
    const self = `${join(root, 'elsewhere/espd/src')}/${'s'.repeat(180)}`;
    symlinkSync(join(root, 'elsewhere/espd'), back, 'dir');
    symlinkSync(join(root, 'elsewhere/espd/src'), self, 'dir');
    // 两个软链指向同一个目录：只列一遍。
    symlinkSync(join(root, 'elsewhere/shared'), join(root, 'elsewhere/espd/src/one'), 'dir');
    symlinkSync(join(root, 'elsewhere/shared'), join(root, 'elsewhere/espd/src/two'), 'dir');
    mkdirSync(join(root, 'pd.ignore'), { recursive: true });
    symlinkSync(join(root, 'elsewhere/espd'), join(root, 'pd.ignore/espd'), 'dir');
    expect(listJavaTrees(root, lock()).map((tree) => [tree.repoKey, tree.files])).toEqual([
      ['espd', ['src/a/A.java', 'src/one/N.java']],
    ]);
    // 读不到钉住提交的文件树时按工作区列，走的是另一段代码，也要能结束。
    vi.mocked(gitTree).mockReturnValue(null);
    expect(listJavaTrees(root, lock()).map((tree) => [tree.repoKey, tree.files])).toEqual([
      ['espd', ['src/a/A.java', 'src/one/N.java']],
    ]);
  });

  it('路径的某一段正好是 test、androidTest 才算测试源码：latest、contest 照样算', () => {
    for (const file of [
      'pd.ignore/espd/src/latest/Foo.java',
      'pd.ignore/espd/src/contest/A.java',
      'pd.ignore/espd/src/test/Foo.java',
      'pd.ignore/espd/androidTestX/B.java',
      'pd.ignore/espd/src/mytest/C.java',
    ])
      write(root, file, 'class X {}\n');
    expect(listJavaTrees(root, lock()).find((tree) => tree.repoKey === 'espd')?.files).toEqual([
      'androidTestX/B.java',
      'src/contest/A.java',
      'src/latest/Foo.java',
      'src/mytest/C.java',
    ]);
  });

  it('pd.ignore 下点开头的目录不是仓库，original 下点开头的目录也不是', () => {
    writeRepos();
    for (const file of [
      'pd.ignore/.codegraph/A.java',
      'pd.ignore/.git/B.java',
      'pd.ignore/original/.hidden/C.java',
    ])
      write(root, file, 'class X {}\n');
    expect(listJavaTrees(root, lock()).map((tree) => tree.repoKey)).toEqual([
      'empty',
      'espd',
      'original/PD-classes',
      'original/pixel-dungeon',
      'zeta',
    ]);
    // 点开头的目录在仓库里面也不进去。
    expect(listJavaTrees(root, lock()).find((tree) => tree.repoKey === 'espd')?.files).toEqual([
      'src/a/A.java',
      'src/a/B.java',
      'src/b/C.java',
      'src/b/D.java',
      'src/b/E.java',
      'src/c/F.java',
    ]);
  });

  it('pd.ignore 不存在时没有仓库', () => {
    expect(listJavaTrees(root, new Map()).length).toBe(0);
  });

  it('文件清单来自钉住的提交：只在工作区里有的文件不算，只在钉住提交里有的文件照样列出', () => {
    writeRepos();
    write(root, 'pd.ignore/espd/src/ws-only/W.java', 'class X {}\n');
    const pinned = new Set(['src/a/A.java', 'src/pinned-only/P.java']);
    vi.mocked(gitTree).mockImplementation((repoPath) =>
      basename(repoPath) === 'espd' ? [...pinned].sort() : treeOfWorkspace(repoPath),
    );
    const espd = listJavaTrees(root, lock()).find((tree) => tree.repoKey === 'espd');
    expect(espd?.files).toEqual(['src/a/A.java', 'src/pinned-only/P.java']);
    expect(espd?.fromPinnedTree).toBe(true);
  });

  it('文件树按 upstream.lock.json 里记的提交去读：读不到时按工作区列；清单里没有提交的仓库不去读文件树', () => {
    writeRepos();
    const asked: string[] = [];
    vi.mocked(gitTree).mockImplementation((repoPath, commit) => {
      asked.push(`${repoPath.slice(root.length + 1).replaceAll('\\', '/')}@${commit}`);
      // 只有 espd 在提交 cafe 上读得到文件树，里面只有一个文件。
      return basename(repoPath) === 'espd' && commit === 'cafe' ? ['src/only/C.java'] : null;
    });
    const trees = listJavaTrees(root, new Map([['espd', { commit: 'cafe' }]]));
    // 只有 espd 在清单里有提交，只去读它的文件树。
    expect(asked).toEqual(['pd.ignore/espd@cafe']);
    expect(trees.find((tree) => tree.repoKey === 'espd')).toMatchObject({
      files: ['src/only/C.java'],
      fromPinnedTree: true,
    });
    expect(trees.find((tree) => tree.repoKey === 'zeta')).toMatchObject({
      files: ['Z.java'],
      fromPinnedTree: false,
    });
    // 记的提交读不到文件树：按工作区列，并且注明不是钉住提交的。
    asked.length = 0;
    const stale = listJavaTrees(root, new Map([['espd', { commit: 'dead' }]]));
    expect(asked).toEqual(['pd.ignore/espd@dead']);
    expect(stale.find((tree) => tree.repoKey === 'espd')).toMatchObject({
      files: [
        'src/a/A.java',
        'src/a/B.java',
        'src/b/C.java',
        'src/b/D.java',
        'src/b/E.java',
        'src/c/F.java',
      ],
      fromPinnedTree: false,
    });
  });

  it('读不到钉住提交的文件树时按工作区列，并在清单上注明不是钉住提交的', () => {
    writeRepos();
    vi.mocked(gitTree).mockReturnValue(null);
    const trees = listJavaTrees(root, lock());
    expect(trees.find((tree) => tree.repoKey === 'espd')).toMatchObject({
      files: [
        'src/a/A.java',
        'src/a/B.java',
        'src/b/C.java',
        'src/b/D.java',
        'src/b/E.java',
        'src/c/F.java',
      ],
      fromPinnedTree: false,
    });
  });
});

describe('aggregateCoverage', () => {
  const lock = (): Map<string, PinnedEntry> =>
    new Map([
      ['espd', { commit: 'test' }],
      ['original/pixel-dungeon', { commit: 'test' }],
      ['original/PD-classes', { commit: 'test' }],
      ['zeta', { commit: 'test' }],
      ['empty', { commit: 'test' }],
    ]);

  function writeRepos(): void {
    write(root, 'pd.ignore/espd/src/a/A.java', 'class X {\n  int f;\n  void m() {}\n}\n');
    for (const file of [
      'pd.ignore/espd/src/a/B.java',
      'pd.ignore/espd/src/b/C.java',
      'pd.ignore/espd/src/b/D.java',
      'pd.ignore/espd/src/b/E.java',
      'pd.ignore/espd/src/c/F.java',
      'pd.ignore/original/pixel-dungeon/X.java',
      'pd.ignore/original/PD-classes/Y.java',
      'pd.ignore/zeta/Z.java',
    ])
      write(root, file, 'class X {\n  int f;\n  void m() {}\n}\n');
    for (const file of [
      'pd.ignore/espd/build/generated/G.java',
      'pd.ignore/espd/test/T.java',
      'pd.ignore/espd/src/BuildConfig.java',
    ])
      write(root, file, 'class X {}\n');
    write(root, 'pd.ignore/empty/README.md', '# 没有源码的仓库\n');
  }

  /** 索引的替身：每个仓库的文件都有 X.java 那样的一套节点；log 记下打开、查询、关闭的先后。 */
  function indexStandsIn(log: string[] = []): void {
    vi.mocked(openIndex).mockImplementation(async (indexRoot) => {
      const name = indexRoot.slice(root.length + 1).replaceAll('\\', '/');
      const paths = treeOfWorkspace(indexRoot).filter((file) => file.endsWith('.java'));
      const reader = handIndex(
        paths,
        paths.map((path) => [path, nodesOfX()]),
      );
      log.push(`open:${name}`);
      const inner = reader.nodesInFiles.bind(reader);
      reader.nodesInFiles = (wanted) => {
        log.push(`nodesInFiles:${name}`);
        return inner(wanted);
      };
      const close = reader.close.bind(reader);
      reader.close = () => {
        log.push(`close:${name}`);
        close();
      };
      return reader;
    });
  }

  const run = async (): Promise<ReturnType<typeof aggregateCoverage>> =>
    aggregateCoverage(root, buildIndex(root), listJavaTrees(root, lock()), lock());

  it('只统计对应变体的文档，不算共享、技术、旧目录、其他变体和 TS 注释里的引用', async () => {
    writeRepos();
    write(
      root,
      'docs/research/espd/plan.md',
      '[A](/pd.ignore/espd/src/a/A.java) [C](/pd.ignore/espd/src/b/C.java#L1-L2)\n',
    );
    write(root, 'docs/plan.md', '[B](/pd.ignore/espd/src/a/B.java)\n');
    for (const dir of ['', 'technical/', 'shared/', 'original/', 'espd-extra/'])
      write(root, `docs/research/${dir}extra.md`, '[B](/pd.ignore/espd/src/a/B.java#f)\n');
    write(root, 'src/x.ts', '// 见 [E](../pd.ignore/espd/src/b/E.java)\nconst x = 1;\n');

    const coverage = await run();
    expect(coverage.repos.map((repo) => [repo.repoKey, repo.total, repo.covered])).toEqual([
      ['espd', 6, 2],
      ['original/PD-classes', 1, 0],
      ['original/pixel-dungeon', 1, 0],
      ['zeta', 1, 0],
    ]);
    expect(coverage.repos[0]).toMatchObject({
      uncoveredPackages: [
        { rel: 'src/b', files: 2 },
        { rel: 'src/a', files: 1 },
        { rel: 'src/c', files: 1 },
      ],
      uncovered: ['src/a/B.java', 'src/b/D.java', 'src/b/E.java', 'src/c/F.java'],
    });
    expect(coverage.missing).toEqual([{ repoKey: 'empty', reason: 'noJava' }]);
  });

  it('只读入选变体的文档，原版两仓共用；不把范围外的链接交给成员查询', () => {
    const trees = [
      { repoKey: 'original/PD-classes', files: ['Y.java'] },
      { repoKey: 'original/pixel-dungeon', files: ['X.java'] },
      { repoKey: 'espd', files: [] },
    ];
    write(root, 'docs/research/espd/other.md', '[X](/pd.ignore/original/pixel-dungeon/X.java#f)');
    write(root, 'docs/research/technical/note.md', '[Y](/pd.ignore/original/PD-classes/Y.java#m)');
    write(
      root,
      'docs/research/original/sub/game.md',
      [
        '[X](/pd.ignore/original/pixel-dungeon/X.java#m)',
        '[Y](/pd.ignore/original/PD-classes/Y.java#f)',
        '[Z](/pd.ignore/original/PD-classes/Z.java#m)',
        '[A](/pd.ignore/espd/A.java#f)',
      ].join('\n'),
    );
    const index = researchIndex(root, trees);
    expect([...index.docs.keys()]).toEqual(['docs/research/original/sub/game.md']);
    expect(researchLinks(index, trees)).toEqual(
      new Map([
        ['original/PD-classes', new Map([['Y.java', ['f']]])],
        ['original/pixel-dungeon', new Map([['X.java', ['m']]])],
        ['espd', new Map()],
      ]),
    );
  });

  it('围栏、行内代码、HTML 注释里的链接不算引用；引用式链接的定义和图片算', async () => {
    writeRepos();
    write(
      root,
      'docs/research/espd/plan.md',
      [
        '```md',
        '[A](/pd.ignore/espd/src/a/A.java)',
        '```',
        '`[B](/pd.ignore/espd/src/a/B.java)`',
        '<!-- [C](/pd.ignore/espd/src/b/C.java) -->',
        '[D]: /pd.ignore/espd/src/b/D.java',
        '见 [D] 和 ![E](/pd.ignore/espd/src/b/E.java)。',
        '',
      ].join('\n'),
    );
    const links = researchLinks(buildIndex(root), listJavaTrees(root, lock()));
    expect([...(links.get('espd') ?? []).keys()]).toEqual(['src/b/D.java', 'src/b/E.java']);
    const coverage = await run();
    expect(coverage.repos[0]?.covered).toBe(2);
    expect(coverage.repos[0]?.uncovered).toEqual([
      'src/a/A.java',
      'src/a/B.java',
      'src/b/C.java',
      'src/c/F.java',
    ]);
  });

  it('指向清单外的仓库、清单外的文件（test 目录下的、只在工作区里有的）的链接不算被引用，也不报', async () => {
    writeRepos();
    write(root, 'pd.ignore/espd/src/ws-only/W.java', 'class X {}\n');
    // W.java 只在工作区里，钉住提交的文件树里没有它。
    vi.mocked(gitTree).mockImplementation((repoPath) =>
      treeOfWorkspace(repoPath).filter((file) => !file.includes('ws-only')),
    );
    write(
      root,
      'docs/research/espd/plan.md',
      '[A](/pd.ignore/espd/src/a/A.java) [T](/pd.ignore/espd/test/T.java) [W](/pd.ignore/espd/src/ws-only/W.java) [N](/pd.ignore/nope/X.java#L1)\n',
    );
    const coverage = await run();
    expect(coverage.repos[0]).toMatchObject({ total: 6, covered: 1 });
    expect(coverage.repos.map((repo) => repo.repoKey)).not.toContain('nope');
  });

  it('没被指到的文件按路径排，清单的先后不固定也一样', async () => {
    writeRepos();
    write(root, 'docs/research/espd/plan.md', '[A](/pd.ignore/espd/src/a/A.java)\n');
    const trees = listJavaTrees(root, lock());
    const espd = trees.find((tree) => tree.repoKey === 'espd');
    if (espd === undefined) throw new Error('测试仓库没写出来');
    // 把清单的先后打乱。
    const shuffled: JavaTree = { ...espd, files: [...espd.files].reverse() };
    const coverage = await aggregateCoverage(
      root,
      buildIndex(root),
      trees.map((tree) => (tree === espd ? shuffled : tree)),
      lock(),
    );
    expect(coverage.repos[0]?.uncovered).toEqual([
      'src/a/B.java',
      'src/b/C.java',
      'src/b/D.java',
      'src/b/E.java',
      'src/c/F.java',
    ]);
  });

  it('没被引用的文件按包汇总时，文件数一样多的包按包路径排，不按清单里先遇到的顺序', async () => {
    writeRepos();
    write(
      root,
      'docs/research/espd/plan.md',
      '[A](/pd.ignore/espd/src/a/A.java) [C](/pd.ignore/espd/src/b/C.java)\n',
    );
    const trees = listJavaTrees(root, lock());
    const espd = trees.find((tree) => tree.repoKey === 'espd');
    if (espd === undefined) throw new Error('测试仓库没写出来');
    // 清单倒过来：src/c 先遇到，src/a 后遇到，两个包的文件数一样多。
    const shuffled: JavaTree = { ...espd, files: [...espd.files].reverse() };
    const coverage = await aggregateCoverage(
      root,
      buildIndex(root),
      trees.map((tree) => (tree === espd ? shuffled : tree)),
      lock(),
    );
    expect(coverage.repos[0]?.uncoveredPackages).toEqual([
      { rel: 'src/b', files: 2 },
      { rel: 'src/a', files: 1 },
      { rel: 'src/c', files: 1 },
    ]);
  });

  it('researchLinks：每个仓库一份「文件 → 各条链接的片段」，没有片段的是空串', () => {
    writeRepos();
    write(
      root,
      'docs/research/espd/plan.md',
      '[A](/pd.ignore/espd/src/a/A.java#f) [A](/pd.ignore/espd/src/a/A.java)\n',
    );
    write(
      root,
      'docs/research/espd/other.md',
      '[C](/pd.ignore/espd/src/b/C.java#L1-L2) [B](/pd.ignore/espd/src/a/B.java)\n',
    );
    write(root, 'docs/plan.md', '[E](/pd.ignore/espd/src/b/E.java#m)\n');
    const links = researchLinks(buildIndex(root), listJavaTrees(root, lock()));
    // 先后跟着索引里的引用：按所在文档、行、列排。
    expect([...(links.get('espd') ?? [])]).toEqual([
      ['src/b/C.java', ['L1-L2']],
      ['src/a/B.java', ['']],
      ['src/a/A.java', ['f', '']],
    ]);
    expect([...(links.get('original/pixel-dungeon') ?? [])]).toEqual([]);
  });

  it('索引打不开时成员数算不出来：原因写明仓库、索引路径和错误，做法是重建索引；文件一级照常算，不报错', async () => {
    writeRepos();
    write(root, 'docs/research/espd/plan.md', '[A](/pd.ignore/espd/src/a/A.java#f)\n');
    vi.mocked(openIndex).mockRejectedValue(new Error('下没有 .codegraph 索引'));
    const coverage = await run();
    expect(coverage.repos[0]).toMatchObject({
      repoKey: 'espd',
      total: 6,
      covered: 1,
      members: { total: null, pointed: 0, partial: [] },
    });
    expect(coverage.repos[0]?.members.unavailable).toBe(
      `espd：${join(root, 'pd.ignore/espd')} 的索引打不开：下没有 .codegraph 索引`,
    );
    expect(coverage.repos[0]?.members.remedy).toBe(REBUILD('pd.ignore/espd'));
    // 原版两个仓库共用一个索引，打不开的是同一个；原因的开头写明各自是哪个仓库，做法都是重建索引。
    const shared = `${join(root, 'pd.ignore/original')} 的索引打不开：下没有 .codegraph 索引`;
    expect(coverage.repos[1]?.repoKey).toBe('original/PD-classes');
    expect(coverage.repos[1]?.members.unavailable).toBe(`original/PD-classes：${shared}`);
    expect(coverage.repos[2]?.repoKey).toBe('original/pixel-dungeon');
    expect(coverage.repos[2]?.members.unavailable).toBe(`original/pixel-dungeon：${shared}`);
    expect(coverage.repos[2]?.members.remedy).toBe(REBUILD('pd.ignore/original'));
    // 文件一级照常算，命令不出错。
    expect(coverage.repos.map((repo) => [repo.repoKey, repo.total])).toEqual([
      ['espd', 6],
      ['original/PD-classes', 1],
      ['original/pixel-dungeon', 1],
      ['zeta', 1],
    ]);
  });

  it('.codegraph 目录在、里面没有 codegraph.db：不开索引就报出来，原因是我们自己的一句话，做法里带着重建索引的命令', async () => {
    writeRepos();
    write(root, 'docs/research/espd/plan.md', '[A](/pd.ignore/espd/src/a/A.java#f)\n');
    mkdirSync(join(root, 'pd.ignore/espd/.codegraph'), { recursive: true });
    // 真的 openIndex（不换成替身）：打开以前先看 .codegraph 目录里有没有 codegraph.db，没有就不去开，也不转述 codegraph 的话。
    const actual = await vi.importActual<typeof import('./index-reader.ts')>('./index-reader.ts');
    vi.mocked(openIndex).mockImplementation(actual.openIndex);
    const coverage = await run();
    expect(coverage.repos[0]).toMatchObject({
      repoKey: 'espd',
      total: 6,
      covered: 1,
      members: { total: null, pointed: 0, partial: [] },
    });
    expect(coverage.repos[0]?.members.unavailable).toBe(
      `espd：${join(root, 'pd.ignore/espd')} 的 .codegraph 目录里没有建好的索引（缺 codegraph.db）`,
    );
    expect(coverage.repos[0]?.members.remedy).toBe(REBUILD('pd.ignore/espd'));
    expect(coverage.repos[0]?.members.unavailable).not.toContain('codegraph 索引');
  });

  it('索引打开以后查询时出错也算索引的问题：不报错、退出码照常，原因里带着错误信息', async () => {
    writeRepos();
    vi.mocked(openIndex).mockResolvedValue({
      ...handIndex([], []),
      nodesInFiles: () => {
        throw new Error('database is locked');
      },
    });
    const coverage = await run();
    expect(coverage.repos[0]?.members).toMatchObject({ total: null, pointed: 0, partial: [] });
    expect(coverage.repos[0]?.members.unavailable).toBe(
      `espd：${join(root, 'pd.ignore/espd')} 的索引查询出错：database is locked`,
    );
    // 开了索引才出的错：库文件有问题，做法是删掉重建，不是光建索引。
    expect(coverage.repos[0]?.members.remedy).toBe(RECREATE('pd.ignore/espd'));
  });

  it('upstream.lock.json 里没有这个仓库时成员数也算不出来，做法是先记下提交', async () => {
    writeRepos();
    const partial = new Map<string, PinnedEntry>([['espd', { commit: 'test' }]]);
    const coverage = await aggregateCoverage(
      root,
      buildIndex(root),
      listJavaTrees(root, partial),
      partial,
    );
    expect(coverage.repos[1]?.members).toMatchObject({
      total: null,
      unavailable: 'upstream.lock.json 里没有 original/PD-classes 的提交，成员数算不出来',
      remedy: '先在 upstream.lock.json 里记下这个仓库钉住的提交',
    });
  });

  it('读不到钉住提交的文件树时：文件清单按工作区列，成员数算不出来，不去开索引', async () => {
    writeRepos();
    vi.mocked(gitTree).mockReturnValue(null);
    const coverage = await run();
    expect(coverage.repos[0]).toMatchObject({ repoKey: 'espd', total: 6, covered: 0 });
    expect(coverage.repos[0]?.members).toEqual({
      total: null,
      pointed: 0,
      excluded: 0,
      unavailable: '读不到 espd 钉住提交 test 的文件树，文件清单按工作区列',
      remedy: '到 pd.ignore/ 下把这个仓库检出到钉住的提交',
      partial: [],
    });
    expect(openIndex).not.toHaveBeenCalled();
  });

  it('缺失仓库：upstream.lock.json 里有、目录却不存在的排在前，目录在但没有可算的 Java 文件的排在后', async () => {
    writeRepos();
    write(
      root,
      'upstream.lock.json',
      `${JSON.stringify({ ...Object.fromEntries(lock()), gone: { commit: 'x' } })}\n`,
    );
    const coverage = await aggregateCoverage(
      root,
      buildIndex(root),
      listJavaTrees(root, lock()),
      new Map([...lock(), ['gone', { commit: 'x' }]]),
    );
    expect(coverage.missing).toEqual([
      { repoKey: 'gone', reason: 'directory' },
      { repoKey: 'empty', reason: 'noJava' },
    ]);
  });

  it('成员从各仓库自己的索引现算：原版两个仓库共用的索引里路径多一段仓库目录名；被引用的文件读内容，其余的只数个数', async () => {
    writeRepos();
    // A.java 按名字指到字段 f；X.java 按行号段指到方法 m（第 3 行整个落在它里面）；C.java 只有文件链接。
    write(
      root,
      'docs/research/espd/plan.md',
      '[A](/pd.ignore/espd/src/a/A.java#f) [C](/pd.ignore/espd/src/b/C.java)\n',
    );
    write(
      root,
      'docs/research/original/plan.md',
      '[X](/pd.ignore/original/pixel-dungeon/X.java#L3-L3)\n',
    );
    // 原版共用的索引里，文件路径前面多出仓库目录名。
    vi.mocked(openIndex).mockImplementation(async (indexRoot) => {
      if (basename(indexRoot) === 'espd') {
        const paths = treeOfWorkspace(indexRoot).filter((file) => file.endsWith('.java'));
        return handIndex(
          paths,
          paths.map((path) => [path, nodesOfX()]),
        );
      }
      const paths = ['PD-classes/Y.java', 'pixel-dungeon/X.java'];
      return handIndex(
        paths,
        paths.map((path) => [path, nodesOfX()]),
      );
    });
    const coverage = await run();
    expect(coverage.repos[0]).toMatchObject({
      repoKey: 'espd',
      total: 6,
      covered: 2,
      members: {
        total: 18,
        pointed: 1,
        unavailable: null,
        remedy: null,
        partial: [
          {
            file: 'src/a/A.java',
            missing: [
              {
                id: 'espd:src/a/A.java#X',
                kind: 'class',
                name: 'X',
                startLine: 1,
                endLine: 4,
                declEndLine: 1,
                constructor: false,
              },
              {
                id: 'espd:src/a/A.java#m@3',
                kind: 'method',
                name: 'm',
                startLine: 3,
                endLine: 3,
                declEndLine: null,
                constructor: false,
              },
            ],
          },
          {
            file: 'src/b/C.java',
            missing: [
              {
                id: 'espd:src/b/C.java#X',
                kind: 'class',
                name: 'X',
                startLine: 1,
                endLine: 4,
                declEndLine: 1,
              },
              {
                id: 'espd:src/b/C.java#f@2',
                kind: 'field',
                name: 'f',
                startLine: 2,
                endLine: 2,
                declEndLine: null,
              },
              {
                id: 'espd:src/b/C.java#m@3',
                kind: 'method',
                name: 'm',
                startLine: 3,
                endLine: 3,
                declEndLine: null,
              },
            ],
          },
        ],
      },
    });
    expect(coverage.repos[2]).toMatchObject({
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
                declEndLine: 1,
              },
              {
                id: 'original/pixel-dungeon:X.java#f@2',
                kind: 'field',
                name: 'f',
                startLine: 2,
                endLine: 2,
                declEndLine: null,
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

  it('清单里有文件不在索引里，或者在索引里一个节点都没有时，成员总数算不出来，原因里列出文件，做法是同步索引', async () => {
    writeRepos();
    write(root, 'docs/research/espd/plan.md', '[A](/pd.ignore/espd/src/a/A.java#f)\n');
    vi.mocked(openIndex).mockImplementation(async (indexRoot) => {
      if (basename(indexRoot) !== 'espd') throw new Error('没有索引');
      // D.java、F.java 不在索引里；E.java 在索引里却一个节点都没有。
      const indexed = ['src/a/A.java', 'src/a/B.java', 'src/b/C.java', 'src/b/E.java'];
      return handIndex(
        indexed,
        indexed.flatMap((path) => (path === 'src/b/E.java' ? [] : [[path, nodesOfX()] as const])),
      );
    });
    const coverage = await run();
    expect(coverage.repos[0]?.members).toMatchObject({ total: null, pointed: 1 });
    expect(coverage.repos[0]?.members.unavailable).toBe(
      `espd：2 个 Java 文件不在索引里（${join(root, 'pd.ignore/espd')}），如 src/b/D.java、src/c/F.java；1 个 Java 文件在索引里一个节点都没有，如 src/b/E.java`,
    );
    expect(coverage.repos[0]?.members.remedy).toBe(
      `索引不是按钉住的提交建的，${SYNC('pd.ignore/espd')}`,
    );
  });

  it('最后一个用某个索引的仓库算完就关掉它：原版两个仓库共用 pd.ignore/original 的索引，zeta 用自己的', async () => {
    writeRepos();
    const log: string[] = [];
    indexStandsIn(log);
    await run();
    const at = (event: string): number => {
      const index = log.indexOf(event);
      if (index === -1) throw new Error(`没有这件事：${event}；实际的先后是 ${log.join(' → ')}`);
      return index;
    };
    // 仓库按仓库键排：espd、original/PD-classes、original/pixel-dungeon、zeta。
    expect(log.slice(0, 2)).toEqual(['open:pd.ignore/espd', 'nodesInFiles:pd.ignore/espd']);
    // espd 的索引只有它自己用：下一个仓库查索引之前就关掉了。
    expect(at('close:pd.ignore/espd')).toBeLessThan(at('nodesInFiles:pd.ignore/original'));
    // 原版两个仓库共用一个索引：只打开一次，第二个仓库查完才关，关在 zeta 查它的索引之前。
    expect(log.filter((event) => event === 'open:pd.ignore/original')).toHaveLength(1);
    expect(log.filter((event) => event === 'nodesInFiles:pd.ignore/original')).toHaveLength(2);
    expect(log.lastIndexOf('nodesInFiles:pd.ignore/original')).toBeLessThan(
      at('close:pd.ignore/original'),
    );
    expect(at('close:pd.ignore/original')).toBeLessThan(at('nodesInFiles:pd.ignore/zeta'));
    // 每个索引只关一次，都关了。
    expect(log.filter((event) => event.startsWith('close:')).sort()).toEqual([
      'close:pd.ignore/espd',
      'close:pd.ignore/original',
      'close:pd.ignore/zeta',
    ]);
  });

  it('中途出错时，还开着的索引在 aggregateCoverage 返回前也关掉', async () => {
    writeRepos();
    const log: string[] = [];
    indexStandsIn(log);
    const trees = listJavaTrees(root, lock());
    // 原版的两个仓库共用一个索引：PD-classes 算完时索引还开着，轮到 pixel-dungeon 时文件清单读不了，命令出错。
    const bomb = trees.find((tree) => tree.repoKey === 'original/pixel-dungeon');
    if (bomb === undefined) throw new Error('测试仓库没写出来');
    const files = bomb.files;
    const broken: JavaTree = {
      ...bomb,
      get files() {
        if (log.includes('open:pd.ignore/original')) throw new Error('文件清单读不了');
        return files;
      },
    };
    await expect(
      aggregateCoverage(
        root,
        buildIndex(root),
        trees.map((tree) => (tree === bomb ? broken : tree)),
        lock(),
      ),
    ).rejects.toThrow('文件清单读不了');
    expect(log.slice(0, 5)).toEqual([
      'open:pd.ignore/espd',
      'nodesInFiles:pd.ignore/espd',
      'open:pd.ignore/original',
      'close:pd.ignore/espd',
      'nodesInFiles:pd.ignore/original',
    ]);
    // 出错以后没有再打开别的索引，原版的索引关掉了。
    expect(log.slice(5)).toEqual(['close:pd.ignore/original']);
  });
});
