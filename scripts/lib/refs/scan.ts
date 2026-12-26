// 检查范围：docs/ 下全部 md、仓库根级 md、src/ 下全部 ts 与 tsx。
// 有符号链接时按真实路径判断：只收仓库根以内的真实文件，同一个真实文件只收一次，是不是文档或源码看真实文件的后缀。
import { readdirSync, realpathSync, statSync, type Dirent } from 'node:fs';
import { isAbsolute, join, relative, sep } from 'node:path';

const SKIP_DIRS = new Set(['node_modules', 'dist', 'coverage', '.git', '.codegraph', 'pd.ignore']);

/** 一次扫描里共用的东西：仓库根、走过的目录、收过的文件。 */
interface Scan {
  readonly repoRoot: string;
  /** 仓库根的真实路径；取不到时什么都收不到。 */
  readonly realRoot: string | undefined;
  /** 走过的目录的真实路径。 */
  readonly visited: Set<string>;
  /** 收过的文件的真实路径。 */
  readonly seen: Set<string>;
  readonly files: string[];
}

/** 仓库里的一个目录项，已经按真实路径检查过：在仓库根以内，不在该跳过的目录里。 */
interface Entry {
  /** 目录项的名字；是符号链接时就是链接的名字。 */
  readonly name: string;
  /** 真实路径。 */
  readonly real: string;
  /** 收进结果时用的路径：仓库根加上真实路径在仓库根以内的部分。 */
  readonly path: string;
}

export function listMarkdown(repoRoot: string): string[] {
  const scan = newScan(repoRoot);
  // 根级只看直接子项，不往下走；docs/ 递归着收。
  for (const dirent of readdirSync(repoRoot, { withFileTypes: true })) {
    const entry = entryOf(scan, repoRoot, dirent.name);
    if (entry === undefined) continue;
    const kind = kindOf(entry.real);
    if (kind === 'directory') {
      if (entry.name === 'docs') walk(scan, entry, isMarkdown);
    } else if (kind === 'file') addFile(scan, entry, isMarkdown);
  }
  return scan.files;
}

/** 只读指定子目录里的文档。目录本身或里面的软链若指向别处，不把别处的文档算进来。 */
export function listMarkdownUnder(repoRoot: string, rel: string): string[] {
  const scan = newScan(repoRoot);
  const dir = entryOf(scan, repoRoot, rel);
  if (dir === undefined || dir.path !== join(repoRoot, rel)) return [];
  walk({ ...scan, repoRoot: dir.path, realRoot: dir.real }, dir, isMarkdown);
  return scan.files;
}

export function listSource(repoRoot: string): string[] {
  const scan = newScan(repoRoot);
  const src = entryOf(scan, repoRoot, 'src');
  if (src !== undefined) walk(scan, src, isSource);
  return scan.files;
}

function isMarkdown(real: string): boolean {
  return real.endsWith('.md');
}

function isSource(real: string): boolean {
  return real.endsWith('.ts') || real.endsWith('.tsx');
}

function newScan(repoRoot: string): Scan {
  const realRoot = realOf(repoRoot);
  return {
    repoRoot,
    realRoot,
    // 仓库根自己算走过：docs/ 下指回仓库根的链接不往下走。
    visited: new Set(realRoot === undefined ? [] : [realRoot]),
    seen: new Set(),
    files: [],
  };
}

function walk(scan: Scan, dir: Entry, match: (real: string) => boolean): void {
  // 目录符号链接成环时不要无限地走下去。
  if (scan.visited.has(dir.real)) return;
  scan.visited.add(dir.real);
  let listing: Dirent[];
  try {
    listing = readdirSync(dir.real, { withFileTypes: true });
  } catch {
    return;
  }
  for (const dirent of listing) {
    const entry = entryOf(scan, dir.real, dirent.name);
    if (entry === undefined) continue;
    const kind = kindOf(entry.real);
    if (kind === 'directory') walk(scan, entry, match);
    else if (kind === 'file') addFile(scan, entry, match);
  }
}

/**
 * 目录项按真实路径检查，能进扫描时返回它。链接目标不存在的跳过。
 * 真实路径在仓库根之外的不进：docs/ 下一个指向 /tmp 的目录链接不该把整个 /tmp 扫一遍。
 * 名字是 node_modules 这类目录的不进，真实路径里有这些段的也不进：指向 node_modules 的链接同样不进。
 */
function entryOf(scan: Scan, dir: string, name: string): Entry | undefined {
  const realRoot = scan.realRoot;
  const real = realOf(join(dir, name));
  if (realRoot === undefined || real === undefined || !inside(realRoot, real)) return undefined;
  if (SKIP_DIRS.has(name) || hasSkippedSegment(realRoot, real)) return undefined;
  return { name, real, path: join(scan.repoRoot, relative(realRoot, real)) };
}

/** real 在 realRoot 以内，含 realRoot 自己。 */
function inside(realRoot: string, real: string): boolean {
  const rel = relative(realRoot, real);
  return rel === '' || (!isAbsolute(rel) && rel !== '..' && !rel.startsWith(`..${sep}`));
}

/** 仓库根以下的部分里有没有该跳过的目录名。只看仓库根以下：仓库自己可能放在名叫 dist 的目录下面。 */
function hasSkippedSegment(realRoot: string, real: string): boolean {
  return relative(realRoot, real)
    .split(sep)
    .some((segment) => SKIP_DIRS.has(segment));
}

/**
 * 收文件。是不是文档、是不是源码看真实文件的后缀：X.md 指向 notes.txt 的链接不是文档。
 * 同一个真实文件从几条路径过来（本体和指向它的链接）只收一次。
 */
function addFile(scan: Scan, entry: Entry, match: (real: string) => boolean): void {
  if (!match(entry.real) || scan.seen.has(entry.real)) return;
  scan.seen.add(entry.real);
  scan.files.push(entry.path);
}

function kindOf(real: string): 'directory' | 'file' | 'other' {
  try {
    const stats = statSync(real);
    if (stats.isDirectory()) return 'directory';
    return stats.isFile() ? 'file' : 'other';
  } catch {
    return 'other';
  }
}

function realOf(path: string): string | undefined {
  try {
    return realpathSync(path);
  } catch {
    return undefined;
  }
}
