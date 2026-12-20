// 从索引现算成员的测试：索引与钉住提交的内容用手写的替身；工作区里有 pd.ignore/ 时，再拿原版两个仓库和移植清单（porting.ignore/ledger.json）逐个对账。
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { isLedger } from '../porting/shape.ts';
import { type IndexNode, type IndexReader, openIndex } from './index-reader.ts';
import { gitBlobs, locateRepo } from './lock.ts';
import { type LedgerItem } from './members.ts';
import { openMemberSource } from './repo-members.ts';

vi.mock('./index-reader.ts', async (importOriginal) => {
  const actual = await importOriginal<typeof import('./index-reader.ts')>();
  return { ...actual, openIndex: vi.fn(actual.openIndex) };
});
vi.mock('./lock.ts', async (importOriginal) => {
  const actual = await importOriginal<typeof import('./lock.ts')>();
  return { ...actual, gitBlobs: vi.fn(actual.gitBlobs) };
});

afterEach(() => {
  vi.mocked(openIndex).mockClear();
  vi.mocked(gitBlobs).mockClear();
});

const repoRoot = join(import.meta.dirname, '..', '..', '..');
const HAS_UPSTREAM = existsSync(join(repoRoot, 'pd.ignore', 'original', '.codegraph'));

describe.skipIf(!HAS_UPSTREAM)('和移植清单对账（pd.ignore/ 不存在时跳过）', () => {
  it('原版两个仓库每个文件的成员，新路径算出来的和 porting.ignore/ledger.json 里的逐个相同', async () => {
    const parsed: unknown = JSON.parse(
      readFileSync(join(repoRoot, 'porting.ignore', 'ledger.json'), 'utf8'),
    );
    if (!isLedger(parsed)) throw new Error('porting.ignore/ledger.json 的形状不对');
    const ledger = parsed;
    const source = await openMemberSource();
    try {
      expect(ledger.repos.map((repo) => repo.repo)).toEqual([
        'original/PD-classes',
        'original/pixel-dungeon',
      ]);
      for (const repo of ledger.repos) {
        const files = repo.java.map((entry) => entry.file);
        const members = await source.repo(
          locateRepo(repoRoot, repo.repo),
          repo.commit,
          files,
          files,
        );
        expect(members.unavailable).toBeNull();
        expect(members.total).toBe(repo.java.reduce((sum, entry) => sum + entry.items.length, 0));
        expect(members.files).toEqual(files);
        for (const entry of repo.java) {
          const table = members.membersOf(entry.file);
          expect(table, `${repo.repo} ${entry.file} 的成员表`).not.toBeNull();
          expect(strip(entry.file, table?.items ?? [])).toEqual(strip(entry.file, entry.items));
        }
      }
    } finally {
      source.close();
    }
  }, 60_000);
});

/** 只留要核对的几个字段；file 只用在报错信息里。 */
function strip(file: string, items: readonly LedgerItem[]) {
  return items.map((item) => ({
    id: item.id,
    kind: item.kind,
    name: item.name,
    startLine: item.startLine,
    endLine: item.endLine,
    ...('declEndLine' in item ? { declEndLine: item.declEndLine } : {}),
  }));
}

// 替身索引里的节点与钉住提交里的内容：A.java 有 class X（左花括号在第 1 行）、字段 f（第 2 行）、方法 m（第 3 行）；B.java 是带注解的接口（注解第 1 行、声明与左花括号第 2 行）。
// A.java：class X（左花括号在第 1 行）、字段 f（第 2 行）、方法 m（第 3 行）。
// B.java：带注解的类（注解第 1 行、声明与左花括号第 2 行）。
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

describe('从索引现算成员（替身）', () => {
  const location = locateRepo('/repo', 'original/PD-classes');
  const FILES = ['a/A.java', 'b/B.java'];
  const COMMIT = 'c0b69';
  let reader: (IndexReader & { closed: number }) | undefined;

  function standIn(): void {
    vi.mocked(openIndex).mockImplementation(async () => {
      reader = handIndex([...NODES.keys()]);
      return reader;
    });
    vi.mocked(gitBlobs).mockImplementation((_repoPath, _commit, paths) => {
      const got = new Map<string, string | null>();
      for (const path of paths) got.set(path, CONTENT.get(path) ?? null);
      return got;
    });
  }

  it('成员个数只看索引里的节点，不读内容；成员表第一次问到时才读钉住提交里的内容，读过就记住', async () => {
    standIn();
    const source = await openMemberSource();
    const members = await source.repo(location, COMMIT, FILES, []);
    expect(members.files).toEqual(FILES);
    expect(members.memberCountOf('a/A.java')).toBe(3);
    expect(members.total).toBe(4);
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
    const first = members.membersOf('b/B.java')?.items[0];
    expect(first !== undefined && 'declEndLine' in first ? first.declEndLine : null).toBe(2);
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
      expect(reader?.closed).toBe(1);
    });
  });

  it('清单里有文件不在索引里时，它的成员表是 null、个数是 0，总数算不出来，原因里列出它', async () => {
    standIn();
    const source = await openMemberSource();
    const files = [...FILES, 'c/C.java'];
    const members = await source.repo(location, COMMIT, files, []);
    expect(members.membersOf('c/C.java')).toBeNull();
    expect(members.total).toBeNull();
    expect(members.unavailable).toBe(
      `1 个 Java 文件不在索引里（${location.indexRoot}），如 c/C.java`,
    );
    // 能算的文件照常。
    expect(members.membersOf('a/A.java')?.items.length).toBe(3);
    source.close();
  });

  it('索引打不开时成员数算不出来，原因里写明是哪个索引、为什么', async () => {
    vi.mocked(openIndex).mockRejectedValue(new Error('没有 .codegraph 目录'));
    const source = await openMemberSource();
    const members = await source.repo(location, COMMIT, FILES, []);
    expect(members).toMatchObject({
      files: FILES,
      total: null,
      unavailable: `${location.indexRoot} 的索引打不开：没有 .codegraph 目录`,
    });
    expect(members.membersOf('a/A.java')).toBeNull();
    expect(gitBlobs).not.toHaveBeenCalled();
    source.close();
  });

  it('提交里没有这个文件时内容是 null：成员照索引算，类型的类声明结束行记 null', async () => {
    standIn();
    vi.mocked(gitBlobs).mockImplementation(() => new Map([['a/A.java', null]]));
    const source = await openMemberSource();
    const members = await source.repo(location, COMMIT, FILES, ['a/A.java']);
    expect(
      members
        .membersOf('a/A.java')
        ?.items.map((item) => ('declEndLine' in item ? item.declEndLine : null)),
    ).toEqual([null, null, null]);
    expect(members.total).toBe(4);
    source.close();
  });

  it('读不到钉住提交里的内容时成员数算不出来，原因写明提交', async () => {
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
    source.close();
  });
});

/** 手写的索引：只有 nodes 里列的文件；节点既按文件给，也按批给。 */
function handIndex(paths: readonly string[]): IndexReader & { closed: number } {
  const indexed = new Set(paths);
  const reader: IndexReader & { closed: number } = {
    closed: 0,
    files: () => paths.map((path) => ({ path, contentHash: null })),
    file: (path) => (indexed.has(path) ? { path, contentHash: null } : null),
    nodesIn: (path) => [...(NODES.get(path) ?? [])],
    nodesInFiles: (wanted) =>
      new Map(
        wanted
          .filter((path) => NODES.has(path))
          .map((path) => [path, [...(NODES.get(path) ?? [])]]),
      ),
    close: () => {
      reader.closed += 1;
    },
  };
  return reader;
}
