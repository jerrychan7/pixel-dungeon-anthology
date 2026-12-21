// 一个上游仓库里每个 Java 文件的成员，从仓库所用的 CodeGraph 索引现算；成员的抽法与移植清单相同（java-members.ts）。
// 成员总数只要索引里的节点。要一个文件的成员表时得知道类声明的左花括号在哪一行，这才读文件在钉住提交里的内容；读过算过就记住。
// 读过内容的文件顺便核对索引：索引里记的内容哈希要和钉住提交里的内容对得上，对不上说明索引不是按这个提交建的，行段不可信。
// 调研覆盖（coverage.ts）用这个入口，porting status 的互查也用它，不走 porting.ignore/ledger.json。
// 成员数算不出来的原因和做法绑在同一个对象上（unavailable、reason、remedy）：索引有关的几种原因，做法取自 index-problems.ts，
// 和 scripts/check-refs.ts 用同一段文字。
import { errorText } from './errors.ts';
import {
  headNote,
  indexOpenFailureRemedy,
  IndexNotBuiltError,
  indexUnopenableNote,
  recreateIndexRemedy,
  staleIndexRemedy,
} from './index-problems.ts';
import { fileItemsOf, memberCountOf } from './java-members.ts';
import { type IndexNode, type IndexReader, openIndex } from './index-reader.ts';
import { contentHash, headOf, indexPathOf, type RepoLocation, gitBlobs } from './lock.ts';
import type { LedgerItem } from './members.ts';
import type { LineSpan } from './select.ts';

/** 一个 Java 文件的成员表。 */
export interface FileMembers {
  readonly items: readonly LedgerItem[];
  /** 匿名类里的方法在文件里的行段。按「调研」规则，行号段伸进去就什么都不选。 */
  readonly anonymousMethodSpans: readonly LineSpan[];
}

/**
 * 成员数算不出来的原因有哪几种。该怎么做按原因走，一种一句，见 REMEDIES 和 remedyOf。
 * 同时有几种时只报排在前的那个：索引查询出错，然后是读不到内容（git 出错在前，编码在后），最后是索引不是按钉住的提交建的。
 */
export type UnavailableReason =
  // 索引没建、打不开，或者打开后查询时出错。
  | 'index'
  // 索引不是按钉住的提交建的：仓库里有 Java 文件不在索引里、在索引里一个节点都没有，
  // 或者读了内容的文件里，索引记的内容哈希和钉住提交里的内容对不上。
  | 'staleIndex'
  // upstream.lock.json 里没有这个仓库钉住的提交。
  | 'noCommit'
  // 读不到钉住提交的文件树，文件清单是按工作区列的。
  | 'tree'
  // 读不到钉住提交里的文件内容：git 进程跑不起来，或者 git 报错。
  | 'content'
  // 钉住提交里的文件内容不是 UTF-8 编码，读不出文本。
  | 'encoding';

/**
 * 不用知道索引目录、提交就能写出的做法，一种一句，照 docs/conventions/references.md「查询」里 coverage 一条写的。
 * staleIndex 要知道索引目录、提交和工作区的 HEAD，由 remedyOf 按仓库现算；index 的做法要看索引目录现在的样子
 * （建索引，还是删掉重建），由打开索引的地方按 index-problems.ts 的 indexOpenFailureRemedy 给。
 */
export const REMEDIES = {
  noCommit: '先在 upstream.lock.json 里记下这个仓库钉住的提交',
  tree: '到 pd.ignore/ 下把这个仓库检出到钉住的提交',
  content: '到 pd.ignore/ 下把这个仓库检出到钉住的提交',
  encoding:
    '重新检出解决不了：这些文件不是 UTF-8 编码。不移植它们就整份写进 exclude.json 并写明理由；要移植就先让上游把编码改成 UTF-8，再更新 upstream.lock.json',
} as const satisfies Readonly<Record<Exclude<UnavailableReason, 'index' | 'staleIndex'>, string>>;

/** remedyOf 在原因是 staleIndex 时要的几样东西；别的原因为空对象也行。 */
export interface RemedyContext {
  readonly repoKey: string;
  readonly commit: string;
  /** 工作区现在的 HEAD（lock.ts 的 headOf）；取不到时是 null。 */
  readonly head: string | null;
  /** 索引目录相对仓库根的路径。 */
  readonly indexDir: string;
}

/**
 * 一种原因该怎么做的一句话。context 只在原因是 staleIndex 时用到。
 * index 不在这里：它可能是索引不存在（建索引）、也可能是索引打不开（删掉重建），要看索引目录现在的样子。
 */
export function remedyOf(
  reason: Exclude<UnavailableReason, 'index'>,
  context: RemedyContext,
): string {
  switch (reason) {
    case 'staleIndex':
      return staleIndexRemedy(context);
    case 'noCommit':
      return REMEDIES.noCommit;
    case 'tree':
      return REMEDIES.tree;
    case 'content':
      return REMEDIES.content;
    case 'encoding':
      return REMEDIES.encoding;
  }
}

/** 一个仓库的成员数据；测试里可以手工构造。 */
export interface MemberLookup {
  /** 要算成员的 Java 文件，相对仓库根，按路径排好序。 */
  readonly files: readonly string[];
  /**
   * 成员总数，是各文件 memberCountOf 的和。索引打不开、清单里有文件不在索引里、读不到钉住提交的内容，
   * 或者索引记的内容哈希与钉住提交里的内容对不上时算不出来，是 null。
   * 算不出来时，能算的文件 memberCountOf 和 membersOf 照常给结果，其余文件给 0 和 null。
   */
  readonly total: number | null;
  /**
   * 成员数算不出来的原因；算得出来时是 null。索引出错的两种原因（打不开、查询出错）写索引路径和错误信息，形状与互查原来用的一样；
   * 其余几种原因带上仓库或提交。porting status 的互查（scripts/lib/porting/crosscheck-input.ts）把它原样印出来。
   */
  readonly unavailable: string | null;
  /** 成员数算不出来的原因属于哪一种；算得出来时是 null。 */
  readonly reason: UnavailableReason | null;
  /** 成员数算不出来时该怎么做的一句话（见 REMEDIES、remedyOf）；算得出来时是 null。有原因就一定有做法。 */
  readonly remedy: string | null;
  /** 文件的成员个数，只看索引里的节点，不读文件内容。清单里没有这个文件时是 0。 */
  memberCountOf(file: string): number;
  /** 文件的成员表；清单里没有这个文件、或者索引里没有它时是 null。 */
  membersOf(file: string): FileMembers | null;
}

export interface RepoMembers extends MemberLookup {
  readonly repoKey: string;
  /**
   * 一次读出这几个文件在钉住提交里的内容并算好成员表，之后 membersOf 不用再起 git 进程。
   * 不先调用也可以问 membersOf，只是每个文件各起一次 git 进程。
   */
  preload(files: readonly string[]): void;
}

/** 算成员表要把索引开着，所以由一个对象管着：同一个索引（原版两个仓库共用一个）只打开一次，用完 close。 */
export interface MemberSource {
  /**
   * 一个仓库的成员数据。files 是要算成员的 Java 文件，相对仓库根；linked 是其中有调研链接指向的那些，
   * 这几个文件的成员表在返回前就算好，内容一次读完。
   */
  repo(
    location: RepoLocation,
    commit: string,
    files: readonly string[],
    linked: readonly string[],
  ): Promise<RepoMembers>;
  /** 这个索引目录下的仓库都算完了就关掉它，内存早一点放出来；之后又有仓库要用时会重新打开。 */
  release(indexRoot: string): void;
  close(): void;
}

/** 原因里最多列出这几个不在索引里的文件。 */
const MISSING_SHOWN = 3;

/** 开索引失败：原因句和该怎么做，两句一起记下。 */
interface IndexFailure {
  readonly text: string;
  readonly remedy: string;
}

export async function openMemberSource(): Promise<MemberSource> {
  // 打不开的索引也把错误记下，同一个索引不反复去开。打开失败时记下的是完整的原因句：
  // .codegraph 目录里没有建好的索引是 index-problems.ts 里那句，别的错误是「<索引目录> 的索引打不开：…」。
  const openings = new Map<string, Promise<IndexReader | IndexFailure>>();
  const open = (location: RepoLocation): Promise<IndexReader | IndexFailure> => {
    const { indexRoot } = location;
    let opening = openings.get(indexRoot);
    if (opening === undefined) {
      opening = openIndex(indexRoot).catch((error: unknown): IndexFailure => ({
        text:
          error instanceof IndexNotBuiltError
            ? error.message
            : `${indexRoot} 的索引打不开${indexUnopenableNote(indexRoot)}：${errorText(error)}`,
        // 索引不存在（目录不在、缺 codegraph.db）的建索引就够；库文件在却打不开的要删掉重建。
        remedy: indexOpenFailureRemedy(indexRoot, location.indexDir),
      }));
      openings.set(indexRoot, opening);
    }
    return opening;
  };
  const release = (indexRoot: string): void => {
    const opening = openings.get(indexRoot);
    if (opening === undefined) return;
    openings.delete(indexRoot);
    void opening.then((index) => {
      if (isReader(index)) index.close();
    });
  };
  return {
    repo: async (location, commit, files, linked) => {
      const index = await open(location);
      if (!isReader(index))
        return unavailableMembers(
          location.repoKey,
          files,
          'index',
          // 这几句 porting status 的互查也原样用（scripts/lib/porting/crosscheck-input.ts），形状不要改。
          index.text,
          index.remedy,
        );
      try {
        const members = indexedMembers(location, commit, files, index);
        members.preload(linked);
        return members;
      } catch (error) {
        // 索引打开以后查询时出错，也按索引的问题算（库文件有问题，删掉重建），不让命令自己出错退出。
        return unavailableMembers(
          location.repoKey,
          files,
          'index',
          queryFailure(location, error),
          recreateIndexRemedy(location.indexDir),
        );
      }
    },
    release,
    close: () => {
      for (const indexRoot of openings.keys()) release(indexRoot);
    },
  };
}

function isReader(value: IndexReader | IndexFailure): value is IndexReader {
  return !('text' in value);
}

/**
 * 成员数算不出来的仓库：原因是索引打不开、upstream.lock.json 里没有这个仓库的提交等。文件清单照常带着。
 * remedy 是这个原因对应的做法句（见 REMEDIES、remedyOf）。
 */
export function unavailableMembers(
  repoKey: string,
  files: readonly string[],
  reason: UnavailableReason,
  message: string,
  remedy: string,
): RepoMembers {
  return {
    repoKey,
    files,
    total: null,
    unavailable: message,
    reason,
    remedy,
    memberCountOf: () => 0,
    membersOf: () => null,
    preload: () => {},
  };
}

/**
 * 索引已经打开。成员个数一次批量取节点来数，只数个数，不把条目折出来；成员表按文件惰性算，用到时再逐个文件取节点，
 * 这样同一个文件里条目的先后与移植清单（porting generate）相同。
 */
function indexedMembers(
  location: RepoLocation,
  commit: string,
  files: readonly string[],
  index: IndexReader,
): RepoMembers {
  const indexed = new Set(index.files().map((record) => record.path));
  const nodes = index.nodesInFiles(files.map((file) => indexPathOf(location, file)));
  const counts = new Map<string, number>();
  const notIndexed: string[] = [];
  const noNodes: string[] = [];
  // 读了内容、并且索引里记的内容哈希和钉住提交里对不上的文件。按读到的先后记，每个文件只核对一次。
  const mismatched: string[] = [];
  for (const file of files) {
    if (!indexed.has(indexPathOf(location, file))) {
      notIndexed.push(file);
      continue;
    }
    const list = nodes.get(indexPathOf(location, file)) ?? [];
    // 在索引里却一个节点都没有，是索引没解析出这个文件：文件清单和索引对不上，按索引旧处理。
    if (list.length === 0) {
      noNodes.push(file);
      continue;
    }
    counts.set(file, memberCountOf(list));
  }
  // 内容与成员表都是按文件惰性算，算过就记住。
  const contents = new Map<string, string>();
  const tables = new Map<string, FileMembers>();
  // git 读钉住提交的内容出错时记下原因，此后不再读；已经读到的内容照常可用。
  let contentFailure: string | null = null;
  // 在文件树里、内容却读不出来的文件：gitBlobs 给 null 的是字节不是合法 UTF-8 的（见 lock.ts），读不出文本。
  // 每个只读一次，记下名单；原因句在所有文件都问过以后按这份名单写。
  const unreadable = new Set<string>();
  // 打开索引以后查询出错的原因。只记第一次的。
  let queryFailureText: string | null = null;
  // 只核对真的读了内容的文件，不为核对多读。索引里没记内容哈希（是 null）、或者查不到这条记录的文件没法比，
  // 不按对不上算；要改成「没记也算对不上」，改下面这一处判断即可。
  const checkHashes = (loaded: ReadonlyMap<string, string | null>): void => {
    try {
      for (const [file, content] of loaded) {
        if (content === null) continue;
        const recorded = index.file(indexPathOf(location, file))?.contentHash ?? null;
        if (recorded !== null && recorded !== contentHash(content)) mismatched.push(file);
      }
    } catch (error) {
      // 取文件的记录也是查询索引：出错时和取节点出错一样，按索引的问题算。
      queryFailureText ??= queryFailure(location, error);
    }
  };
  const read = (wanted: readonly string[]): void => {
    if (contentFailure !== null) return;
    const todo = wanted.filter(
      (file) => counts.has(file) && !contents.has(file) && !unreadable.has(file),
    );
    if (todo.length === 0) return;
    let loaded: Map<string, string | null>;
    try {
      loaded = gitBlobs(location.repoPath, commit, todo);
    } catch (error) {
      contentFailure = `读不到钉住提交 ${commit} 里的文件内容：${errorText(error)}`;
      return;
    }
    // 文件在文件树里却读不到内容（值是 null）也是读不到，不按「类声明没有行段」悄悄放过去。
    for (const file of todo) if ((loaded.get(file) ?? null) === null) unreadable.add(file);
    for (const [file, content] of loaded) if (content !== null) contents.set(file, content);
    checkHashes(loaded);
  };
  const membersOf = (file: string): FileMembers | null => {
    if (!counts.has(file)) return null;
    const cached = tables.get(file);
    if (cached !== undefined) return cached;
    let list: readonly IndexNode[];
    try {
      list = index.nodesIn(indexPathOf(location, file));
    } catch (error) {
      queryFailureText ??= queryFailure(location, error);
      return null;
    }
    read([file]);
    const built = fileItemsOf(itemPrefixOf(location, file), list, contents.get(file) ?? null);
    const table: FileMembers = {
      items: built.items,
      anonymousMethodSpans: built.anonymousMethodSpans,
    };
    tables.set(file, table);
    return table;
  };
  let total = 0;
  for (const count of counts.values()) total += count;
  // 索引有关的几种原因的做法：索引查询出错是删掉重建，索引不是按钉住的提交建的是同步索引（工作区不在钉住的提交上时先检出），
  // 都在 index-problems.ts。
  const stale = (): boolean => notIndexed.length + noNodes.length + mismatched.length > 0;
  const members: RepoMembers = {
    repoKey: location.repoKey,
    files,
    // 读内容失败、查询出错、内容哈希对不上都可以发生在返回之后（某个文件第一次被问到时），所以每次都现看。
    get unavailable(): string | null {
      if (queryFailureText !== null) return queryFailureText;
      if (contentFailure !== null) return contentFailure;
      if (unreadable.size > 0)
        return `钉住提交 ${commit} 里读不到 ${unreadable.size} 个文件的内容（不是 UTF-8 编码）：${shown([...unreadable].sort())}`;
      if (!stale()) return null;
      // 原因句只写哪些文件对不上；工作区不在钉住的提交上时末尾多半句，做法句里再说该怎么做。
      return (
        staleIndexText(location, commit, notIndexed, noNodes, mismatched) +
        headNote(headOf(location.repoPath), commit)
      );
    },
    get reason(): UnavailableReason | null {
      if (queryFailureText !== null) return 'index';
      if (contentFailure !== null) return 'content';
      if (unreadable.size > 0) return 'encoding';
      return stale() ? 'staleIndex' : null;
    },
    get remedy(): string | null {
      if (queryFailureText !== null) return recreateIndexRemedy(location.indexDir);
      if (contentFailure !== null) return REMEDIES.content;
      if (unreadable.size > 0) return REMEDIES.encoding;
      if (!stale()) return null;
      return staleIndexRemedy({
        repoKey: location.repoKey,
        commit,
        head: headOf(location.repoPath),
        indexDir: location.indexDir,
      });
    },
    get total(): number | null {
      return members.unavailable === null ? total : null;
    },
    memberCountOf: (file) => counts.get(file) ?? 0,
    membersOf,
    preload: (wanted) => {
      read(wanted);
      for (const file of wanted) membersOf(file);
    },
  };
  return members;
}

/**
 * 索引不是按钉住的提交建的时，原因句里三种各写一段：不在索引里的文件、在索引里一个节点都没有的文件、
 * 索引里记的内容哈希与钉住提交里对不上的文件。一种都没有时是空串。
 * 只写对不上的是哪些文件：「索引不是按钉住的提交建的」由做法句说（index-problems.ts 的 staleIndexRemedy），原因句里不再重复。
 */
function staleIndexText(
  location: RepoLocation,
  commit: string,
  notIndexed: readonly string[],
  noNodes: readonly string[],
  mismatched: readonly string[],
): string {
  const parts: string[] = [];
  if (notIndexed.length > 0)
    parts.push(
      `${notIndexed.length} 个 Java 文件不在索引里（${location.indexRoot}），如 ${shown(notIndexed)}`,
    );
  if (noNodes.length > 0)
    parts.push(`${noNodes.length} 个 Java 文件在索引里一个节点都没有，如 ${shown(noNodes)}`);
  if (mismatched.length > 0)
    parts.push(
      `索引里记的文件内容与钉住提交 ${commit} 里的不一致：${mismatched.length} 个文件，如 ${shown(mismatched)}`,
    );
  return parts.join('；');
}

/** 原因里最多列出 MISSING_SHOWN 个文件，其余的只算进个数里。 */
function shown(files: readonly string[]): string {
  return files.slice(0, MISSING_SHOWN).join('、');
}

/** 索引打开以后查询时出错的原因：写明索引路径和错误信息。仓库键不写在这里：互查印它时自己写在前面，coverage 在 unavailableText 里补上。 */
function queryFailure(location: RepoLocation, error: unknown): string {
  return `${location.indexRoot} 的索引查询出错：${errorText(error)}`;
}

/** 条目 id 的前缀与移植清单相同：仓库键、冒号、文件路径。 */
function itemPrefixOf(location: RepoLocation, file: string): string {
  return `${location.repoKey}:${file}`;
}
