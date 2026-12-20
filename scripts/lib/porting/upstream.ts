// 上游来源：钉住提交的文件树与文件内容。只读 git 对象和 upstream.lock.json，不碰工作区。
// 仓库目录和索引在哪由 ../refs/lock.ts 的 locateRepo 定，这里只挑出原版仓库。
import { createHash } from 'node:crypto';
import { isOriginalRepo, locateRepo, type PinnedEntry } from '../refs/lock.ts';
import { join } from 'node:path';
import { readJson } from './json.ts';
import { describe, fieldProblems, isRecord } from './shape.ts';
import type { ResourceGroup } from './types.ts';

const LOCK_FILE = 'upstream.lock.json';
/** 提交的写法：40 位小写十六进制。 */
const COMMIT = /^[0-9a-f]{40}$/;

export interface RepoPin {
  /** upstream.lock.json 里的键。 */
  readonly repo: string;
  readonly commit: string;
  /** 仓库在本机的路径。 */
  readonly repoPath: string;
}

/**
 * 核对 upstream.lock.json。generate 开始前调用一次，别的命令不重复核对。每个条目的 commit 要是 40 位小写十六进制，
 * url、committed 是字符串，version 是字符串或 null；条目的键要和上游的目录名对得上：它就是那个目录相对 pd.ignore/ 的路径。
 * 有问题时逐条返回，每条都带着条目的键；没有问题时是空数组。文件读不了或不是 JSON 时抛错。
 */
export function lockProblems(repoRoot: string): readonly string[] {
  const lock: unknown = readJson(join(repoRoot, LOCK_FILE));
  if (!isRecord(lock)) return [`${LOCK_FILE} 不是对象，现在是${describe(lock)}`];
  return Object.entries(lock).flatMap(([key, entry]) => entryProblems(key, entry));
}

/** 一个条目的问题：键的写法、各个字段的类型、commit 的写法，每处一句，句首都带着条目的键。 */
function entryProblems(key: string, entry: unknown): readonly string[] {
  const where = `${LOCK_FILE} 的 ${key}`;
  if (!isRecord(entry)) return [`${where} 应该是对象，现在是${describe(entry)}`];
  const { commit, url, version, committed } = entry;
  const problems: string[] = [
    ...(isDirName(key)
      ? []
      : [
          `${where}：键要是 pd.ignore/ 下的目录名，也就是从 pd.ignore/ 算起的相对路径，如 original/pixel-dungeon`,
        ]),
    ...fieldProblems(where, 'url', 'string', url),
  ];
  // version 可以写 null（没有发行版本的仓库），写了别的就要是字符串。
  if (version !== null) problems.push(...fieldProblems(where, 'version', 'string', version));
  problems.push(
    ...fieldProblems(where, 'committed', 'string', committed),
    ...fieldProblems(where, 'commit', 'string', commit),
  );
  if (typeof commit === 'string' && !COMMIT.test(commit))
    problems.push(
      `${where}：commit 必须是 40 位小写十六进制，现在是「${commit}」${commit.length === 40 ? '' : `，只有 ${commit.length} 位`}`,
    );
  return problems;
}

/** 条目的键就是 pd.ignore/ 下的目录名：用斜杠分开的几段，每一段都不是空的，也不是 . 或 ..。 */
function isDirName(key: string): boolean {
  return key.split('/').every((part) => part !== '' && part !== '.' && part !== '..');
}

/** 锁里钉住的原版仓库，按键排序。 */
export function originalRepos(lock: ReadonlyMap<string, PinnedEntry>, repoRoot: string): RepoPin[] {
  return [...lock.entries()]
    .filter(([key]) => isOriginalRepo(key))
    .sort(([left], [right]) => (left < right ? -1 : 1))
    .map(([repo, entry]) => ({
      repo,
      commit: entry.commit,
      repoPath: locateRepo(repoRoot, repo).repoPath,
    }));
}

/** 内容哈希，算法与 scripts/check-refs.ts 一致：换行统一成 LF 后算 sha256。 */
export function contentHash(content: string): string {
  return createHash('sha256').update(content.replace(/\r\n/g, '\n'), 'utf8').digest('hex');
}

/** 没有扩展名的文件归在这一组。 */
export const NO_EXTENSION = '无扩展名';

/** 小写扩展名；没有扩展名（包括 .gitignore 这种以点开头的文件名）是「无扩展名」。 */
export function extensionOf(path: string): string {
  const base = path.slice(path.lastIndexOf('/') + 1);
  const dot = base.lastIndexOf('.');
  return dot <= 0 ? NO_EXTENSION : base.slice(dot + 1).toLowerCase();
}

/** 按扩展名分组；扩展名按字典序，「无扩展名」排最后，组内路径排序。 */
export function groupByExtension(files: readonly string[]): ResourceGroup[] {
  const groups = new Map<string, string[]>();
  for (const file of files) {
    const ext = extensionOf(file);
    const list = groups.get(ext) ?? [];
    list.push(file);
    groups.set(ext, list);
  }
  return [...groups.entries()]
    .sort(([left], [right]) =>
      left === NO_EXTENSION ? 1 : right === NO_EXTENSION ? -1 : left < right ? -1 : 1,
    )
    .map(([ext, list]) => ({ ext, files: [...list].sort() }));
}

export function isJava(path: string): boolean {
  return path.endsWith('.java');
}

/** 文件的行数，数法与 check-refs 相同：文件末尾换行后面的空行不算。 */
export function countLines(text: string): number {
  const lines = text.split(/\r\n|\r|\n/);
  if (lines[lines.length - 1] === '') lines.pop();
  return lines.length;
}
