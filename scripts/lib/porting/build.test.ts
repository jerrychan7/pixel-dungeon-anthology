// generate 的主体：用一份手写的最小索引和一张只有一个 Java 文件的内容表，把生成清单的路径走一遍。
// 打开索引（CodeGraph）和读 git 的几个函数换成测试里给定的返回值，只看 build.ts 自己怎么核对、怎么拼清单。
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { contentHash, gitBlobs, gitTree, pinnedState } from '../refs/lock.ts';
import { buildLedger, type LedgerBuild } from './build.ts';
import {
  openIndex,
  type IndexFileRecord,
  type IndexNode,
  type IndexReader,
} from '../refs/index-reader.ts';
import type { RepoPin } from './upstream.ts';

vi.mock('../refs/index-reader.ts', () => ({ openIndex: vi.fn() }));
vi.mock('../refs/lock.ts', async (loadOriginal) => ({
  ...(await loadOriginal<typeof import('../refs/lock.ts')>()),
  pinnedState: vi.fn(),
  gitTree: vi.fn(),
  gitBlobs: vi.fn(),
}));

const REPO = 'original/game';
const COMMIT = '0123456789abcdef0123456789abcdef01234567';
const PIN: RepoPin = { repo: REPO, commit: COMMIT, repoPath: '/repos/game' };
const INDEX_ROOT = '/repos/pd.ignore/original';
const REPO_ROOT = '/repos';
const FILE = 'src/com/example/Hero.java';
/** 条目 id 的前缀。 */
const PREFIX = `${REPO}:${FILE}`;
/** 同一个文件在索引里的路径：前面多一段仓库目录名。 */
const INDEXED = `game/${FILE}`;
const README = 'README.md';
const OTHER = 'src/com/example/Other.java';
const REMOVED = 'removed.java';

/**
 * Hero.java 共 9 行：类声明的注解在第 3 行，注解参数里有一对花括号，类体的左花括号在第 4 行；
 * 字段 STR 第 5 行，方法 ready 第 6–8 行。
 */
const SOURCE = [
  'package com.example;',
  '',
  '@SuppressWarnings({"unchecked", "rawtypes"})',
  'public class Hero extends Char {',
  '\tpublic int STR;',
  '',
  '\tpublic void ready() {',
  '\t}',
  '}',
  '',
].join('\n');

/** 索引里 Hero.java 的节点。 */
const NODES: readonly IndexNode[] = [
  node('file', 'Hero.java', 'src/com/example/Hero.java', [1, 9]),
  node('class', 'Hero', 'com.example::Hero', [3, 9]),
  node('field', 'STR', 'com.example::Hero::STR', [5, 5]),
  node('method', 'ready', 'com.example::Hero::ready', [6, 8], 'public void ready()'),
];

/** 用简写造索引节点：种类、名字、全名、起止行、签名。 */
function node(
  kind: string,
  name: string,
  qualifiedName: string,
  lines: readonly [number, number],
  signature = '',
): IndexNode {
  return {
    kind,
    name,
    qualifiedName,
    startLine: lines[0],
    endLine: lines[1],
    signature,
  };
}

/** 手写的索引，另外记下自己关上了没有。 */
interface HandIndex extends IndexReader {
  isClosed(): boolean;
}

/** 手写的最小索引：文件列表就是 records，节点表只有 NODES 这一份。 */
function handIndex(records: readonly IndexFileRecord[]): HandIndex {
  let closed = false;
  return {
    files: () => records,
    file: (path) => records.find((record) => record.path === path) ?? null,
    nodesIn: (path) => (path === INDEXED ? NODES : []),
    nodesInFiles: (paths) =>
      new Map(paths.filter((path) => path === INDEXED).map((path) => [path, NODES])),
    close: () => {
      closed = true;
    },
    isClosed: () => closed,
  };
}

/** 走一遍生成清单：只有这一个仓库，索引与钉住提交对得上。 */
function build(): Promise<LedgerBuild> {
  return buildLedger([PIN], INDEX_ROOT, REPO_ROOT);
}

/** 内容表：钉住提交里各 Java 文件的内容，读不到的是 null。 */
function contentsOf(entries: [string, string | null][]): Map<string, string | null> {
  return new Map(entries);
}

describe('buildLedger', () => {
  let index: HandIndex;

  beforeEach(() => {
    index = handIndex([{ path: INDEXED, contentHash: contentHash(SOURCE) }]);
    vi.mocked(openIndex).mockResolvedValue(index);
    vi.mocked(pinnedState).mockReturnValue({ kind: 'ok', head: COMMIT, dirtyTracked: false });
    vi.mocked(gitTree).mockReturnValue([README, FILE]);
    vi.mocked(gitBlobs).mockImplementation(() => contentsOf([[FILE, SOURCE]]));
  });

  afterEach(() => {
    vi.mocked(openIndex).mockReset();
    vi.mocked(pinnedState).mockReset();
    vi.mocked(gitTree).mockReset();
    vi.mocked(gitBlobs).mockReset();
  });

  it('索引与钉住提交对得上时什么问题都没有，类型的 declEndLine 是类体左花括号所在的那一行', async () => {
    const { ledger, problems } = await build();
    expect(problems).toEqual([]);
    expect(openIndex).toHaveBeenCalledWith(INDEX_ROOT);
    expect(pinnedState).toHaveBeenCalledWith(PIN.repoPath);
    expect(gitTree).toHaveBeenCalledWith(PIN.repoPath, COMMIT);
    // 只读索引里也有的 Java 文件的内容；资源文件不读。
    expect(gitBlobs).toHaveBeenCalledWith(PIN.repoPath, COMMIT, [FILE]);
    expect(index.isClosed()).toBe(true);

    expect(ledger.repos).toMatchObject([
      {
        repo: REPO,
        commit: COMMIT,
        files: 2,
        byExtension: { java: 1, md: 1 },
        resources: [{ ext: 'md', files: [README] }],
      },
    ]);
    const hero = ledger.repos[0]?.java[0];
    expect(hero).toMatchObject({
      file: FILE,
      lines: 9,
      parsed: true,
      types: 1,
      methods: 1,
      fields: 1,
      constants: 0,
      enumMembers: 0,
    });
    expect(hero?.items.map((item) => [item.id, item.kind, item.startLine, item.endLine])).toEqual([
      [`${PREFIX}#Hero`, 'class', 3, 9],
      [`${PREFIX}#STR@5`, 'field', 5, 5],
      [`${PREFIX}#ready@6`, 'method', 6, 8],
    ]);
    // 注解参数里的花括号在第 3 行，不算；左花括号在第 4 行。
    expect(hero?.items[0]).toMatchObject({ kind: 'class', declEndLine: 4 });
  });

  it('索引记的内容哈希与钉住提交里的内容对不上时报一条问题，buildLedger 仍算出清单（写不写文件由 generate 决定）', async () => {
    vi.mocked(gitBlobs).mockReturnValue(contentsOf([[FILE, `${SOURCE}// 多出来的一行\n`]]));
    const { ledger, problems } = await build();
    // 索引旧了：同步索引就够（lib/refs/index-problems.ts）。
    expect(problems).toEqual([
      `${REPO}：索引与钉住提交的内容不一致，先同步索引：pd.ignore/original && pnpm exec codegraph sync：${FILE}`,
    ]);
    expect(ledger.repos[0]?.java[0]?.items[0]).toMatchObject({ kind: 'class', declEndLine: 4 });
    expect(index.isClosed()).toBe(true);
  });

  it('内容对不上的问题里写的是这次打开的索引目录（相对仓库根），不写死 pd.ignore/original', async () => {
    // 打开的是 tool 自己目录下的索引；索引里记的哈希不是钉住提交里内容的哈希。
    const file = 'src/Hero.java';
    const pin: RepoPin = { repo: 'tool', commit: COMMIT, repoPath: '/repos/pd.ignore/tool' };
    const toolIndex = handIndex([{ path: file, contentHash: '0'.repeat(64) }]);
    vi.mocked(openIndex).mockResolvedValue(toolIndex);
    vi.mocked(pinnedState).mockReturnValue({ kind: 'ok', head: COMMIT, dirtyTracked: false });
    vi.mocked(gitTree).mockReturnValue([file]);
    vi.mocked(gitBlobs).mockImplementation(() => contentsOf([[file, SOURCE]]));
    const { problems } = await buildLedger([pin], '/repos/pd.ignore/tool', REPO_ROOT);
    expect(problems).toEqual([
      'tool：索引与钉住提交的内容不一致，先同步索引：pd.ignore/tool && pnpm exec codegraph sync：src/Hero.java',
      // 这个替身索引里没有它的节点。
      'tool 解析不出任何条目：src/Hero.java',
    ]);
  });

  it('索引里没记内容哈希时报的是另一句问题：sync 补不上哈希，做法是删掉旧索引重建；buildLedger 仍算出清单（写不写文件由 generate 决定）', async () => {
    // 索引里文件的记录没有 contentHash：和「对不上」不是一回事，各报各的。
    const noHash = handIndex([{ path: INDEXED, contentHash: null }]);
    vi.mocked(openIndex).mockResolvedValue(noHash);
    const { ledger, problems } = await build();
    expect(problems).toEqual([
      `${REPO}：索引没有记录内容哈希，没法核对它是不是按钉住的提交建的，按 README.md「目录」一节重建索引后再跑：先删掉 pd.ignore/original/.codegraph，再 cd pd.ignore/original && pnpm exec codegraph init --yes --local-only：${FILE}`,
    ]);
    expect(ledger.repos[0]?.java[0]?.items[0]).toMatchObject({ kind: 'class', declEndLine: 4 });
    expect(noHash.isClosed()).toBe(true);
  });

  it('钉住提交里读不到文件内容：报一条问题，declEndLine 记 null，不再每个类型各报一条找不到左花括号', async () => {
    vi.mocked(gitBlobs).mockReturnValue(contentsOf([[FILE, null]]));
    const { ledger, problems } = await build();
    expect(problems).toEqual([`${REPO}：钉住提交里读不到文件内容：${FILE}`]);
    const hero = ledger.repos[0]?.java[0];
    // 行数用索引记的（file 节点的结束行）；条目照常建出来。
    expect(hero).toMatchObject({ lines: 9, parsed: true, types: 1, methods: 1, fields: 1 });
    expect(hero?.items).toHaveLength(3);
    expect(hero?.items[0]).toMatchObject({ kind: 'class', declEndLine: null });
  });

  it('git 读不出钉住提交的文件内容时，问题里带着 git 的原话', async () => {
    vi.mocked(gitBlobs).mockImplementation(() => {
      throw new Error('fatal: bad object');
    });
    const { ledger, problems } = await build();
    expect(problems).toEqual([`${REPO}：读不了钉住提交 ${COMMIT} 的文件内容：fatal: bad object`]);
    expect(ledger.repos[0]?.java[0]?.items[0]).toMatchObject({ kind: 'class', declEndLine: null });
  });

  it('索引里有、钉住提交里没有的文件，和钉住提交里有、索引里没有的 Java 文件，各报一条问题', async () => {
    index = handIndex([
      { path: INDEXED, contentHash: contentHash(SOURCE) },
      { path: `game/${REMOVED}`, contentHash: null },
    ]);
    vi.mocked(openIndex).mockResolvedValue(index);
    vi.mocked(gitTree).mockReturnValue([README, OTHER, FILE]);
    const { ledger, problems } = await build();
    expect(problems).toEqual([
      `${REPO}：索引里有，钉住提交里没有：${REMOVED}`,
      `${REPO}：钉住提交里的 Java 文件不在索引里：${OTHER}`,
      `${REPO} 解析不出任何条目：${OTHER}`,
    ]);
    expect(ledger.repos[0]?.java.map((file) => [file.file, file.parsed])).toEqual([
      [FILE, true],
      [OTHER, false],
    ]);
    // 不在索引里的 Java 文件不读内容。
    expect(gitBlobs).toHaveBeenCalledWith(PIN.repoPath, COMMIT, [FILE]);
  });

  it('上游仓库不存在时这个仓库在清单里是空的，不去读文件树和文件内容', async () => {
    vi.mocked(pinnedState).mockReturnValue({ kind: 'missing' });
    const { ledger, problems } = await build();
    expect(problems).toEqual([`pd.ignore/${REPO} 不存在，清单里这个仓库是空的`]);
    expect(ledger.repos[0]).toMatchObject({ repo: REPO, commit: COMMIT, files: 0, java: [] });
    expect(gitTree).not.toHaveBeenCalled();
    expect(gitBlobs).not.toHaveBeenCalled();
    expect(index.isClosed()).toBe(true);
  });

  it('仓库的 git 读不了，或者读不到钉住提交的文件树时，各报一条问题', async () => {
    vi.mocked(pinnedState).mockReturnValue({
      kind: 'error',
      message: 'fatal: not a git repository',
    });
    const broken = await build();
    expect(broken.problems).toEqual([
      `pd.ignore/${REPO} 的 git 读不了：fatal: not a git repository`,
    ]);

    vi.mocked(pinnedState).mockReturnValue({ kind: 'ok', head: COMMIT, dirtyTracked: false });
    vi.mocked(gitTree).mockReturnValue(null);
    const unreadable = await build();
    expect(unreadable.problems).toEqual([`读不到 ${REPO} 钉住提交 ${COMMIT} 的文件树`]);
    expect(unreadable.ledger.repos[0]).toMatchObject({ files: 0, java: [] });
  });

  it('生成到一半抛错时索引也关上', async () => {
    vi.mocked(pinnedState).mockImplementation(() => {
      throw new Error('git 崩了');
    });
    await expect(build()).rejects.toThrow('git 崩了');
    expect(index.isClosed()).toBe(true);
  });
});
