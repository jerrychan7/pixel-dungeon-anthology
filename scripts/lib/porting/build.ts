// generate 的主体：核对索引与钉住提交的文件树，把每个 Java 文件的索引节点折成清单条目。
import { errorText } from '../refs/errors.ts';
import { recreateIndexRemedy } from '../refs/index-problems.ts';
import {
  matchesContentHash,
  gitBlobs,
  gitTree,
  indexPrefixOf,
  pinnedState,
  type PinnedState,
} from '../refs/lock.ts';
import {
  openIndex,
  type IndexFileRecord,
  type IndexNode,
  type IndexReader,
} from '../refs/index-reader.ts';
import { repoRelOf } from '../refs/paths.ts';
import { matchesScope } from '../variants.ts';
import { javaFileOf } from './ledger.ts';
import { groupByExtension, isJava, type RepoPin } from './upstream.ts';
import type { Ledger, LedgerRepo } from './types.ts';

export interface LedgerBuild {
  readonly ledger: Ledger;
  /** 发现的问题。buildLedger 照常算出 ledger 和 problems，写不写文件由 generate 决定：有问题时不写清单，退出码是 1。 */
  readonly problems: readonly string[];
}

export async function buildLedger(
  pins: readonly RepoPin[],
  indexRoot: string,
  repoRoot: string,
  scope?: string,
): Promise<LedgerBuild> {
  const index = await openIndex(indexRoot);
  try {
    const problems: string[] = [];
    // 提示里要写「先同步哪个目录的索引」：清单只从这一次打开的索引里读节点，所以写的就是它的目录，化成相对仓库根的路径。
    const indexDir = repoRelOf(repoRoot, indexRoot);
    const repos = pins
      .map((pin) => repoOf(pin, index, indexDir, problems, scope))
      .filter((repo) => scope === undefined || repo.java.length > 0);
    return { ledger: { repos }, problems };
  } finally {
    index.close();
  }
}

function repoOf(
  pin: RepoPin,
  index: IndexReader,
  indexDir: string,
  problems: string[],
  scope?: string,
): LedgerRepo {
  const state = pinnedState(pin.repoPath);
  const readable = state.kind === 'ok';
  const tree = readable ? gitTree(pin.repoPath, pin.commit) : null;
  const include = (path: string): boolean =>
    scope === undefined || (isJava(path) && matchesScope(pin.repo, path, scope));
  const files = (tree ?? []).filter(include);
  const java = files.filter(isJava).sort();
  const prefix = indexPrefixOf(pin.repo);
  const indexed = indexedUnder(index, prefix, include);
  problems.push(...treeProblems(pin, state, tree));
  if (tree !== null) problems.push(...fileSetProblems(pin.repo, files, indexed));
  // 索引记录的内容哈希要与钉住提交里文件内容的哈希一致，行号才是钉住提交的行号。
  const contents = tree === null ? null : loadContents(pin, java, indexed, indexDir, problems);
  const built = java.map((file) => {
    return javaFileOf(
      `${pin.repo}:${file}`,
      file,
      nodesFor(index, prefix, file, indexed),
      contents?.get(file) ?? null,
    );
  });
  built.forEach((entry) =>
    problems.push(...entry.problems.map((message) => `${pin.repo} ${message}`)),
  );
  return {
    repo: pin.repo,
    commit: pin.commit,
    files: files.length,
    byExtension: countsByExtension(files),
    resources: groupByExtension(files.filter((path) => !isJava(path))),
    java: built.map((entry) => entry.record),
  };
}

function indexedUnder(
  index: IndexReader,
  prefix: string,
  include: (path: string) => boolean,
): Map<string, IndexFileRecord> {
  const indexed = new Map<string, IndexFileRecord>();
  for (const record of index.files())
    if (record.path.startsWith(prefix) && include(record.path.slice(prefix.length)))
      indexed.set(record.path.slice(prefix.length), record);
  return indexed;
}

function nodesFor(
  index: IndexReader,
  prefix: string,
  file: string,
  indexed: ReadonlyMap<string, IndexFileRecord>,
): readonly IndexNode[] | null {
  return indexed.has(file) ? index.nodesIn(prefix + file) : null;
}

function treeProblems(pin: RepoPin, state: PinnedState, tree: readonly string[] | null): string[] {
  if (state.kind === 'missing') return [`pd.ignore/${pin.repo} 不存在，清单里这个仓库是空的`];
  if (state.kind === 'error') return [`pd.ignore/${pin.repo} 的 git 读不了：${state.message}`];
  return tree === null ? [`读不到 ${pin.repo} 钉住提交 ${pin.commit} 的文件树`] : [];
}

/** 索引里这个仓库的文件都要在钉住提交里；钉住提交里的 Java 文件都要在索引里。资源文件不进索引，不比。 */
function fileSetProblems(
  repo: string,
  files: readonly string[],
  indexed: ReadonlyMap<string, IndexFileRecord>,
): string[] {
  const problems: string[] = [];
  const tree = new Set(files);
  for (const file of indexed.keys())
    if (!tree.has(file)) problems.push(`${repo}：索引里有，钉住提交里没有：${file}`);
  for (const file of files) {
    if (isJava(file) && !indexed.has(file))
      problems.push(`${repo}：钉住提交里的 Java 文件不在索引里：${file}`);
  }
  return problems;
}

/**
 * 读出钉住提交里各 Java 文件的内容（索引里也有的那些），顺便核对哈希。返回文件路径到内容的表，
 * 内容用来数行数、找类声明的结束行；
 * git 读不了时记一条问题并返回 null。
 */
function loadContents(
  pin: RepoPin,
  java: readonly string[],
  indexed: ReadonlyMap<string, IndexFileRecord>,
  indexDir: string,
  problems: string[],
): Map<string, string | null> | null {
  const common = java.filter((file) => indexed.has(file));
  let blobs: Map<string, string | null>;
  try {
    blobs = gitBlobs(pin.repoPath, pin.commit, common);
  } catch (error) {
    problems.push(`${pin.repo}：读不了钉住提交 ${pin.commit} 的文件内容：${errorText(error)}`);
    return null;
  }
  for (const file of common) {
    const content = blobs.get(file) ?? null;
    const recorded = indexed.get(file)?.contentHash ?? null;
    // 索引没记内容哈希时没法比：这和「对不上」不是一回事，各报各的，做法也不同（lib/refs/index-problems.ts）：
    // 对不上是索引旧了，同步索引；没记哈希的索引 sync 补不上，要删掉重建。
    if (content === null) problems.push(`${pin.repo}：钉住提交里读不到文件内容：${file}`);
    else if (recorded === null)
      problems.push(
        `${pin.repo}：索引没有记录内容哈希，没法核对它是不是按钉住的提交建的，${recreateIndexRemedy(indexDir)}：${file}`,
      );
    else if (!matchesContentHash(content, recorded))
      problems.push(
        `${pin.repo}：索引与钉住提交的内容不一致，先同步索引：${indexDir} && pnpm exec codegraph sync：${file}`,
      );
  }
  return blobs;
}

function countsByExtension(files: readonly string[]): Readonly<Record<string, number>> {
  const counts: Record<string, number> = {};
  for (const group of groupByExtension(files)) counts[group.ext] = group.files.length;
  return counts;
}
