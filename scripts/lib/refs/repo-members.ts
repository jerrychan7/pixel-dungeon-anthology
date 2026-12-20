// 一个上游仓库里每个 Java 文件的成员，从仓库所用的 CodeGraph 索引现算；成员的抽法与移植清单相同（java-members.ts）。
// 成员总数只要索引里的节点。要一个文件的成员表时得知道类声明的左花括号在哪一行，这才读文件在钉住提交里的内容；读过算过就记住。
// 调研覆盖（coverage.ts）用这个入口，porting status 下一步也用它，不走 porting.ignore/ledger.json。
import { fileItemsOf } from './java-members.ts';
import { type IndexReader, openIndex } from './index-reader.ts';
import { indexPathOf, type RepoLocation, gitBlobs } from './lock.ts';
import type { LedgerItem } from './members.ts';
import type { LineSpan } from './select.ts';

/** 一个 Java 文件的成员表。 */
export interface FileMembers {
  readonly items: readonly LedgerItem[];
  /** 匿名类里的方法在文件里的行段。按「调研」规则，行号段伸进去就什么都不选。 */
  readonly anonymousMethodSpans: readonly LineSpan[];
}

/** 一个仓库的成员数据；测试里可以手工构造。 */
export interface MemberLookup {
  /** 要算成员的 Java 文件，相对仓库根，按路径排好序。 */
  readonly files: readonly string[];
  /**
   * 成员总数，是各文件 memberCountOf 的和。索引打不开、清单里有文件不在索引里、或者读不到钉住提交的内容时算不出来，是 null。
   * 算不出来时，能算的文件 memberCountOf 和 membersOf 照常给结果，其余文件给 0 和 null。
   */
  readonly total: number | null;
  /** 成员数算不出来的原因；算得出来时是 null。 */
  readonly unavailable: string | null;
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
  close(): void;
}

/** 原因里最多列出这几个不在索引里的文件。 */
const MISSING_SHOWN = 3;

export async function openMemberSource(): Promise<MemberSource> {
  // 打不开的索引也把原因记下，同一个索引不反复去开。
  const openings = new Map<string, Promise<IndexReader | string>>();
  const open = (indexRoot: string): Promise<IndexReader | string> => {
    let opening = openings.get(indexRoot);
    if (opening === undefined) {
      opening = openIndex(indexRoot).catch(
        (error: unknown): string =>
          `${indexRoot} 的索引打不开：${error instanceof Error ? error.message : String(error)}`,
      );
      openings.set(indexRoot, opening);
    }
    return opening;
  };
  return {
    repo: async (location, commit, files, linked) => {
      const index = await open(location.indexRoot);
      if (typeof index === 'string') return unavailableMembers(location.repoKey, files, index);
      const members = indexedMembers(location, commit, files, index);
      members.preload(linked);
      return members;
    },
    close: () => {
      for (const opening of openings.values())
        void opening.then((index) => {
          if (typeof index !== 'string') index.close();
        });
    },
  };
}

/** 成员数算不出来的仓库：原因是索引打不开、upstream.lock.json 里没有这个仓库的提交等。文件清单照常带着。 */
export function unavailableMembers(
  repoKey: string,
  files: readonly string[],
  reason: string,
): RepoMembers {
  return {
    repoKey,
    files,
    total: null,
    unavailable: reason,
    memberCountOf: () => 0,
    membersOf: () => null,
    preload: () => {},
  };
}

/**
 * 索引已经打开。成员个数一次批量取节点来数；成员表按文件惰性算，用到时再逐个文件取节点，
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
  const missing: string[] = [];
  for (const file of files) {
    if (!indexed.has(indexPathOf(location, file))) {
      missing.push(file);
      continue;
    }
    const listed = fileItemsOf(
      itemPrefixOf(location, file),
      nodes.get(indexPathOf(location, file)) ?? [],
      null,
    );
    counts.set(file, listed.items.length);
  }
  // 内容与成员表都是按文件惰性算，算过就记住。
  const contents = new Map<string, string | null>();
  const tables = new Map<string, FileMembers>();
  // 读钉住提交的内容失败时记下原因，此后不再读；已经读到的内容照常可用。
  let contentFailure: string | null = null;
  const read = (wanted: readonly string[]): void => {
    if (contentFailure !== null) return;
    const todo = wanted.filter((file) => counts.has(file) && !contents.has(file));
    if (todo.length === 0) return;
    let loaded: Map<string, string | null>;
    try {
      loaded = gitBlobs(location.repoPath, commit, todo);
    } catch (error) {
      contentFailure = `读不到钉住提交 ${commit} 里的文件内容：${error instanceof Error ? error.message : String(error)}`;
      return;
    }
    for (const [file, content] of loaded) contents.set(file, content);
  };
  const membersOf = (file: string): FileMembers | null => {
    if (!counts.has(file)) return null;
    let table = tables.get(file);
    if (table === undefined) {
      read([file]);
      const built = fileItemsOf(
        itemPrefixOf(location, file),
        index.nodesIn(indexPathOf(location, file)),
        contents.get(file) ?? null,
      );
      table = { items: built.items, anonymousMethodSpans: built.anonymousMethodSpans };
      tables.set(file, table);
    }
    return table;
  };
  let total = 0;
  for (const count of counts.values()) total += count;
  const members: RepoMembers = {
    repoKey: location.repoKey,
    files,
    // 读内容失败可以发生在返回之后（某个文件第一次被问到时），所以每次都现看。
    get unavailable(): string | null {
      if (contentFailure !== null) return contentFailure;
      return missing.length === 0
        ? null
        : `${missing.length} 个 Java 文件不在索引里（${location.indexRoot}），如 ${missing.slice(0, MISSING_SHOWN).join('、')}`;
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

/** 条目 id 的前缀与移植清单相同：仓库键、冒号、文件路径。 */
function itemPrefixOf(location: RepoLocation, file: string): string {
  return `${location.repoKey}:${file}`;
}
