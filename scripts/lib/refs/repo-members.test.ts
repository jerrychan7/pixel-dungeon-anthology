// 从索引现算成员的测试：索引与钉住提交的内容用手写的替身，不依赖工作区里的 pd.ignore/，也不读移植清单。
// 和 porting.ignore/ledger.json 逐个对账的用例在 scripts/lib/porting/repo-members.test.ts。
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pointedIdsOf } from './coverage.ts';
import { type IndexNode, type IndexReader, openIndex } from './index-reader.ts';
import { contentHash, gitBlobs, headOf, locateRepo } from './lock.ts';
import { type LedgerItem, type TypeItem } from './members.ts';
import { REMEDIES, openMemberSource, type RepoMembers } from './repo-members.ts';

vi.mock('./index-reader.ts', async (importOriginal) => {
  const actual = await importOriginal<typeof import('./index-reader.ts')>();
  return { ...actual, openIndex: vi.fn(actual.openIndex) };
});
vi.mock('./lock.ts', async (importOriginal) => {
  const actual = await importOriginal<typeof import('./lock.ts')>();
  return { ...actual, gitBlobs: vi.fn(actual.gitBlobs), headOf: vi.fn(actual.headOf) };
});

afterEach(() => {
  vi.mocked(openIndex).mockReset();
  vi.mocked(gitBlobs).mockReset();
  vi.mocked(headOf).mockReset();
  // 用例不另设时：取不到工作区的 HEAD，按「工作区在钉住的提交上」给做法。
  vi.mocked(headOf).mockReturnValue(null);
});

// 替身索引里的节点与钉住提交里的内容：A.java 有 class X（左花括号在第 1 行）、字段 f（第 2 行）、方法 m（第 3 行）；
// B.java 是带注解的类（注解第 1 行、声明与左花括号第 2 行）。
const NODES: ReadonlyMap<string, readonly IndexNode[]> = new Map([
  [
    'PD-classes/a/A.java',
    [
      {
        kind: 'file',
        name: 'A.java',
        qualifiedName: 'A',
        startLine: 1,
        endLine: 4,
        signature: '',
      },
      { kind: 'class', name: 'X', qualifiedName: 'X', startLine: 1, endLine: 4, signature: '' },
      {
        kind: 'field',
        name: 'f',
        qualifiedName: 'X::f',
        startLine: 2,
        endLine: 2,
        signature: 'int f',
      },
      {
        kind: 'method',
        name: 'm',
        qualifiedName: 'X::m',
        startLine: 3,
        endLine: 3,
        signature: 'void m()',
      },
    ],
  ],
  [
    'PD-classes/b/B.java',
    [
      {
        kind: 'file',
        name: 'B.java',
        qualifiedName: 'B',
        startLine: 1,
        endLine: 3,
        signature: '',
      },
      {
        kind: 'interface',
        name: 'Y',
        qualifiedName: 'Y',
        startLine: 1,
        endLine: 3,
        signature: '',
      },
    ],
  ],
]);
const CONTENT = new Map([
  ['a/A.java', 'class X {\n  int f;\n  void m() {}\n}\n'],
  ['b/B.java', '@Deprecated\npublic interface Y {\n}\n'],
]);

/** 索引不存在时建索引的做法一句（lib/refs/index-problems.ts 的 rebuildIndexRemedy），索引目录是 pd.ignore/original。 */
const REBUILD =
  '按 README.md「目录」一节重建索引后再跑：cd pd.ignore/original && pnpm exec codegraph init --yes --local-only';
/** 索引与钉住提交的内容不一致时同步索引的做法一句（index-problems.ts）。已经建好的索引 codegraph init 不动，所以是 sync。 */
const SYNC = '先同步索引：pd.ignore/original && pnpm exec codegraph sync';
/** 工作区在钉住的提交上时，「索引不是按钉住的提交建的」的做法。 */
const STALE_REMEDY = `索引不是按钉住的提交建的，${SYNC}`;
/** 索引打不开、或者开索引以后查询出错时删掉重建的做法一句（index-problems.ts 的 recreateIndexRemedy）。 */
const RECREATE =
  '按 README.md「目录」一节重建索引后再跑：先删掉 pd.ignore/original/.codegraph，再 cd pd.ignore/original && pnpm exec codegraph init --yes --local-only';

/**
 * 替身索引里记的内容哈希：按 CONTENT 算，和钉住提交里的内容对得上，也就是「索引是按钉住的提交建的」。
 * CONTENT 里没有的文件记 null。
 */
function hashesOfContent(): Map<string, string | null> {
  return new Map(
    [...CONTENT].map(([file, content]) => [`PD-classes/${file}`, contentHash(content)]),
  );
}

describe('从索引现算成员（替身）', () => {
  const location = locateRepo('/repo', 'original/PD-classes');
  const FILES = ['a/A.java', 'b/B.java'];
  const COMMIT = 'c0b69';
  const readers: (IndexReader & { closed: number })[] = [];

  /**
   * 索引里有 nodes 这些节点；不另给时就是 NODES。内容按 CONTENT 给。
   * 索引里记的内容哈希按 hashes 给；不另给时和 CONTENT 对得上。
   */
  function standIn(
    nodes: ReadonlyMap<string, readonly IndexNode[]> = NODES,
    hashes: ReadonlyMap<string, string | null> = hashesOfContent(),
  ): void {
    readers.length = 0;
    vi.mocked(openIndex).mockImplementation(async () => {
      const reader = handIndex([...nodes.keys()], nodes, hashes);
      readers.push(reader);
      return reader;
    });
    vi.mocked(gitBlobs).mockImplementation((_repoPath, _commit, paths) => {
      const got = new Map<string, string | null>();
      for (const path of paths) got.set(path, CONTENT.get(path) ?? null);
      return got;
    });
  }

  const declEndLines = (members: RepoMembers, file: string): readonly unknown[] =>
    members.membersOf(file)?.items.map((item) => (isTypeItem(item) ? item.declEndLine : null)) ??
    [];

  it('成员个数只看索引里的节点，不读内容；成员表第一次问到时才读钉住提交里的内容，读过就记住', async () => {
    standIn();
    const source = await openMemberSource();
    const members = await source.repo(location, COMMIT, FILES, []);
    expect(members.files).toEqual(FILES);
    expect(members.memberCountOf('a/A.java')).toBe(3);
    expect(members.total).toBe(4);
    expect(members.unavailable).toBeNull();
    expect(members.reason).toBeNull();
    expect(gitBlobs).not.toHaveBeenCalled();

    expect(members.membersOf('a/A.java')?.items.map((item) => item.id)).toEqual([
      'original/PD-classes:a/A.java#X',
      'original/PD-classes:a/A.java#f@2',
      'original/PD-classes:a/A.java#m@3',
    ]);
    expect(gitBlobs).toHaveBeenCalledTimes(1);
    expect(vi.mocked(gitBlobs).mock.calls[0]?.slice(0, 3)).toEqual([
      location.repoPath,
      COMMIT,
      ['a/A.java'],
    ]);
    // 带注解的类：类声明的结束行是左花括号所在的第 2 行。
    expect(declEndLines(members, 'b/B.java')).toEqual([2]);
    // 两个文件的内容都读过，索引里记的哈希和内容对得上：不算不出来。
    expect(members.unavailable).toBeNull();
    expect(members.total).toBe(4);
    members.membersOf('a/A.java');
    expect(gitBlobs).toHaveBeenCalledTimes(2);
    source.close();
  });

  it('一次读出有链接的文件的成员表；同一个索引只打开一次，用完关掉', async () => {
    standIn();
    const source = await openMemberSource();
    await source.repo(location, COMMIT, FILES, ['a/A.java', 'b/B.java']);
    expect(vi.mocked(gitBlobs).mock.calls[0]?.slice(0, 3)).toEqual([
      location.repoPath,
      COMMIT,
      ['a/A.java', 'b/B.java'],
    ]);
    // 原版的另一个仓库用同一个索引。
    await source.repo(locateRepo('/repo', 'original/pixel-dungeon'), 'ca458', [], []);
    expect(openIndex).toHaveBeenCalledTimes(1);
    source.close();
    await vi.waitFor(() => {
      expect(readers[0]?.closed).toBe(1);
    });
  });

  it('清单里有文件不在索引里时，它的成员表是 null、个数是 0，总数算不出来，原因里列出它', async () => {
    standIn();
    const source = await openMemberSource();
    const files = [...FILES, 'c/C.java'];
    const members = await source.repo(location, COMMIT, files, []);
    expect(members.membersOf('c/C.java')).toBeNull();
    expect(members.memberCountOf('c/C.java')).toBe(0);
    expect(members.total).toBeNull();
    expect(members.unavailable).toBe(
      `1 个 Java 文件不在索引里（${location.indexRoot}），如 c/C.java`,
    );
    const reason = members.reason;
    expect(reason).toBe('staleIndex');
    if (reason === null) throw new Error('上面已经断言过不是 null');
    expect(members.remedy).toBe(STALE_REMEDY);
    // 能算的文件照常。
    expect(members.membersOf('a/A.java')?.items.length).toBe(3);
    source.close();
  });

  it('不在索引里的文件多于三个时，原因里只列前三个，个数照实写', async () => {
    standIn();
    const source = await openMemberSource();
    const members = await source.repo(
      location,
      COMMIT,
      [...FILES, 'c/C.java', 'c/D.java', 'c/E.java', 'c/F.java'],
      [],
    );
    expect(members.unavailable).toBe(
      `4 个 Java 文件不在索引里（${location.indexRoot}），如 c/C.java、c/D.java、c/E.java`,
    );
    source.close();
  });

  it('文件在索引里却一个节点都没有时也按索引不是按钉住的提交建的处理：成员表是 null、总数算不出来，原因里单列', async () => {
    // 索引的文件清单里有 a/A.java、b/B.java，节点却只有 B.java 的；C.java 一个节点都没有。
    const nodes = new Map<string, readonly IndexNode[]>([
      ['PD-classes/a/A.java', []],
      ['PD-classes/b/B.java', NODES.get('PD-classes/b/B.java') ?? []],
      ['PD-classes/c/C.java', []],
    ]);
    standIn(nodes);
    const source = await openMemberSource();
    const members = await source.repo(location, COMMIT, [...FILES, 'c/C.java'], ['a/A.java']);
    expect(members.membersOf('a/A.java')).toBeNull();
    expect(members.membersOf('b/B.java')?.items.length).toBe(1);
    expect(members.total).toBeNull();
    expect(members.unavailable).toBe('2 个 Java 文件在索引里一个节点都没有，如 a/A.java、c/C.java');
    expect(members.reason).toBe('staleIndex');
    source.close();
  });

  it('两种对不上的文件都有时，原因里两句话都写', async () => {
    const nodes = new Map<string, readonly IndexNode[]>(NODES);
    nodes.set('PD-classes/a/A.java', []);
    standIn(nodes);
    const source = await openMemberSource();
    const members = await source.repo(location, COMMIT, [...FILES, 'c/C.java'], []);
    expect(members.unavailable).toBe(
      `1 个 Java 文件不在索引里（${location.indexRoot}），如 c/C.java；1 个 Java 文件在索引里一个节点都没有，如 a/A.java`,
    );
    source.close();
  });

  it('索引里记的内容哈希与钉住提交里的内容对不上：总数算不出来，原因里写明提交和文件；只核对真的读了内容的文件', async () => {
    const hashes = new Map(hashesOfContent());
    // 索引是按 b/B.java 的另一个版本建的。
    hashes.set('PD-classes/b/B.java', contentHash('public interface Y {\n}\n'));
    standIn(NODES, hashes);
    const source = await openMemberSource();
    const members = await source.repo(location, COMMIT, FILES, []);
    // 还没有读内容，对不上也发现不了；不为了核对去多读。
    expect(members.total).toBe(4);
    expect(members.unavailable).toBeNull();
    expect(gitBlobs).not.toHaveBeenCalled();
    // a/A.java 的哈希对得上，读过以后照常算得出来。
    members.membersOf('a/A.java');
    expect(members.total).toBe(4);
    expect(members.unavailable).toBeNull();
    // 读 b/B.java 才发现对不上：总数算不出来，成员表照常给。
    expect(members.membersOf('b/B.java')?.items.length).toBe(1);
    expect(members.total).toBeNull();
    expect(members.unavailable).toBe(
      `索引里记的文件内容与钉住提交 ${COMMIT} 里的不一致：1 个文件，如 b/B.java`,
    );
    expect(members.reason).toBe('staleIndex');
    // 原因句只说哪些文件对不上；「索引不是按钉住的提交建的」和做法在做法句里。工作区在钉住的提交上时同步索引就够。
    expect(members.remedy).toBe(STALE_REMEDY);
    source.close();
  });

  it('索引不是按钉住的提交建的、工作区又不在钉住的提交上：原因句末尾写工作区现在在哪个提交，做法先检出再同步索引', async () => {
    const HEAD = 'd4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3';
    vi.mocked(headOf).mockReturnValue(HEAD);
    standIn();
    const source = await openMemberSource();
    const members = await source.repo(location, COMMIT, [...FILES, 'c/C.java'], []);
    expect(members.unavailable).toBe(
      `1 个 Java 文件不在索引里（${location.indexRoot}），如 c/C.java；工作区现在在 d4e5f6a`,
    );
    expect(members.reason).toBe('staleIndex');
    expect(members.remedy).toBe(
      `先到 pd.ignore/original/PD-classes 下执行 git checkout ${COMMIT}，再同步索引：pd.ignore/original && pnpm exec codegraph sync`,
    );
    // HEAD 是在哪个仓库目录上取的。
    expect(headOf).toHaveBeenCalledWith(location.repoPath);
    source.close();
  });

  it('同一个仓库里既有不在索引里的文件、又有内容对不上的文件：两段都在，按索引不是按钉住的提交建的处理', async () => {
    const hashes = new Map(hashesOfContent());
    hashes.set('PD-classes/a/A.java', '0'.repeat(64));
    standIn(NODES, hashes);
    const source = await openMemberSource();
    const members = await source.repo(location, COMMIT, [...FILES, 'c/C.java'], ['a/A.java']);
    expect(members.unavailable).toBe(
      `1 个 Java 文件不在索引里（${location.indexRoot}），如 c/C.java；` +
        `索引里记的文件内容与钉住提交 ${COMMIT} 里的不一致：1 个文件，如 a/A.java`,
    );
    expect(members.reason).toBe('staleIndex');
    expect(members.total).toBeNull();
    source.close();
  });

  it('对不上的文件多于三个时，原因里只列前三个，个数照实写', async () => {
    const files = ['a/A.java', 'b/B.java', 'c/C.java', 'd/D.java'];
    const classY = NODES.get('PD-classes/b/B.java') ?? [];
    const nodes = new Map(
      files.map((file): [string, readonly IndexNode[]] => [`PD-classes/${file}`, classY]),
    );
    // 索引里每个文件记的哈希都不是内容的哈希。
    standIn(
      nodes,
      new Map(files.map((file): [string, string] => [`PD-classes/${file}`, '0'.repeat(64)])),
    );
    vi.mocked(gitBlobs).mockImplementation(
      (_repoPath, _commit, paths) => new Map(paths.map((path) => [path, 'class Y {\n}\n'])),
    );
    const source = await openMemberSource();
    const members = await source.repo(location, COMMIT, files, files);
    expect(members.unavailable).toBe(
      `索引里记的文件内容与钉住提交 ${COMMIT} 里的不一致：4 个文件，如 a/A.java、b/B.java、c/C.java`,
    );
    expect(members.reason).toBe('staleIndex');
    source.close();
  });

  it('索引里没记内容哈希（是 null）、或者查不到这条记录的文件没法比，不按对不上算', async () => {
    // 哈希全是 null。
    standIn(NODES, new Map());
    const source = await openMemberSource();
    const members = await source.repo(location, COMMIT, FILES, FILES);
    expect(members.unavailable).toBeNull();
    expect(members.total).toBe(4);
    source.close();
    // 文件在清单里，按路径却查不到它的记录。
    const reader = handIndex([...NODES.keys()], NODES, new Map());
    reader.file = () => null;
    vi.mocked(openIndex).mockResolvedValue(reader);
    const other = await openMemberSource();
    const unrecorded = await other.repo(location, COMMIT, FILES, FILES);
    expect(unrecorded.unavailable).toBeNull();
    expect(unrecorded.total).toBe(4);
    other.close();
  });

  it('取文件的记录时出错，也按索引的问题算，不让命令自己出错', async () => {
    standIn();
    const source = await openMemberSource();
    const members = await source.repo(location, COMMIT, FILES, []);
    const reader = readers[0];
    if (reader === undefined) throw new Error('替身索引没有打开');
    reader.file = () => {
      throw new Error('database is locked');
    };
    expect(members.membersOf('a/A.java')?.items.length).toBe(3);
    expect(members.total).toBeNull();
    expect(members.unavailable).toBe(`${location.indexRoot} 的索引查询出错：database is locked`);
    expect(members.reason).toBe('index');
    source.close();
  });

  it('错误信息以句号、换行结尾时，原因里去掉它们：拼进句子后不出现「.。」', async () => {
    vi.mocked(openIndex).mockRejectedValue(new Error('database is locked.'));
    const source = await openMemberSource();
    const members = await source.repo(location, COMMIT, FILES, []);
    expect(members.unavailable).toBe(`${location.indexRoot} 的索引打不开：database is locked`);
    source.close();
    standIn();
    vi.mocked(gitBlobs).mockImplementation(() => {
      throw new Error('not a git repository.\n');
    });
    const again = await openMemberSource();
    const content = await again.repo(location, COMMIT, FILES, ['a/A.java']);
    expect(content.unavailable).toBe(`读不到钉住提交 ${COMMIT} 里的文件内容：not a git repository`);
    again.close();
  });

  it('索引打不开时成员数算不出来，原因里写明是哪个索引、为什么；按索引的问题处理', async () => {
    vi.mocked(openIndex).mockRejectedValue(new Error('没有 .codegraph 目录'));
    const source = await openMemberSource();
    const members = await source.repo(location, COMMIT, FILES, ['a/A.java']);
    expect(members).toMatchObject({
      repoKey: 'original/PD-classes',
      files: FILES,
      total: null,
      unavailable: `${location.indexRoot} 的索引打不开：没有 .codegraph 目录`,
      reason: 'index',
    });
    expect(members.membersOf('a/A.java')).toBeNull();
    expect(gitBlobs).not.toHaveBeenCalled();
    expect(members.remedy).toBe(REBUILD);
    // 同一个索引打不开，不去反复开：原版的另一个仓库问到时不报错，原因里写它自己的仓库名。
    const other = await source.repo(locateRepo('/repo', 'original/pixel-dungeon'), COMMIT, [], []);
    expect(openIndex).toHaveBeenCalledTimes(1);
    expect(other.unavailable).toBe(`${location.indexRoot} 的索引打不开：没有 .codegraph 目录`);
    source.close();
  });

  it('.codegraph 目录在、里面没有 codegraph.db：不去开索引，原因是我们自己的一句话，做法里带着重建索引的命令', async () => {
    // 真的 openIndex（不换成替身）：打开以前先看 .codegraph 目录里有没有 codegraph.db，没有就不去开，也不转述 codegraph 的话。
    const actual = await vi.importActual<typeof import('./index-reader.ts')>('./index-reader.ts');
    vi.mocked(openIndex).mockImplementation(actual.openIndex);
    const tmp = mkdtempSync(join(tmpdir(), 'refs-no-index-'));
    try {
      const noIndex = locateRepo(tmp, 'original/PD-classes');
      mkdirSync(join(noIndex.indexRoot, '.codegraph'), { recursive: true });
      const source = await openMemberSource();
      const members = await source.repo(noIndex, COMMIT, FILES, ['a/A.java']);
      expect(members).toMatchObject({
        total: null,
        reason: 'index',
        unavailable: `${noIndex.indexRoot} 的 .codegraph 目录里没有建好的索引（缺 codegraph.db）`,
        remedy: REBUILD,
      });
      expect(members.membersOf('a/A.java')).toBeNull();
      expect(gitBlobs).not.toHaveBeenCalled();
      source.close();
    } finally {
      rmSync(tmp, { recursive: true, force: true });
    }
  });

  it('.codegraph 目录里有 codegraph.db、索引却打不开：做法是删掉旧索引再重建，写明要删的目录', async () => {
    // 真的 openIndex：库文件是乱码，codegraph 打不开。库文件在，光跑 init 不会重建，所以做法句里要先删。
    const actual = await vi.importActual<typeof import('./index-reader.ts')>('./index-reader.ts');
    vi.mocked(openIndex).mockImplementation(actual.openIndex);
    const tmp = mkdtempSync(join(tmpdir(), 'refs-broken-index-'));
    try {
      const broken = locateRepo(tmp, 'original/PD-classes');
      mkdirSync(join(broken.indexRoot, '.codegraph'), { recursive: true });
      writeFileSync(
        join(broken.indexRoot, '.codegraph', 'codegraph.db'),
        'not a sqlite file at all',
      );
      const source = await openMemberSource();
      const members = await source.repo(broken, COMMIT, FILES, ['a/A.java']);
      expect(members).toMatchObject({
        total: null,
        reason: 'index',
        remedy: RECREATE,
      });
      // codegraph 对这种情况也只说「没有 .codegraph 索引」：原因里写明目录和库文件都在，免得让人以为索引没建。
      expect(members.unavailable).toBe(
        `${broken.indexRoot} 的索引打不开（.codegraph 目录和 codegraph.db 都在）：${broken.indexRoot} 下没有 .codegraph 索引`,
      );
      source.close();
    } finally {
      rmSync(tmp, { recursive: true, force: true });
    }
  });

  it('索引打开以后取节点时出错，也按索引的问题算：不让命令自己出错，原因里带着错误信息', async () => {
    standIn();
    const source = await openMemberSource();
    const members = await source.repo(location, COMMIT, FILES, []);
    expect(members.total).toBe(4);
    // 之后逐个文件取节点时出错。
    const reader = readers[0];
    if (reader === undefined) throw new Error('替身索引没有打开');
    reader.nodesIn = () => {
      throw new Error('database is locked');
    };
    expect(members.membersOf('a/A.java')).toBeNull();
    expect(members.total).toBeNull();
    expect(members.unavailable).toBe(`${location.indexRoot} 的索引查询出错：database is locked`);
    expect(members.reason).toBe('index');
    // 开了索引才出的错：库文件有问题，做法是删掉重建。
    expect(members.remedy).toBe(RECREATE);
    source.close();
  });

  it('打开索引后按路径确认缺少节点的文件时出错，整个仓库按索引的问题算，不抛出', async () => {
    standIn();
    const broken: IndexReader = {
      ...handIndex([], new Map()),
      file: () => {
        throw new Error('database is locked');
      },
    };
    vi.mocked(openIndex).mockResolvedValue(broken);
    const source = await openMemberSource();
    const members = await source.repo(location, COMMIT, FILES, ['a/A.java']);
    expect(members).toMatchObject({
      files: FILES,
      total: null,
      unavailable: `${location.indexRoot} 的索引查询出错：database is locked`,
      reason: 'index',
      remedy: RECREATE,
    });
    expect(gitBlobs).not.toHaveBeenCalled();
    source.close();
  });

  it('内容不是 UTF-8 时 gitBlobs 给 null：按读不到内容算，成员照索引算，类型的类声明结束行记 null；原因写明不是 UTF-8 编码，做法说重新检出解决不了', async () => {
    standIn();
    vi.mocked(gitBlobs).mockImplementation(
      () =>
        new Map([
          ['a/A.java', null],
          ['b/B.java', null],
        ]),
    );
    const source = await openMemberSource();
    const members = await source.repo(location, COMMIT, FILES, ['b/B.java', 'a/A.java']);
    expect(declEndLines(members, 'a/A.java')).toEqual([null, null, null]);
    expect(members.membersOf('a/A.java')?.items.length).toBe(3);
    // 读不出文本的文件按路径排着列；每个文件只读一次。
    expect(members.total).toBeNull();
    expect(members.unavailable).toBe(
      `钉住提交 ${COMMIT} 里读不到 2 个文件的内容（不是 UTF-8 编码）：a/A.java、b/B.java`,
    );
    expect(members.reason).toBe('encoding');
    expect(REMEDIES.encoding).toBe(
      '重新检出解决不了：这些文件不是 UTF-8 编码。不移植它们就整份写进 exclude.json 并写明理由；要移植就先让上游把编码改成 UTF-8，再更新 upstream.lock.json',
    );
    expect(members.remedy).toBe(REMEDIES.encoding);
    members.membersOf('a/A.java');
    members.membersOf('b/B.java');
    expect(gitBlobs).toHaveBeenCalledTimes(1);
    source.close();
  });

  it('读不到钉住提交里的内容时成员数算不出来，原因写明提交和错误', async () => {
    standIn();
    vi.mocked(gitBlobs).mockImplementation(() => {
      throw new Error('不是一个 git 仓库');
    });
    const source = await openMemberSource();
    const members = await source.repo(location, COMMIT, FILES, []);
    expect(members.total).toBe(4);
    members.membersOf('a/A.java');
    expect(members.total).toBeNull();
    expect(members.unavailable).toBe(`读不到钉住提交 ${COMMIT} 里的文件内容：不是一个 git 仓库`);
    expect(members.reason).toBe('content');
    expect(members.remedy).toBe('到 pd.ignore/ 下把这个仓库检出到钉住的提交');
    // 已经读不到以后不再去读。
    members.membersOf('b/B.java');
    expect(gitBlobs).toHaveBeenCalledTimes(1);
    source.close();
  });

  it('几种原因同时有：索引查询出错排在最前，压过读不到内容（不是 UTF-8 编码）', async () => {
    standIn();
    vi.mocked(gitBlobs).mockImplementation(
      (_repoPath, _commit, paths) => new Map(paths.map((path) => [path, null])),
    );
    const source = await openMemberSource();
    const members = await source.repo(location, COMMIT, FILES, []);
    // 先是读不到内容。
    members.membersOf('a/A.java');
    expect(members.unavailable).toBe(
      `钉住提交 ${COMMIT} 里读不到 1 个文件的内容（不是 UTF-8 编码）：a/A.java`,
    );
    expect(members.reason).toBe('encoding');
    expect(members.remedy).toBe(REMEDIES.encoding);
    // 之后取节点又出错：报索引的问题，不报读不到内容。
    const reader = readers[0];
    if (reader === undefined) throw new Error('替身索引没有打开');
    reader.nodesIn = () => {
      throw new Error('database is locked');
    };
    expect(members.membersOf('b/B.java')).toBeNull();
    expect(members.unavailable).toBe(`${location.indexRoot} 的索引查询出错：database is locked`);
    expect(members.reason).toBe('index');
    expect(members.total).toBeNull();
    source.close();
  });

  it('几种原因同时有：索引查询出错排在最前，压过索引不是按钉住的提交建的', async () => {
    // c/C.java 不在索引里，a/A.java 记的哈希对不上：两种「索引不是按钉住的提交建的」都有。
    const hashes = new Map(hashesOfContent());
    hashes.set('PD-classes/a/A.java', '0'.repeat(64));
    standIn(NODES, hashes);
    const source = await openMemberSource();
    const members = await source.repo(location, COMMIT, [...FILES, 'c/C.java'], ['a/A.java']);
    expect(members.reason).toBe('staleIndex');
    const reader = readers[0];
    if (reader === undefined) throw new Error('替身索引没有打开');
    reader.nodesIn = () => {
      throw new Error('database is locked');
    };
    expect(members.membersOf('b/B.java')).toBeNull();
    expect(members.unavailable).toBe(`${location.indexRoot} 的索引查询出错：database is locked`);
    expect(members.reason).toBe('index');
    source.close();
  });

  it('几种原因同时有：读不到内容（不是 UTF-8 编码）排在索引不是按钉住的提交建的前面', async () => {
    // c/C.java 不在索引里，b/B.java 记的哈希对不上，a/A.java 的内容读不到。
    const hashes = new Map(hashesOfContent());
    hashes.set('PD-classes/b/B.java', '0'.repeat(64));
    standIn(NODES, hashes);
    vi.mocked(gitBlobs).mockImplementation(
      (_repoPath, _commit, paths) =>
        new Map(
          paths.map((path) => [path, path === 'a/A.java' ? null : (CONTENT.get(path) ?? null)]),
        ),
    );
    const source = await openMemberSource();
    const members = await source.repo(location, COMMIT, [...FILES, 'c/C.java'], FILES);
    expect(members.unavailable).toBe(
      `钉住提交 ${COMMIT} 里读不到 1 个文件的内容（不是 UTF-8 编码）：a/A.java`,
    );
    expect(members.reason).toBe('encoding');
    expect(members.remedy).toBe(REMEDIES.encoding);
    expect(members.total).toBeNull();
    source.close();
  });

  it('几种原因同时有：git 出错排在不是 UTF-8 编码的前面', async () => {
    standIn();
    vi.mocked(gitBlobs).mockImplementation(() => new Map([['a/A.java', null]]));
    const source = await openMemberSource();
    const members = await source.repo(location, COMMIT, FILES, ['a/A.java']);
    members.membersOf('a/A.java');
    expect(members.reason).toBe('encoding');
    // 之后再读别的文件时 git 出错：报 git 的错，做法是检出到钉住的提交。
    vi.mocked(gitBlobs).mockImplementation(() => {
      throw new Error('不是一个 git 仓库');
    });
    members.membersOf('b/B.java');
    expect(members.unavailable).toBe(`读不到钉住提交 ${COMMIT} 里的文件内容：不是一个 git 仓库`);
    expect(members.reason).toBe('content');
    expect(members.remedy).toBe(REMEDIES.content);
    source.close();
  });

  it('几种原因同时有：三种都在时仍是索引查询出错排最前；之后读不到内容，最后才是索引不是按钉住的提交建的', async () => {
    const hashes = new Map(hashesOfContent());
    hashes.set('PD-classes/b/B.java', '0'.repeat(64));
    standIn(NODES, hashes);
    vi.mocked(gitBlobs).mockImplementation(
      (_repoPath, _commit, paths) =>
        new Map(
          paths.map((path) => [path, path === 'a/A.java' ? null : (CONTENT.get(path) ?? null)]),
        ),
    );
    const source = await openMemberSource();
    const files = [...FILES, 'c/C.java'];
    // 只读不到内容、文件对不上时：报读不到内容。
    const content = await source.repo(location, COMMIT, files, FILES);
    expect(content.reason).toBe('encoding');
    expect(content.unavailable).toBe(
      `钉住提交 ${COMMIT} 里读不到 1 个文件的内容（不是 UTF-8 编码）：a/A.java`,
    );
    // 三种都有时：报索引的问题。
    const reader = handIndex([...NODES.keys()], NODES, hashes);
    const inner = reader.nodesIn.bind(reader);
    reader.nodesIn = (path) => {
      // a/A.java 照常给节点（它的内容读得到以后会记下对不上）；别的文件取节点出错。
      if (path.endsWith('a/A.java')) return inner(path);
      throw new Error('database is locked');
    };
    vi.mocked(openIndex).mockResolvedValue(reader);
    const all = await openMemberSource();
    const members = await all.repo(location, COMMIT, files, ['b/B.java', 'a/A.java']);
    expect(members.reason).toBe('index');
    expect(members.unavailable).toBe(`${location.indexRoot} 的索引查询出错：database is locked`);
    all.close();
  });

  it('索引查询出错只记第一次的：后面再出错不覆盖前面的原因', async () => {
    standIn();
    const source = await openMemberSource();
    const members = await source.repo(location, COMMIT, FILES, []);
    const reader = readers[0];
    if (reader === undefined) throw new Error('替身索引没有打开');
    reader.nodesIn = () => {
      throw new Error('database is locked');
    };
    expect(members.membersOf('a/A.java')).toBeNull();
    expect(members.unavailable).toBe(`${location.indexRoot} 的索引查询出错：database is locked`);
    // 之后换成别的错，原因仍是第一次的。
    reader.nodesIn = () => {
      throw new Error('disk I/O error');
    };
    expect(members.membersOf('b/B.java')).toBeNull();
    expect(members.unavailable).toBe(`${location.indexRoot} 的索引查询出错：database is locked`);
    expect(members.reason).toBe('index');
    source.close();
  });

  it('取文件的记录时出错也只记第一次的：后面再出错不覆盖前面的原因', async () => {
    standIn();
    const source = await openMemberSource();
    const members = await source.repo(location, COMMIT, FILES, []);
    const reader = readers[0];
    if (reader === undefined) throw new Error('替身索引没有打开');
    reader.file = () => {
      throw new Error('database is locked');
    };
    // a/A.java 读内容时核对哈希，取记录出错；但内容读到了，成员表照常给。
    expect(members.membersOf('a/A.java')?.items.length).toBe(3);
    expect(members.unavailable).toBe(`${location.indexRoot} 的索引查询出错：database is locked`);
    reader.file = () => {
      throw new Error('disk I/O error');
    };
    expect(members.membersOf('b/B.java')?.items.length).toBe(1);
    expect(members.unavailable).toBe(`${location.indexRoot} 的索引查询出错：database is locked`);
    expect(members.reason).toBe('index');
    source.close();
  });

  it.each(['LF', 'CRLF'])(
    '索引里记的哈希按 %s 算、钉住提交用 CRLF 时可以核对；内容改了一个字符仍报错',
    async (ending) => {
      const crlf = (path: string): string | null =>
        (CONTENT.get(path) ?? '').replace(/\n/g, '\r\n') || null;
      const hashes = hashesOfContent();
      if (ending === 'CRLF')
        for (const file of FILES)
          hashes.set(
            `PD-classes/${file}`,
            createHash('sha256')
              .update(crlf(file) ?? '')
              .digest('hex'),
          );
      standIn(NODES, hashes);
      vi.mocked(gitBlobs).mockImplementation(
        (_repoPath, _commit, paths) =>
          new Map(paths.map((path): [string, string | null] => [path, crlf(path)])),
      );
      const source = await openMemberSource();
      const same = await source.repo(location, COMMIT, FILES, FILES);
      expect(same.unavailable).toBeNull();
      expect(same.total).toBe(4);
      source.close();
      // 内容真的改了一个字符（int f 改成 int g）：和索引里记的对不上。
      standIn(NODES, hashes);
      vi.mocked(gitBlobs).mockImplementation(
        (_repoPath, _commit, paths) =>
          new Map(
            paths.map((path): [string, string | null] => [
              path,
              crlf(path)?.replace('int f;', 'int g;') ?? null,
            ]),
          ),
      );
      const other = await openMemberSource();
      const changed = await other.repo(location, COMMIT, FILES, ['a/A.java']);
      expect(changed.unavailable).toBe(
        `索引里记的文件内容与钉住提交 ${COMMIT} 里的不一致：1 个文件，如 a/A.java`,
      );
      expect(changed.reason).toBe('staleIndex');
      expect(changed.remedy).toBe(STALE_REMEDY);
      other.close();
    },
  );

  it('匿名类里的方法不是成员，但它的行段随成员表一起给出', async () => {
    // A.java：class X 占第 1–10 行；字段 r（第 2–4 行）和方法 act（第 5–9 行）的初始化式、方法体里各有一个匿名类，
    // 里面的方法 run 分别在第 3 行、第 7 行。
    const content = [
      'class X {',
      '  Runnable r = new Runnable() {',
      '    public void run() {}',
      '  };',
      '  void act() {',
      '    Runnable q = new Runnable() {',
      '      public void run() {}',
      '    };',
      '  }',
      '}',
      '',
    ].join('\n');
    const nodes = new Map<string, readonly IndexNode[]>([
      [
        'PD-classes/a/A.java',
        [
          {
            kind: 'file',
            name: 'A.java',
            qualifiedName: 'A',
            startLine: 1,
            endLine: 10,
            signature: '',
          },
          {
            kind: 'class',
            name: 'X',
            qualifiedName: 'X',
            startLine: 1,
            endLine: 10,
            signature: '',
          },
          {
            kind: 'field',
            name: 'r',
            qualifiedName: 'X::r',
            startLine: 2,
            endLine: 4,
            signature: 'Runnable r',
          },
          {
            kind: 'method',
            name: 'run',
            qualifiedName: 'X::<anon@2>::run',
            startLine: 3,
            endLine: 3,
            signature: 'void run()',
          },
          {
            kind: 'method',
            name: 'act',
            qualifiedName: 'X::act',
            startLine: 5,
            endLine: 9,
            signature: 'void act()',
          },
          {
            kind: 'method',
            name: 'run',
            qualifiedName: 'X::<anon@6>::run',
            startLine: 7,
            endLine: 7,
            signature: 'void run()',
          },
        ],
      ],
    ]);
    // 索引里记的是这份内容的哈希，和钉住提交里的内容对得上。
    standIn(nodes, new Map([['PD-classes/a/A.java', contentHash(content)]]));
    vi.mocked(gitBlobs).mockImplementation(() => new Map([['a/A.java', content]]));
    const source = await openMemberSource();
    const members = await source.repo(location, COMMIT, ['a/A.java'], ['a/A.java']);
    expect(members.total).toBe(3);
    const table = members.membersOf('a/A.java');
    expect(table?.items.map((item) => item.name)).toEqual(['X', 'r', 'act']);
    expect(table?.anonymousMethodSpans).toEqual([
      [3, 3],
      [7, 7],
    ]);
    if (table === null) throw new Error('成员表没有算出来');
    const ids = (fragments: readonly string[]): string[] => [...pointedIdsOf(table, fragments)];
    // 行段整个落在成员方法里面的匿名方法里，算指到外面那个成员方法。
    expect(ids(['L7'])).toEqual(['original/PD-classes:a/A.java#act@5']);
    // 字段初始化式里带匿名类：盖住整个字段也伸进了匿名方法，什么都不选；只写名字才算。
    expect(ids(['L2-L4'])).toEqual([]);
    expect(ids(['L3'])).toEqual([]);
    expect(ids(['r'])).toEqual(['original/PD-classes:a/A.java#r@2']);
    source.close();
  });

  it('release：这个索引下的仓库都算完就关掉它，之后又有仓库要用时会重新打开', async () => {
    standIn();
    const source = await openMemberSource();
    await source.repo(location, COMMIT, FILES, []);
    source.release(location.indexRoot);
    await vi.waitFor(() => {
      expect(readers.map((one) => one.closed)).toEqual([1]);
    });
    await source.repo(locateRepo('/repo', 'original/pixel-dungeon'), COMMIT, [], []);
    expect(openIndex).toHaveBeenCalledTimes(2);
    // close 只关还开着的：第一次打开的那个不会再关一次，第二次打开的关掉。
    source.close();
    await vi.waitFor(() => {
      expect(readers.map((one) => one.closed)).toEqual([1, 1]);
    });
  });
});

function isTypeItem(item: LedgerItem): item is TypeItem {
  return 'declEndLine' in item;
}

/**
 * 手写的索引：文件清单就是 paths（索引里的路径），节点表是 nodes，节点既按文件给，也按批给；
 * 文件记录里的内容哈希按 hashes 给（没有的记 null）；close 调用几次记在 closed 上。
 */
function handIndex(
  paths: readonly string[],
  nodes: ReadonlyMap<string, readonly IndexNode[]>,
  hashes: ReadonlyMap<string, string | null> = new Map(),
): IndexReader & { closed: number } {
  const indexed = new Set(paths);
  const record = (path: string) => ({ path, contentHash: hashes.get(path) ?? null });
  const reader: IndexReader & { closed: number } = {
    closed: 0,
    files: () => paths.map(record),
    file: (path) => (indexed.has(path) ? record(path) : null),
    nodesIn: (path) => [...(nodes.get(path) ?? [])],
    nodesInFiles: (wanted) =>
      new Map(
        wanted
          .filter((path) => nodes.has(path))
          .map((path) => [path, [...(nodes.get(path) ?? [])]]),
      ),
    close: () => {
      reader.closed += 1;
    },
  };
  return reader;
}
