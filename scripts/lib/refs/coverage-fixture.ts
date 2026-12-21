// coverage.test.ts 和 query-cli.coverage.test.ts 共用的夹具：在临时目录里现写几个上游仓库和一份调研文档，
// 再给索引和钉住提交的文件内容、文件树提供手写的替身。不依赖工作区里的 pd.ignore/，也不联网。
import {
  type Dirent,
  mkdirSync,
  readFileSync,
  readdirSync,
  realpathSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join } from 'node:path';
import type { IndexNode, IndexReader } from './index-reader.ts';

/** 一个最简的 Java 文件：class X 在第 1–4 行（左花括号在第 1 行）、字段 f 在第 2 行、方法 m 在第 3 行。 */
export const X_JAVA = 'class X {\n  int f;\n  void m() {}\n}\n';

/** writeFixtures 写出的 upstream.lock.json：四个仓库的提交都是假的，替身不真的去读 git。 */
export const FIXTURE_COMMITS = {
  alpha: 'a1',
  empty: 'e1',
  beta: 'b1',
  gone: 'g1',
} as const;

/**
 * 夹具里的几个仓库。alpha 有两个可算的 Java 文件和一个测试源码；empty 只有 README；beta、gone 只在
 * upstream.lock.json 里有条目，pd.ignore/ 下没有目录。research 是 docs/research/plan.md 的内容。
 */
export function writeFixtures(root: string, research = ''): void {
  write(root, 'upstream.lock.json', `${JSON.stringify(FIXTURE_COMMITS, null, 2)}\n`);
  write(root, 'pd.ignore/alpha/src/a/A.java', X_JAVA);
  write(root, 'pd.ignore/alpha/src/b/B.java', X_JAVA);
  write(root, 'pd.ignore/alpha/test/T.java', X_JAVA);
  write(root, 'pd.ignore/empty/README.md', '# 没有源码的仓库\n');
  write(root, 'docs/research/plan.md', research);
}

export function write(root: string, rel: string, text: string | Uint8Array): void {
  const abs = join(root, rel);
  mkdirSync(dirname(abs), { recursive: true });
  writeFileSync(abs, text);
}

/**
 * 目录下的全部文件，路径相对这个目录；目录不存在时是空数组。
 * 指向目录的软链跟过去列（真仓库里也这样列），悬空的软链跳过。
 */
export function filesUnder(dir: string, prefix = '', entered: Set<string> = new Set()): string[] {
  let entries: Dirent[];
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch {
    return [];
  }
  // 软链成环时按真实路径认出已经走进过的目录，不再进。
  const real = realpathSync(dir);
  if (entered.has(real)) return [];
  entered.add(real);
  const files: string[] = [];
  for (const entry of entries) {
    const abs = join(dir, entry.name);
    if (isDirectory(abs))
      files.push(...filesUnder(join(dir, entry.name), `${prefix}${entry.name}/`, entered));
    else files.push(prefix + entry.name);
  }
  return files.sort();
}

function isDirectory(abs: string): boolean {
  try {
    return statSync(abs).isDirectory();
  } catch {
    return false;
  }
}

// 上游仓库里生成物和工具自己的目录，里面的 Java 不是要对照的源码（与 coverage.ts 的清单一致）。
const NOT_SOURCE_DIRS = new Set([
  '.git',
  '.codegraph',
  'node_modules',
  'dist',
  'coverage',
  'build',
  '.gradle',
]);

/**
 * 钉住提交的文件树的替身：按工作区列全部文件。测试目录不是 git 仓库，拿工作区当作「检出在钉住提交上」的样子；
 * 工具自己的目录（.codegraph 这些）不是源码，不列。
 */
export function treeOfWorkspace(repoPath: string): string[] {
  return filesUnder(repoPath).filter(
    (file) => !file.split('/').some((segment) => NOT_SOURCE_DIRS.has(segment)),
  );
}

/** 一个 X.java 的节点：file、class X、字段 f、方法 m。 */
export function nodesOfX(): IndexNode[] {
  return [
    { kind: 'file', name: 'X.java', qualifiedName: 'X', startLine: 1, endLine: 4, signature: '' },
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
  ];
}

/** 钉住提交的文件内容的替身：测试目录不是 git 仓库，改从工作区读。清单外的文件值是 null。 */
export function blobsFromWorkspace(
  repoPath: string,
  _commit: string,
  wanted: readonly string[],
): Map<string, string | null> {
  return new Map(
    wanted.map((file) => {
      try {
        return [file, readFileSync(join(repoPath, file), 'utf8')] as const;
      } catch {
        return [file, null] as const;
      }
    }),
  );
}

/**
 * 手写的索引：文件列表就是 paths，节点表只有 nodes 里列的这些；close 调用几次记在 closed 上。
 * 文件记录里的内容哈希按 hashes 给；没有给的记 null，也就是索引没记哈希，调研覆盖没法拿它核对钉住提交的内容。
 */
export function handIndex(
  paths: readonly string[],
  nodes: readonly (readonly [string, readonly IndexNode[]])[],
  hashes: ReadonlyMap<string, string | null> = new Map(),
): IndexReader & { closed: number } {
  const table = new Map(nodes);
  const record = (path: string) => ({ path, contentHash: hashes.get(path) ?? null });
  const reader: IndexReader & { closed: number } = {
    closed: 0,
    files: () => paths.map(record),
    file: (path) => (paths.includes(path) ? record(path) : null),
    nodesIn: (path) => [...(table.get(path) ?? [])],
    nodesInFiles: (wanted) =>
      new Map(
        wanted.flatMap((path) => {
          const list = table.get(path);
          return list === undefined ? [] : [[path, [...list]] as const];
        }),
      ),
    close: () => {
      reader.closed += 1;
    },
  };
  return reader;
}

/** 每个仓库的 Java 文件在索引里的路径：不是原版的仓库就是文件路径本身。 */
export function indexedPaths(repoKey: string, files: readonly string[]): string[] {
  const prefix = repoKey.startsWith('original/') ? `${repoKey.slice('original/'.length)}/` : '';
  return files.map((file) => `${prefix}${file}`);
}
