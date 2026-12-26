// 调研覆盖按成员统计：每个上游仓库有多少 Java 文件被对应变体的调研文档引用过，这些文件里有多少成员被指到。
// 成员指类声明、字段、常量、枚举常量、方法；一条链接指到了哪些成员由 select.ts 按「调研」规则算，
// 见 docs/conventions/references.md 的「调研文档怎样才算指到一个成员」。
// 成员数据来自 repo-members.ts（各仓库自己的索引现算），不走 porting.ignore/ledger.json。
import { realpathSync, statSync, type Dirent } from 'node:fs';
import { dirname, join } from 'node:path';
import { excludedIdsIn } from '../porting/exclude.ts';
import type { ExcludeEntry } from '../porting/types.ts';
import { matchesScope, variantOf, type VariantId } from '../variants.ts';
import {
  gitTree,
  locateRepo,
  ORIGINAL_DIR,
  ORIGINAL_PREFIX,
  splitUpstreamPath,
  UPSTREAM_DIR,
  type PinnedEntry,
  type RepoLocation,
} from './lock.ts';
import type { AttributeKind, LedgerItem, TypeKind } from './members.ts';
import { isTypeItem } from './kinds.ts';
import { buildIndex, readDir, type IndexData } from './query.ts';
import { listMarkdownUnder } from './scan.ts';
import {
  REMEDIES,
  unavailableMembers,
  type FileMembers,
  type MemberLookup,
  type MemberSource,
  openMemberSource,
} from './repo-members.ts';
import { selectFragment } from './select.ts';

/**
 * 一个上游仓库的 Java 清单，路径相对仓库根。清单来自 upstream.lock.json 钉住的提交的文件树，读不到时按工作区列。
 * original/ 那层只是放原版两个仓库的容器，不算仓库，所以原版两个仓库的键带 original/ 前缀；键与 upstream.lock.json 的条目同名。
 */
export interface JavaTree {
  readonly repoKey: string;
  readonly files: readonly string[];
  /**
   * 文件清单是不是读自钉住提交的文件树。false 表示读不到文件树、清单按工作区列；
   * 手工构造的清单（例如 porting status 的互查）可以不带这个字段，不带时按读得到文件树算。
   */
  readonly fromPinnedTree?: boolean;
}

export type UncoveredPackage = { readonly rel: string; readonly files: number };

/** 一个没被指到的成员。 */
export interface MissingMember {
  readonly id: string;
  readonly kind: TypeKind | AttributeKind | 'method';
  readonly name: string;
  readonly startLine: number;
  /** 整个成员的行段：类型是整个类，从注解行（没有注解就是声明行）到类的右花括号；别的是成员自己的起止行。 */
  readonly endLine: number;
  /**
   * 类型是类声明的结束行，也就是左花括号那一行：类声明的行段是起始行到这一行。
   * 别的成员，以及读不到文件内容、找不到左花括号的类型，是 null。
   */
  readonly declEndLine: number | null;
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

/** 成员数算得出来的仓库的成员统计：没有原因，也没有做法，JSON 里这两个键照旧给 null。 */
export interface MembersCounted {
  /** 成员总数。 */
  readonly total: number;
  /** 被指到的成员个数。 */
  readonly pointed: number;
  /** 没被指到、但写进了 exclude.json 的成员个数。 */
  readonly excluded: number;
  readonly unavailable: null;
  readonly remedy: null;
  /** 被引用过、但还有成员没被指到的文件，按路径排。 */
  readonly partial: readonly PartialFile[];
}

/**
 * 成员数算不出来的仓库的成员统计：原因和该怎么做绑在同一个对象上，有原因就一定有做法，
 * 文字输出不用再给「有原因却没有做法」留缺省分支。
 */
export interface MembersUncounted {
  /** 成员总数算不出来时是 null。 */
  readonly total: null;
  /** 被指到的成员个数；索引里有的文件照常算进来。 */
  readonly pointed: number;
  /** 没被指到、但写进了 exclude.json 的成员个数；和 pointed 一样只算索引里有的文件。 */
  readonly excluded: number;
  /** 成员数算不出来的原因。 */
  readonly unavailable: string;
  /** 这时该怎么做的一句话。 */
  readonly remedy: string;
  /** 被引用过、但还有成员没被指到的文件，按路径排。 */
  readonly partial: readonly PartialFile[];
}

/** 一个仓库的成员统计。看 total（或者 unavailable）是不是 null 就能分出是算得出来还是算不出来。 */
export type MemberCoverage = MembersCounted | MembersUncounted;

export interface CoverageRepo {
  readonly repoKey: string;
  readonly total: number;
  readonly covered: number;
  /** 没被调研文档引用的 Java 文件按目录汇总，文件多的在前，一样多按目录路径排。目录相对各自仓库的根。 */
  readonly uncoveredPackages: readonly UncoveredPackage[];
  /** 没被调研文档引用过、也没有整份写进 exclude.json 的文件，相对各自仓库的根，按路径排。 */
  readonly uncovered: readonly string[];
  /** 没被调研文档引用过、但整份写进 exclude.json 的文件，按路径排。 */
  readonly excludedFiles: readonly string[];
  readonly members: MemberCoverage;
}

/** 不进 repos 的一个仓库，和它为什么不进。 */
export interface MissingRepo {
  readonly repoKey: string;
  /**
   * directory：pd.ignore/ 下没有这个仓库的目录，只在 upstream.lock.json 里有它；
   * noJava：目录在，但没有可算的 Java 文件。
   */
  readonly reason: 'directory' | 'noJava';
}

export interface Coverage {
  readonly repos: readonly CoverageRepo[];
  /** 不进 repos 的仓库：目录不存在的排在前面，然后是没有可算的 Java 文件的；两组各自按仓库键排。 */
  readonly missing: readonly MissingRepo[];
}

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
 * pd.ignore 下每个上游仓库的 Java 清单，按仓库键排。清单优先读 upstream.lock.json 钉住的提交的文件树，读不到时退回工作区。
 * original/ 那层只是放原版两个仓库的容器，不算仓库，所以它的键带 original/ 前缀；键与 upstream.lock.json 的条目同名。
 * 测试源码与生成文件（BuildConfig.java）不是要对照的源码，不计入分母。
 */
export function listJavaTrees(
  repoRoot: string,
  lock: ReadonlyMap<string, PinnedEntry>,
  selected?: ReadonlySet<string>,
  scope?: string,
): JavaTree[] {
  return repoKeys(join(repoRoot, UPSTREAM_DIR))
    .filter((key) => selected === undefined || selected.has(key))
    .map((key) => javaTreeOf(locateRepo(repoRoot, key), lock, scope));
}

/**
 * 点开头的目录（.git、.codegraph 这些）不是仓库，original/ 只是个容器，它下面的仓库键带 original/ 前缀。
 * 指向目录的软链也算目录：pd.ignore/ 下的仓库可以是从别处链过来的。
 */
function repoKeys(ignoreRoot: string): string[] {
  const keys: string[] = [];
  for (const entry of readDir(ignoreRoot)) {
    if (!isDirectoryEntry(ignoreRoot, entry) || entry.name.startsWith('.')) continue;
    if (entry.name === ORIGINAL_DIR) {
      const original = join(ignoreRoot, ORIGINAL_DIR);
      for (const inner of readDir(original))
        if (isDirectoryEntry(original, inner) && !inner.name.startsWith('.'))
          keys.push(`${ORIGINAL_PREFIX}${inner.name}`);
    } else {
      keys.push(entry.name);
    }
  }
  return keys.sort();
}

function javaTreeOf(
  location: RepoLocation,
  lock: ReadonlyMap<string, PinnedEntry>,
  scope?: string,
): JavaTree {
  const commit = lock.get(location.repoKey)?.commit;
  const pinned = commit === undefined ? null : gitTree(location.repoPath, commit);
  const files = pinned ?? walkJavaFiles(location.repoPath);
  return {
    repoKey: location.repoKey,
    files: files
      .filter((file) => isCountedJava(file) && matchesScope(location.repoKey, file, scope))
      .sort(),
    fromPinnedTree: pinned !== null,
  };
}

/**
 * 从仓库目录起列出 Java 文件，路径相对仓库根。软链可能指回祖先目录，或者两个软链指向同一个目录：
 * 按真实路径记下已经走进过的目录，再碰到就不再进，软链成环时也能结束，同一个文件也不会列两遍。
 */
function walkJavaFiles(dir: string, prefix = '', entered: Set<string> = new Set()): string[] {
  const real = realpathSync(dir);
  if (entered.has(real)) return [];
  entered.add(real);
  const files: string[] = [];
  for (const entry of readDir(dir)) {
    if (isDirectoryEntry(dir, entry)) {
      if (!JAVA_SKIP_DIRS.has(entry.name))
        files.push(...walkJavaFiles(join(dir, entry.name), `${prefix}${entry.name}/`, entered));
    } else if (entry.name.endsWith('.java')) {
      files.push(prefix + entry.name);
    }
  }
  return files;
}

/** 目录里的这一项是不是目录：软链跟过去看，链不到（悬空的软链）就不算。 */
function isDirectoryEntry(dir: string, entry: Dirent): boolean {
  if (entry.isDirectory()) return true;
  if (!entry.isSymbolicLink()) return false;
  try {
    return statSync(join(dir, entry.name)).isDirectory();
  } catch {
    return false;
  }
}

/** 路径的某一段正好是 test 或 androidTest 的才是测试源码；latest、contest 这样的目录名里带这四个字母不算。 */
function isCountedJava(file: string): boolean {
  if (!file.endsWith('.java')) return false;
  const segments = file.split('/');
  if (segments.includes('test') || segments.includes('androidTest')) return false;
  return segments[segments.length - 1] !== 'BuildConfig.java';
}

/** 原版两个仓库只读一次文档；没有入选文件的变体不读。 */
export function researchVariants(trees: readonly JavaTree[]): VariantId[] {
  const variants = new Set<VariantId>();
  for (const tree of trees) {
    const variant = variantOf(tree.repoKey);
    if (variant !== undefined && tree.files.length > 0) variants.add(variant);
  }
  return [...variants];
}

export function researchIndex(repoRoot: string, trees: readonly JavaTree[]): IndexData {
  const docs = researchVariants(trees).flatMap((id) =>
    listMarkdownUnder(repoRoot, `docs/research/${id}`),
  );
  return buildIndex(repoRoot, docs, []);
}

/** 只收 docs/research/<变体>/ 指向该变体入选文件的链接，按仓库、文件收集 # 后的片段。 */
export function researchLinks(
  index: IndexData,
  trees: readonly JavaTree[],
): Map<string, Map<string, string[]>> {
  const links = new Map<string, Map<string, string[]>>(
    trees.map((tree) => [tree.repoKey, new Map()]),
  );
  const files = new Map(trees.map((tree) => [tree.repoKey, new Set(tree.files)]));
  for (const ref of index.refs) {
    const split = ref.repoRel === undefined ? null : splitUpstreamPath(ref.repoRel);
    if (split === null || files.get(split.repoKey)?.has(split.filePath) !== true) continue;
    const variant = variantOf(split.repoKey);
    if (variant === undefined || !ref.sourceRel.startsWith(`docs/research/${variant}/`)) continue;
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
 * repoKey 是这个仓库的键，用在成员数算不出来的原因里（见 unavailableText）。
 * exclusions 是这个仓库里各文件的排除项：命中而又没被指到的成员单独计数，不算「没指到」。
 */
export function memberCoverageOf(
  lookup: MemberLookup,
  fragments: ReadonlyMap<string, readonly string[]>,
  repoKey: string,
  exclusions: ReadonlyMap<string, readonly ExcludeEntry[]> = new Map(),
): MemberCoverage {
  const pointed = new Set<string>();
  const partial: PartialFile[] = [];
  let excluded = 0;
  for (const file of new Set([...fragments.keys(), ...exclusions.keys()])) {
    const members = lookup.membersOf(file);
    if (members === null) continue;
    const items = fragments.get(file);
    for (const id of pointedIdsOf(members, items ?? [])) pointed.add(id);
    const skipped = excludedIdsIn(members.items, exclusions.get(file) ?? []);
    excluded += [...skipped].filter((id) => !pointed.has(id)).length;
    // 只有排除项、没有链接的文件不进 partial：它要么整份排除，要么算在没被引用的文件里。
    if (items === undefined) continue;
    const missing = members.items
      .filter((item) => !pointed.has(item.id) && !skipped.has(item.id))
      .map(missingOf);
    if (missing.length > 0) partial.push({ file, missing });
  }
  // fragments 来自调研链接，同一个文件的多条链接已经合在一项里；partial 按路径排。
  partial.sort((left, right) => (left.file < right.file ? -1 : 1));
  const counted: Pick<MembersCounted, 'pointed' | 'excluded' | 'partial'> = {
    pointed: pointed.size,
    excluded,
    partial,
  };
  // 成员数算不算得出来以原因为准。成员数据的约定（见 MemberLookup）：算得出来时 total 是个数、unavailable 和 reason 是 null；
  // 算不出来时 total 是 null、unavailable、reason、remedy 都有值（做法由成员数据按原因给，见 REMEDIES、remedyOf），
  // 所以算不出来就一定有做法，不留缺省分支。手写的成员数据不守这个约定时在这里报错，不悄悄给它配一个做法，也不编一个总数。
  if (lookup.reason === null) {
    if (lookup.total === null)
      throw new Error(`${repoKey} 的成员数据不一致：成员总数算不出来，却没有说明原因`);
    return { ...counted, total: lookup.total, unavailable: null, remedy: null };
  }
  // unavailableText 在所有文件都问过成员表之后才调用，查询时出的错到这时都已经记下。
  const unavailable = unavailableText(repoKey, lookup);
  if (unavailable === null)
    throw new Error(`${repoKey} 的成员数据不一致：原因属于 ${lookup.reason}，却没有写出原因`);
  if (lookup.remedy === null)
    throw new Error(`${repoKey} 的成员数据不一致：原因属于 ${lookup.reason}，却没有做法`);
  return { ...counted, total: null, unavailable, remedy: lookup.remedy };
}

/**
 * 成员数算不出来的原因，写进汇总行和 JSON。索引出错、索引比文件旧这两种原因由成员数据给出，只写了索引路径、文件和错误信息
 * （porting status 的互查原样印它，仓库键由互查自己写在前面），这里在前面补上仓库键，原版两个仓库共用一个索引时也分得清。
 * 其余几种原因（清单里没有提交、读不到文件树、读不到内容）成员数据已经写了仓库或提交，照抄。
 * 这里在所有文件都问过成员表之后才调用，查询时出的错到这时都已经记下。
 */
function unavailableText(repoKey: string, lookup: MemberLookup): string | null {
  const text = lookup.unavailable;
  if (text === null) return null;
  return lookup.reason === 'index' || lookup.reason === 'staleIndex' ? `${repoKey}：${text}` : text;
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
    declEndLine: isTypeItem(item) ? item.declEndLine : null,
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
 * 各仓库的 Java 文件和成员被对应变体调研文档引用的情况。只写行号段也算文件被引用过；
 * 成员一级见 memberCoverageOf。exclusions 是入选变体的排除项。成员数算不出来的仓库不报错，原因记在 members.unavailable 里，该怎么做记在 members.remedy 里。
 */
export async function aggregateCoverage(
  repoRoot: string,
  index: IndexData,
  trees: readonly JavaTree[],
  lock: ReadonlyMap<string, PinnedEntry>,
  exclusions: readonly ExcludeEntry[] = [],
): Promise<Coverage> {
  const links = researchLinks(index, trees);
  const missing = missingRepos(trees, lock);
  // 一个可算的 Java 文件都没有的仓库没有可以算覆盖率的分母，只在 missing 里出现。
  const counted = trees.filter((tree) => tree.files.length > 0);
  // 索引一直开着占内存：最后一个用某个索引的仓库算完就关掉它。原版两个仓库共用 pd.ignore/original 的索引。
  const usersLeft = new Map<string, number>();
  for (const tree of counted) bump(usersLeft, locateRepo(repoRoot, tree.repoKey).indexRoot);
  const source = await openMemberSource();
  try {
    const repos: CoverageRepo[] = [];
    for (const tree of counted) {
      const byFile = links.get(tree.repoKey) ?? new Map<string, string[]>();
      const location = locateRepo(repoRoot, tree.repoKey);
      const skipped = exclusionsByFile(exclusions, tree);
      const members = await membersOfTree(
        source,
        tree,
        lock,
        location,
        // 没有链接指向它、也没有排除项的文件只数成员个数，不读内容；别的文件在这里一次读出内容。
        tree.files.filter((file) => byFile.has(file) || skipped.has(file)),
      );
      // 不带 name 的排除项是整份排除。
      const whole = (file: string): boolean =>
        skipped.get(file)?.some((entry) => entry.name === undefined) ?? false;
      const unlinked = tree.files.filter((file) => !byFile.has(file));
      const uncovered = unlinked.filter((file) => !whole(file));
      const excludedFiles = unlinked.filter(whole);
      repos.push({
        repoKey: tree.repoKey,
        total: tree.files.length,
        covered: tree.files.length - unlinked.length,
        uncoveredPackages: packageCounts(uncovered),
        uncovered: [...uncovered].sort(),
        excludedFiles: [...excludedFiles].sort(),
        members: memberCoverageOf(members, byFile, tree.repoKey, skipped),
      });
      const left = (usersLeft.get(location.indexRoot) ?? 0) - 1;
      if (left === 0) source.release(location.indexRoot);
      else usersLeft.set(location.indexRoot, left);
    }
    repos.sort((left, right) => (left.repoKey < right.repoKey ? -1 : 1));
    return { repos, missing };
  } finally {
    source.close();
  }
}

/** 一个仓库的排除项按文件分组；清单里没有的文件不收。 */
function exclusionsByFile(
  entries: readonly ExcludeEntry[],
  tree: JavaTree,
): Map<string, ExcludeEntry[]> {
  const files = new Set(tree.files);
  const byFile = new Map<string, ExcludeEntry[]>();
  for (const entry of entries)
    if (entry.repo === tree.repoKey && files.has(entry.file))
      byFile.set(entry.file, [...(byFile.get(entry.file) ?? []), entry]);
  return byFile;
}

/**
 * 不进 repos 的仓库：upstream.lock.json 里有、pd.ignore/ 下却没有目录的，和目录在、但没有可算的 Java 文件的。
 * 前一种排在前面，两种各自按仓库键排。
 */
function missingRepos(
  trees: readonly JavaTree[],
  lock: ReadonlyMap<string, PinnedEntry>,
): MissingRepo[] {
  const present = new Set(trees.map((tree) => tree.repoKey));
  const absent = [...lock.keys()].filter((key) => !present.has(key));
  const noJava = trees.filter((tree) => tree.files.length === 0).map((tree) => tree.repoKey);
  return [
    ...absent.sort().map((repoKey): MissingRepo => ({ repoKey, reason: 'directory' })),
    ...noJava.sort().map((repoKey): MissingRepo => ({ repoKey, reason: 'noJava' })),
  ];
}

/**
 * 一个仓库的成员数据。upstream.lock.json 里没有这个仓库的提交、或者读不到钉住提交的文件树时，
 * 成员数直接算不出来，不去开索引：这时文件清单是按工作区列的，和索引对不对得上无从知道。
 */
async function membersOfTree(
  source: MemberSource,
  tree: JavaTree,
  lock: ReadonlyMap<string, PinnedEntry>,
  location: RepoLocation,
  linked: readonly string[],
): Promise<MemberLookup> {
  const commit = lock.get(tree.repoKey)?.commit;
  if (commit === undefined)
    return unavailableMembers(
      tree.repoKey,
      tree.files,
      'noCommit',
      `upstream.lock.json 里没有 ${tree.repoKey} 的提交，成员数算不出来`,
      REMEDIES.noCommit,
    );
  if (tree.fromPinnedTree === false)
    return unavailableMembers(
      tree.repoKey,
      tree.files,
      'tree',
      `读不到 ${tree.repoKey} 钉住提交 ${commit} 的文件树，文件清单按工作区列`,
      REMEDIES.tree,
    );
  return source.repo(location, commit, tree.files, linked);
}

function bump(counts: Map<string, number>, key: string): void {
  counts.set(key, (counts.get(key) ?? 0) + 1);
}
