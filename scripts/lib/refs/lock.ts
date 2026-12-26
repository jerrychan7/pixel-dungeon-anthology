// 上游仓库的钉住信息和 git 查询。对应 docs/conventions/references.md 的「钉住的第三方源码」。
// 哪个仓库键对应哪个仓库目录、用哪个索引、文件在索引里的路径是什么，也只在这里定（locateRepo、splitUpstreamPath）。
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

/**
 * 这里的 git 调用都是只读的（rev-parse、status、cat-file、ls-tree、show），一律带 --no-optional-locks：
 * 没有它，git status 会刷新 .git/index，顺带建了再删 .git/index.lock，pd.ignore/ 下仓库的 .git 目录的修改时间每跑一次都被改掉。
 * 这个选项只能放在全局选项的位置，所以每次调用都写成 git --no-optional-locks -C <目录> …。
 */
const GIT_ARGS_HEAD = ['--no-optional-locks'] as const;

/** 上游仓库都放在仓库根的这个目录下。 */
export const UPSTREAM_DIR = 'pd.ignore';
/** 原版两个仓库放在 pd.ignore/ 下的这个目录里，共用这个目录的索引。 */
export const ORIGINAL_DIR = 'original';
/** upstream.lock.json 里以这个开头的键是原版仓库，也就是仓库目录在 pd.ignore/original/ 下。 */
export const ORIGINAL_PREFIX = `${ORIGINAL_DIR}/`;

/** 一个仓库键在磁盘上对应的几个目录。 */
export interface RepoLocation {
  /** upstream.lock.json 里的键，也就是仓库目录相对 pd.ignore/ 的路径。 */
  readonly repoKey: string;
  /** 仓库在本机的路径。 */
  readonly repoPath: string;
  /** 这个仓库用的 CodeGraph 索引所在的目录。 */
  readonly indexRoot: string;
  /** 索引目录相对仓库根的路径，如 pd.ignore/original；做法句里告诉人到哪个目录下重建索引时写它。 */
  readonly indexDir: string;
  /**
   * 仓库里的文件在索引里的路径前面多出的那一段。原版两个仓库共用 pd.ignore/original 的索引，
   * 路径前面多出仓库目录名和一个斜杠；别的仓库用自己的索引，是空串。
   */
  readonly indexPrefix: string;
}

/** 原版仓库：upstream.lock.json 里的键以 original/ 开头。 */
export function isOriginalRepo(repoKey: string): boolean {
  return repoKey.startsWith(ORIGINAL_PREFIX);
}

/** 原版两个仓库共用的索引所在的目录。 */
export function originalIndexRoot(repoRoot: string): string {
  return join(repoRoot, UPSTREAM_DIR, ORIGINAL_DIR);
}

/** 仓库里的文件在索引里的路径前面多出的那一段：原版仓库是「仓库目录名/」，别的仓库是空串。 */
export function indexPrefixOf(repoKey: string): string {
  return isOriginalRepo(repoKey) ? `${repoKey.slice(ORIGINAL_PREFIX.length)}/` : '';
}

/** 仓库里的一个文件在它所用的索引里的路径。 */
export function indexPathOf(location: RepoLocation, filePath: string): string {
  return `${location.indexPrefix}${filePath}`;
}

/**
 * 仓库键对应的几个目录：仓库目录、它用的索引、它的文件在索引里的路径前面多出的一段。
 * 键就是仓库目录相对 pd.ignore/ 的路径，如 original/pixel-dungeon。
 */
export function locateRepo(repoRoot: string, repoKey: string): RepoLocation {
  const repoPath = join(repoRoot, UPSTREAM_DIR, repoKey);
  const indexRoot = isOriginalRepo(repoKey) ? originalIndexRoot(repoRoot) : repoPath;
  return {
    repoKey,
    repoPath,
    indexRoot,
    indexDir: relative(repoRoot, indexRoot).split(sep).join('/'),
    indexPrefix: indexPrefixOf(repoKey),
  };
}

/**
 * 把 pd.ignore/ 下的一路路径拆成仓库键和仓库里的文件路径。
 * 不在 pd.ignore/ 下，或者仓库目录名是空串（pd.ignore、pd.ignore/original 这两个目录自己）时是 null。
 */
export function splitUpstreamPath(repoRel: string): UpstreamPath | null {
  const segments = repoRel.split('/');
  if (segments[0] !== UPSTREAM_DIR) return null;
  const insideOriginal = segments[1] === 'original';
  const dirName = insideOriginal ? (segments[2] ?? '') : (segments[1] ?? '');
  if (dirName.length === 0) return null;
  return {
    repoKey: insideOriginal ? `${ORIGINAL_PREFIX}${dirName}` : dirName,
    filePath: segments.slice(insideOriginal ? 3 : 2).join('/'),
  };
}

export interface UpstreamPath {
  /** upstream.lock.json 里的键。 */
  readonly repoKey: string;
  /** 文件相对仓库根的路径；就是仓库目录自己时是空串。 */
  readonly filePath: string;
}

export interface PinnedEntry {
  readonly commit: string;
}

export type PinnedState =
  | { readonly kind: 'ok'; readonly head: string; readonly dirtyTracked: boolean }
  | { readonly kind: 'error'; readonly message: string }
  | { readonly kind: 'missing' };

const MAX_BUFFER = 64 * 1024 * 1024;
/** 一次读多个文件的输出可能很大，上限单独给。 */
const MAX_BATCH_BUFFER = 256 * 1024 * 1024;
/** 读文件内容用严格模式：字节不是合法的 UTF-8 时解码报错，不悄悄换成替换字符；这样的文件按读不到内容算。 */
const UTF8 = new TextDecoder('utf-8', { fatal: true });

/** git 钩子会把这些变量传给子进程，嵌套仓库的 git 调用必须用干净环境，否则会按外层仓库的索引读对象。 */
export function gitEnv(): NodeJS.ProcessEnv {
  const leaked = new Set([
    'GIT_DIR',
    'GIT_INDEX_FILE',
    'GIT_WORK_TREE',
    'GIT_COMMON_DIR',
    'GIT_OBJECT_DIRECTORY',
    'GIT_ALTERNATE_OBJECT_DIRECTORIES',
    'GIT_NAMESPACE',
  ]);
  return Object.fromEntries(Object.entries(process.env).filter(([name]) => !leaked.has(name)));
}

export function loadLock(repoRoot: string): Map<string, PinnedEntry> {
  const file = join(repoRoot, 'upstream.lock.json');
  let raw: string;
  try {
    raw = readFileSync(file, 'utf8');
  } catch (error) {
    throw new Error(
      `读不了 upstream.lock.json：${error instanceof Error ? error.message : String(error)}`,
    );
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch (error) {
    throw new Error(
      `upstream.lock.json 不是合法的 JSON：${error instanceof Error ? error.message : String(error)}`,
    );
  }
  if (!isObject(parsed)) throw new Error('upstream.lock.json 不是对象');
  const entries = new Map<string, PinnedEntry>();
  for (const [key, value] of Object.entries(parsed)) {
    if (!isObject(value)) continue;
    if ('commit' in value && typeof value.commit === 'string' && value.commit.length > 0)
      entries.set(key, { commit: value.commit });
  }
  return entries;
}

export function repoRootOf(cwd: string): string {
  return execFileSync('git', [...GIT_ARGS_HEAD, '-C', cwd, 'rev-parse', '--show-toplevel'], {
    encoding: 'utf8',
    env: gitEnv(),
  }).trim();
}

/**
 * 工作区现在在哪个提交上：git --no-optional-locks -C <仓库目录> rev-parse HEAD。
 * 目录不是 git 仓库、git 跑不起来时返回 null，不抛错：调用方拿它和钉住的提交比，比不了就按「在钉住的提交上」给做法。
 */
export function headOf(repoPath: string): string | null {
  try {
    return gitText(repoPath, ['rev-parse', 'HEAD']);
  } catch {
    return null;
  }
}

/** 仓库存在但 git 读取失败时返回 error，不能当成「仓库不存在」放行。 */
export function pinnedState(repoPath: string): PinnedState {
  if (!existsSync(join(repoPath, '.git'))) return { kind: 'missing' };
  try {
    const head = gitText(repoPath, ['rev-parse', 'HEAD']);
    const status = gitText(repoPath, ['status', '--porcelain', '--untracked-files=no']);
    return { kind: 'ok', head, dirtyTracked: status.length > 0 };
  } catch (error) {
    return { kind: 'error', message: gitFailure(error) };
  }
}

function gitText(repoPath: string, args: readonly string[]): string {
  return execFileSync('git', [...GIT_ARGS_HEAD, '-C', repoPath, ...args], {
    encoding: 'utf8',
    env: gitEnv(),
    stdio: ['ignore', 'pipe', 'pipe'],
  }).trim();
}

function gitFailure(error: unknown): string {
  if (typeof error === 'object' && error !== null && 'stderr' in error) {
    const stderr = error.stderr;
    if (typeof stderr === 'string' && stderr.trim().length > 0) return stderr.trim();
    if (stderr instanceof Uint8Array) {
      const text = new TextDecoder().decode(stderr).trim();
      if (text.length > 0) return text;
    }
  }
  return error instanceof Error ? error.message : String(error);
}

/** 钉住提交里某个路径的对象类型：blob（文件）、tree（目录）或 null（不存在）。 */
export function gitType(repoPath: string, commit: string, filePath: string): string | null {
  try {
    return execFileSync(
      'git',
      [...GIT_ARGS_HEAD, '-C', repoPath, 'cat-file', '-t', `${commit}:${filePath}`],
      {
        encoding: 'utf8',
        env: gitEnv(),
        stdio: ['ignore', 'pipe', 'ignore'],
      },
    ).trim();
  } catch {
    return null;
  }
}

/** 钉住提交里全部文件（含子目录）的路径；读不到时返回 null。 */
export function gitTree(repoPath: string, commit: string): string[] | null {
  try {
    const output = execFileSync(
      'git',
      [...GIT_ARGS_HEAD, '-C', repoPath, 'ls-tree', '-r', '--name-only', commit],
      {
        encoding: 'utf8',
        env: gitEnv(),
        stdio: ['ignore', 'pipe', 'ignore'],
        maxBuffer: MAX_BUFFER,
      },
    );
    return output.split('\n').filter((line) => line.length > 0);
  } catch {
    return null;
  }
}

export function gitShow(repoPath: string, commit: string, filePath: string): string | null {
  try {
    return execFileSync(
      'git',
      [...GIT_ARGS_HEAD, '-C', repoPath, 'show', `${commit}:${filePath}`],
      {
        encoding: 'utf8',
        env: gitEnv(),
        stdio: ['ignore', 'pipe', 'ignore'],
        maxBuffer: MAX_BUFFER,
      },
    );
  } catch {
    return null;
  }
}

function rawHash(content: string): string {
  return createHash('sha256').update(content, 'utf8').digest('hex');
}

/** 钉住提交里一个文件内容的哈希：换行统一成 LF 后算 sha256。 */
export function contentHash(content: string): string {
  return rawHash(content.replaceAll('\r\n', '\n'));
}

/** CodeGraph 也可能按原样记录 CRLF（如 SproutedPixelDungeon）。只认可钉住的原文或把它的换行统一成 LF 后的哈希。 */
export function matchesContentHash(content: string, recorded: string): boolean {
  return (
    rawHash(content) === recorded || (content.includes('\r\n') && contentHash(content) === recorded)
  );
}

/**
 * 一次 git 进程读出钉住提交里多个文件的内容。提交里没有的文件、内容不是合法 UTF-8 的文件，值是 null：
 * 后一种不按替换字符解析成一个看着正常的内容，调用方按读不到内容处理。
 * paths 原样写进 `<提交>:<路径>`，所以不能是 git 转义过的路径（带引号的那种）。
 */
export function gitBlobs(
  repoPath: string,
  commit: string,
  paths: readonly string[],
): Map<string, string | null> {
  const result = new Map<string, string | null>();
  if (paths.length === 0) return result;
  const output = execFileSync('git', [...GIT_ARGS_HEAD, '-C', repoPath, 'cat-file', '--batch'], {
    env: gitEnv(),
    input: `${paths.map((path) => `${commit}:${path}`).join('\n')}\n`,
    stdio: ['pipe', 'pipe', 'pipe'],
    maxBuffer: MAX_BATCH_BUFFER,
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
    try {
      result.set(path, UTF8.decode(output.subarray(offset, offset + size)));
    } catch {
      result.set(path, null);
    }
    offset += size + 1;
  }
  return result;
}

/** 钉住提交里一个路径上的对象。 */
export interface GitObject {
  /** blob（文件）、tree（目录）、commit（子模块）；提交里没有这个路径时是 null。 */
  readonly type: string | null;
  /** 文件内容；不是文件、或者读不出来时是 null。 */
  readonly content: string | null;
}

/** 分两次 git 进程查一个路径：先查类型，是文件再读内容。 */
export function gitObject(repoPath: string, commit: string, filePath: string): GitObject {
  const type = gitType(repoPath, commit, filePath);
  return { type, content: type === 'blob' ? gitShow(repoPath, commit, filePath) : null };
}

/**
 * 一次 git 进程查出钉住提交里多个路径的类型和文件内容，每一项都和 gitObject 逐个查的结果相同。
 * 内容的解码方式也和 gitShow 相同：坏字节换成替换字符，开头的 BOM 保留。gitBlobs 对这两样的处理不同，所以不能代替它。
 * 结果里可能缺一些路径，缺的由调用方用 gitObject 逐个查：路径里有换行、回车或空字符的没法按行传给 git；
 * git 跑不起来或者输出看不懂时，一项都不给。
 */
export function gitObjects(
  repoPath: string,
  commit: string,
  paths: readonly string[],
): Map<string, GitObject> {
  const asked = [...new Set(paths)].filter((path) => !/[\n\r\0]/.test(path));
  if (asked.length === 0) return new Map();
  try {
    const output = execFileSync('git', [...GIT_ARGS_HEAD, '-C', repoPath, 'cat-file', '--batch'], {
      env: gitEnv(),
      input: `${asked.map((path) => `${commit}:${path}`).join('\n')}\n`,
      stdio: ['pipe', 'pipe', 'ignore'],
      maxBuffer: MAX_BATCH_BUFFER,
    });
    return parseObjects(output, asked);
  } catch {
    return new Map();
  }
}

function parseObjects(output: Buffer, paths: readonly string[]): Map<string, GitObject> {
  const result = new Map<string, GitObject>();
  let offset = 0;
  for (const path of paths) {
    const lineEnd = output.indexOf(10, offset);
    if (lineEnd === -1) throw new Error('git cat-file --batch 的输出不完整');
    const header = output.toString('utf8', offset, lineEnd);
    offset = lineEnd + 1;
    if (header.endsWith(' missing')) {
      result.set(path, { type: null, content: null });
      continue;
    }
    const match = /^[0-9a-f]+ ([a-z]+) (\d+)$/.exec(header);
    if (match === null) throw new Error(`git cat-file --batch 的输出看不懂：${header}`);
    const type = match[1] ?? '';
    const size = Number(match[2]);
    // 超过 MAX_BUFFER 的文件 gitShow 读不出来，这里也按读不出来算。
    const readable = type === 'blob' && size <= MAX_BUFFER;
    result.set(path, {
      type,
      content: readable ? output.toString('utf8', offset, offset + size) : null,
    });
    offset += size + 1;
  }
  return result;
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
