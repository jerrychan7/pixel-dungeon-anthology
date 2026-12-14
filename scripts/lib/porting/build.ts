// generate 的主体：核对索引与钉住提交的文件树，把每个 Java 文件的索引节点折成清单条目。
import { gitTree, pinnedState, type PinnedState } from '../refs/lock.ts';
import {
  openOriginalIndex,
  type IndexFileRecord,
  type IndexNode,
  type OriginalIndex,
} from './index-reader.ts';
import { javaFileOf } from './ledger.ts';
import {
  contentHash,
  countLines,
  dirNameOf,
  gitBlobs,
  groupByExtension,
  isJava,
  type RepoPin,
} from './upstream.ts';
import type { Ledger, LedgerRepo } from './types.ts';

export interface LedgerBuild {
  readonly ledger: Ledger;
  /** 发现的问题。有问题时清单照样生成，但 generate 退出码是 1。 */
  readonly problems: readonly string[];
}

export async function buildLedger(
  pins: readonly RepoPin[],
  indexRoot: string,
): Promise<LedgerBuild> {
  const index = await openOriginalIndex(indexRoot);
  try {
    const problems: string[] = [];
    const repos = pins.map((pin) => repoOf(pin, index, problems));
    return { ledger: { repos }, problems };
  } finally {
    index.close();
  }
}

function repoOf(pin: RepoPin, index: OriginalIndex, problems: string[]): LedgerRepo {
  const state = pinnedState(pin.repoPath);
  const readable = state.kind === 'ok';
  const tree = readable ? gitTree(pin.repoPath, pin.commit) : null;
  const files = tree ?? [];
  const java = files.filter(isJava).sort();
  const prefix = `${dirNameOf(pin.repo)}/`;
  const indexed = indexedUnder(index, prefix);
  problems.push(...treeProblems(pin, state, tree));
  if (tree !== null) problems.push(...fileSetProblems(pin.repo, files, indexed));
  // 索引记录的内容哈希要与钉住提交里文件内容的哈希一致，行号才是钉住提交的行号。
  const contents = tree === null ? null : loadContents(pin, java, indexed, problems);
  const built = java.map((file) => {
    const content = contents?.get(file) ?? null;
    return javaFileOf(
      `${pin.repo}:${file}`,
      file,
      nodesFor(index, prefix, file, indexed),
      content === null ? null : countLines(content),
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

function indexedUnder(index: OriginalIndex, prefix: string): Map<string, IndexFileRecord> {
  const indexed = new Map<string, IndexFileRecord>();
  for (const record of index.files())
    if (record.path.startsWith(prefix)) indexed.set(record.path.slice(prefix.length), record);
  return indexed;
}

function nodesFor(
  index: OriginalIndex,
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
 * 读出钉住提交里各 Java 文件的内容（索引里也有的那些），顺便核对哈希。返回文件路径到内容的表；
 * git 读不了时记一条问题并返回 null。
 */
function loadContents(
  pin: RepoPin,
  java: readonly string[],
  indexed: ReadonlyMap<string, IndexFileRecord>,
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
    if (content === null) problems.push(`${pin.repo}：钉住提交里读不到文件内容：${file}`);
    else if (contentHash(content) !== (indexed.get(file)?.contentHash ?? null))
      problems.push(
        `${pin.repo}：索引与钉住提交的内容不一致，先同步 pd.ignore/original 的索引：${file}`,
      );
  }
  return blobs;
}

function errorText(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

function countsByExtension(files: readonly string[]): Readonly<Record<string, number>> {
  const counts: Record<string, number> = {};
  for (const group of groupByExtension(files)) counts[group.ext] = group.files.length;
  return counts;
}
