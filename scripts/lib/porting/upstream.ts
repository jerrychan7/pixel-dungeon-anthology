// 上游来源：钉住提交的文件树与文件内容。只读 git 对象和 upstream.lock.json，不碰工作区。
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { gitEnv, type PinnedEntry } from '../refs/lock.ts';
import { readJson } from './json.ts';
import { describe, fieldProblems, isRecord } from './shape.ts';
import type { ResourceGroup } from './types.ts';

/** upstream.lock.json 里以这个开头的键是原版仓库，进清单。 */
export const ORIGINAL_PREFIX = 'original/';
/** 上游仓库都放在仓库根的这个目录下，共同用 pd.ignore/original 的索引。 */
export const UPSTREAM_DIR = 'pd.ignore';

const LOCK_FILE = 'upstream.lock.json';
/** 提交的写法：40 位小写十六进制。 */
const COMMIT = /^[0-9a-f]{40}$/;
const MAX_BUFFER = 256 * 1024 * 1024;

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

/** pd.ignore/original 下共用的索引根。 */
export function originalIndexRoot(repoRoot: string): string {
  return join(repoRoot, UPSTREAM_DIR, ORIGINAL_PREFIX.slice(0, -1));
}

/** 锁里钉住的原版仓库，按键排序。 */
export function originalRepos(lock: ReadonlyMap<string, PinnedEntry>, repoRoot: string): RepoPin[] {
  return [...lock.entries()]
    .filter(([key]) => key.startsWith(ORIGINAL_PREFIX))
    .sort(([left], [right]) => (left < right ? -1 : 1))
    .map(([repo, entry]) => ({
      repo,
      commit: entry.commit,
      repoPath: join(repoRoot, UPSTREAM_DIR, repo),
    }));
}

/** 仓库目录名，也是索引里路径的第一段。 */
export function dirNameOf(repo: string): string {
  return repo.slice(ORIGINAL_PREFIX.length);
}

/**
 * 一次 git 进程读出钉住提交里多个文件的内容。提交里没有的文件，值是 null。
 * paths 原样写进 `<提交>:<路径>`，所以不能是 git 转义过的路径（带引号的那种）。
 */
export function gitBlobs(
  repoPath: string,
  commit: string,
  paths: readonly string[],
): Map<string, string | null> {
  const result = new Map<string, string | null>();
  if (paths.length === 0) return result;
  const output = execFileSync('git', ['-C', repoPath, 'cat-file', '--batch'], {
    env: gitEnv(),
    input: `${paths.map((path) => `${commit}:${path}`).join('\n')}\n`,
    stdio: ['pipe', 'pipe', 'pipe'],
    maxBuffer: MAX_BUFFER,
  });
  for (const [path, content] of parseBatch(output, paths)) result.set(path, content);
  return result;
}

/** cat-file --batch 的输出：每项一行 `<对象> <类型> <大小>`，然后是内容和换行；不存在时是 `<…> missing`。 */
function parseBatch(output: Uint8Array, paths: readonly string[]): Map<string, string | null> {
  const result = new Map<string, string | null>();
  let offset = 0;
  for (const path of paths) {
    const lineEnd = output.indexOf(10, offset);
    if (lineEnd === -1) throw new Error('git cat-file --batch 的输出不完整');
    const header = new TextDecoder().decode(output.subarray(offset, lineEnd));
    offset = lineEnd + 1;
    if (header.endsWith(' missing')) {
      result.set(path, null);
      continue;
    }
    const size = Number(header.split(' ')[2]);
    if (!Number.isInteger(size) || size < 0)
      throw new Error(`git cat-file --batch 的输出看不懂：${header}`);
    result.set(path, new TextDecoder().decode(output.subarray(offset, offset + size)));
    offset += size + 1;
  }
  return result;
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
