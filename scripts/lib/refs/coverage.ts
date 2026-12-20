// 调研覆盖按成员统计：每个上游仓库有多少 Java 文件被 docs/research/ 下的文档引用过，这些文件里有多少成员被指到。
// 成员指类声明、字段、常量、枚举常量、方法；一条链接指到了哪些成员由 select.ts 按「调研」规则算，
// 见 docs/conventions/references.md 的「调研文档怎样才算指到一个成员」。
// 成员数据来自 repo-members.ts（各仓库自己的索引现算），不走 porting.ignore/ledger.json。
import { dirname, join } from 'node:path';
import {
  gitTree,
  locateRepo,
  ORIGINAL_DIR,
  ORIGINAL_PREFIX,
  splitUpstreamPath,
  UPSTREAM_DIR,
  type PinnedEntry,
} from './lock.ts';
import type { AttributeKind, LedgerItem, TypeKind } from './members.ts';
import { readDir, type IndexData } from './query.ts';
import {
  unavailableMembers,
  type FileMembers,
  type MemberLookup,
  openMemberSource,
} from './repo-members.ts';
import { selectFragment } from './select.ts';

/** 一个上游仓库的 Java 清单，路径相对仓库根；来自钉住的提交，读不到时退回工作区。 */
export interface JavaTree {
  readonly repoKey: string;
  readonly files: readonly string[];
}

export type UncoveredPackage = { readonly rel: string; readonly files: number };

/** 一个没被指到的成员。 */
export interface MissingMember {
  readonly id: string;
  readonly kind: TypeKind | AttributeKind | 'method';
  readonly name: string;
  readonly startLine: number;
  readonly endLine: number;
  /** 方法条目上表示这是不是构造器；别的条目上是 false。 */
  readonly constructor: boolean;
}

/** 被引用过、但还有成员没被指到的文件。 */
export interface PartialFile {
  /** 相对仓库根。 */
  readonly file: string;
  /** 没被指到的成员，按起始行排。 */
  readonly missing: readonly MissingMember[];
}

export interface MemberCoverage {
  /** 成员总数；算不出来时是 null，原因见 unavailable。 */
  readonly total: number | null;
  /** 被指到的成员个数。 */
  readonly pointed: number;
  /** 成员数算不出来的原因；算得出来时是 null。 */
  readonly unavailable: string | null;
  /** 被引用过、但还有成员没被指到的文件，按路径排。 */
  readonly partial: readonly PartialFile[];
}

export interface CoverageRepo {
  readonly repoKey: string;
  readonly total: number;
  readonly covered: number;
  /** 没被调研文档引用的 Java 文件按目录汇总，文件多的在前，一样多按目录路径排。目录相对各自仓库的根。 */
  readonly uncoveredPackages: readonly UncoveredPackage[];
  /** 没被调研文档引用过的文件，相对各自仓库的根。 */
  readonly uncovered: readonly string[];
  readonly members: MemberCoverage;
}

export interface Coverage {
  readonly repos: readonly CoverageRepo[];
  /** 一个 Java 文件都没有的仓库。 */
  readonly missing: readonly string[];
}

/** 只有调研文档里的引用才算「被文档覆盖」；源码注释、草稿、规范里的示例都不算。 */
const RESEARCH_PREFIX = 'docs/research/';
// 上游仓库里生成物和工具自己的目录，里面的 Java 不是要对照的源码。
const JAVA_SKIP_DIRS = new Set([
  '.git',
  '.codegraph',
  'node_modules',
  'dist',
  'coverage',
  'build',
  '.gradle',
]);

/**
 * pd.ignore 下每个上游仓库的 Java 清单。优先读 upstream.lock.json 钉住的提交的树，读不到时退回工作区。
 * original/ 那层只是放原版两个仓库的容器，不算仓库，所以它的键带 original/ 前缀；键与 upstream.lock.json 的条目同名。
 * 测试源码与生成文件（BuildConfig.java）不是要对照的源码，不计入分母。
 */
export function listJavaTrees(
  repoRoot: string,
  lock: ReadonlyMap<string, PinnedEntry>,
): JavaTree[] {
  return repoKeys(join(repoRoot, UPSTREAM_DIR)).map((key) => ({
    repoKey: key,
    files: javaFilesOf(locateRepo(repoRoot, key).repoPath, key, lock),
  }));
}

function repoKeys(ignoreRoot: string): string[] {
  const keys: string[] = [];
  for (const entry of readDir(ignoreRoot)) {
    if (!entry.isDirectory() || entry.name.startsWith('.')) continue;
    if (entry.name === ORIGINAL_DIR) {
      for (const inner of readDir(join(ignoreRoot, ORIGINAL_DIR)))
        if (inner.isDirectory() && !inner.name.startsWith('.'))
          keys.push(`${ORIGINAL_PREFIX}${inner.name}`);
    } else {
      keys.push(entry.name);
    }
  }
  return keys.sort();
}

function javaFilesOf(
  repoPath: string,
  repoKey: string,
  lock: ReadonlyMap<string, PinnedEntry>,
): string[] {
  const commit = lock.get(repoKey)?.commit;
  const pinned = commit === undefined ? null : gitTree(repoPath, commit);
  const files = pinned ?? walkJavaFiles(repoPath);
  return files.filter(isCountedJava).sort();
}

function walkJavaFiles(dir: string, prefix = ''): string[] {
  const files: string[] = [];
  for (const entry of readDir(dir)) {
    if (entry.isDirectory()) {
      if (!JAVA_SKIP_DIRS.has(entry.name))
        files.push(...walkJavaFiles(join(dir, entry.name), `${prefix}${entry.name}/`));
    } else if (entry.name.endsWith('.java')) {
      files.push(prefix + entry.name);
    }
  }
  return files;
}

function isCountedJava(file: string): boolean {
  if (!file.endsWith('.java')) return false;
  const segments = file.split('/');
  if (segments.includes('test') || segments.includes('androidTest')) return false;
  return segments[segments.length - 1] !== 'BuildConfig.java';
}

/**
 * 各仓库的调研链接：键是仓库键（trees 里每个仓库都有），值是「Java 文件 → 指向它的每条链接里 # 后面的原文」。
 * 只算 docs/research/ 下文档里指向这些仓库 Java 文件的引用；没有片段的链接原文是空串。
 */
export function researchLinks(
  index: IndexData,
  trees: readonly JavaTree[],
): Map<string, Map<string, string[]>> {
  const links = new Map<string, Map<string, string[]>>(
    trees.map((tree) => [tree.repoKey, new Map()]),
  );
  for (const ref of index.refs) {
    if (!ref.sourceRel.startsWith(RESEARCH_PREFIX)) continue;
    const split = ref.repoRel === undefined ? null : splitUpstreamPath(ref.repoRel);
    if (split === null || !split.filePath.endsWith('.java')) continue;
    const byFile = links.get(split.repoKey);
    if (byFile === undefined) continue;
    const fragments = byFile.get(split.filePath) ?? [];
    fragments.push(ref.anchor ?? '');
    byFile.set(split.filePath, fragments);
  }
  return links;
}

/**
 * 一个仓库里成员被指到的情况。fragments 是指向各 Java 文件的链接片段（researchLinks 结果里一个仓库的那份）。
 * 每条链接按「调研」规则选成员，遇到问题不报错，选中了什么就算什么；同一个成员被几条链接指到只算一次。
 * 没有链接指向的文件不问成员表，它的成员都没被指到，但不列进 partial：那个文件已经算在没被引用的文件里。
 */
export function memberCoverageOf(
  lookup: MemberLookup,
  fragments: ReadonlyMap<string, readonly string[]>,
): MemberCoverage {
  const pointed = new Set<string>();
  const partial: PartialFile[] = [];
  for (const [file, items] of fragments) {
    const members = lookup.membersOf(file);
    if (members === null) continue;
    for (const id of pointedIdsOf(members, items)) pointed.add(id);
    const missing = members.items.filter((item) => !pointed.has(item.id)).map(missingOf);
    if (missing.length > 0) partial.push({ file, missing });
  }
  // fragments 来自调研链接，同一个文件的多条链接已经合在一项里；partial 按路径排。
  partial.sort((left, right) => (left.file < right.file ? -1 : 1));
  return {
    total: lookup.unavailable === null ? lookup.total : null,
    pointed: pointed.size,
    unavailable: lookup.unavailable,
    partial,
  };
}

/**
 * 指向一个文件的链接按「调研」规则指到了这个文件的哪些成员：返回被指到的成员 id。
 * 遇到问题不报错，选中了什么就算什么；没有片段的链接（原文是空串）什么都不选。
 * memberCoverageOf 用它累计一个仓库里被指到的成员；porting status 的互查也用它，两处是同一份判断。
 */
export function pointedIdsOf(
  members: FileMembers,
  fragments: readonly string[],
): ReadonlySet<string> {
  const pointed = new Set<string>();
  const table = { members: members.items, anonymousMethods: members.anonymousMethodSpans };
  for (const fragment of fragments)
    for (const member of selectFragment(table, fragment, 'research').selected)
      pointed.add(member.id);
  return pointed;
}

function missingOf(item: LedgerItem): MissingMember {
  return {
    id: item.id,
    kind: item.kind,
    name: item.name,
    startLine: item.startLine,
    endLine: item.endLine,
    constructor: item.kind === 'method' && item.constructor,
  };
}

function packageCounts(files: readonly string[]): UncoveredPackage[] {
  const counts = new Map<string, number>();
  for (const file of files) {
    const rel = dirname(file);
    counts.set(rel, (counts.get(rel) ?? 0) + 1);
  }
  return [...counts]
    .map(([rel, count]): UncoveredPackage => ({ rel, files: count }))
    .sort((left, right) => right.files - left.files || (left.rel < right.rel ? -1 : 1));
}

/**
 * 各仓库的 Java 文件和成员被调研文档引用的情况。文件一级只要 docs/research/ 下有链接指向它就算引用过，只写行号段也算；
 * 成员一级见 memberCoverageOf。成员数算不出来的仓库不报错，原因记在 members.unavailable 里。
 */
export async function aggregateCoverage(
  repoRoot: string,
  index: IndexData,
  trees: readonly JavaTree[],
  lock: ReadonlyMap<string, PinnedEntry>,
): Promise<Coverage> {
  const links = researchLinks(index, trees);
  // 一个 Java 文件都没有的仓库没有可以算覆盖率的分母，只会在 missing 里出现。
  const missing = trees
    .filter((tree) => tree.files.length === 0)
    .map((tree) => tree.repoKey)
    .sort();
  const source = await openMemberSource();
  try {
    const repos: CoverageRepo[] = [];
    for (const tree of trees) {
      if (tree.files.length === 0) continue;
      const byFile = links.get(tree.repoKey) ?? new Map<string, string[]>();
      const commit = lock.get(tree.repoKey)?.commit;
      const members =
        commit === undefined
          ? unavailableMembers(
              tree.repoKey,
              tree.files,
              `upstream.lock.json 里没有 ${tree.repoKey} 的提交，成员数算不出来`,
            )
          : await source.repo(
              locateRepo(repoRoot, tree.repoKey),
              commit,
              tree.files,
              // 没有链接指向它的文件只数成员个数，不读内容；有链接的文件才在这里一次读出内容。
              tree.files.filter((file) => byFile.has(file)),
            );
      const uncovered = tree.files.filter((file) => !byFile.has(file));
      repos.push({
        repoKey: tree.repoKey,
        total: tree.files.length,
        covered: tree.files.length - uncovered.length,
        uncoveredPackages: packageCounts(uncovered),
        uncovered,
        members: memberCoverageOf(members, byFile),
      });
    }
    repos.sort((left, right) => (left.repoKey < right.repoKey ? -1 : 1));
    return { repos, missing };
  } finally {
    source.close();
  }
}
