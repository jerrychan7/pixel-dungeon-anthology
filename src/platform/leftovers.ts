// 页面离开时还没写完的存档文件，同步写进 localStorage 留一份备份；下次拿到锁以后、读存档以前并进数据库。
// WebKit 里页面离开时发起的 IndexedDB 写入会丢，同时写的 localStorage 留得住。新写的。

/**
 * 一次写入的编号：哪一次页面运行，以及它的第几次写入。每个写事务把自己的编号和内容一起记进数据库，
 * 备份的编号就是它对应的那次写入的编号。
 */
export interface Stamp {
  readonly session: string;
  readonly seq: number;
}

export interface Leftover {
  /** 页面离开时发起的那次写入。 */
  readonly stamp: Stamp;
  /**
   * full 为真时是这个页面读入存档时数据库里记着的编号；否则是离开以前最后一次确认写成的编号
   * （还没写成过时就是读入时的），files 里只有在那以后改过的内容。数据库从没写过时是 null。
   */
  readonly base: Stamp | null;
  /** files 里是不是有离开时内存里的全部文件。空数据库只能并这样的备份。 */
  readonly full: boolean;
  /** 文件名和内容，null 表示删掉。 */
  readonly files: ReadonlyMap<string, string | null>;
}

// localStorage 里用到的部分。
export type LeftoverStore = Pick<Storage, 'getItem' | 'setItem' | 'removeItem' | 'key' | 'length'>;

export function isStamp(value: unknown): value is Stamp {
  return (
    typeof value === 'object' &&
    value !== null &&
    'session' in value &&
    typeof value.session === 'string' &&
    'seq' in value &&
    typeof value.seq === 'number'
  );
}

/**
 * 数据库里记着的编号是 current 时，这份备份还要不要并进去。只在两种情况下要：数据库还是这个页面读入时的样子，
 * 或者最后写它的就是这个页面、并且早于离开时的那一次。其他情况下它的编号已经记过（离开时的写入成功了，
 * 或者这份备份并过了、只是没删掉），或者别的页面后来写过。那时再写就是拿旧内容盖掉新内容，
 * 还可能把删掉的存档写回来。
 */
export function isNewer({ stamp, base }: Leftover, current: Stamp | null): boolean {
  if (current !== null && current.session === stamp.session) {
    return current.seq < stamp.seq;
  }
  return current?.session === base?.session && current?.seq === base?.seq;
}

/**
 * 一份备份怎么处理：apply 并进去，drop 不并、删掉，keep 不并也不删。empty 是数据库里一个文件也没有。
 *
 * 没有编号、一个文件也没有的数据库是新建的：第一次玩，或者库单独被删过。全部文件的备份可以并进去；
 * 只有一部分的并进去会是残缺的一局，但它可能是仅剩的内容，所以留着。
 */
export function verdict(
  leftover: Leftover,
  current: Stamp | null,
  empty: boolean,
): 'apply' | 'drop' | 'keep' {
  if (current === null && empty) {
    return leftover.full ? 'apply' : 'keep';
  }
  return isNewer(leftover, current) ? 'apply' : 'drop';
}

// 内容不全（不是完整的 JSON，例如写到一半被截断）时返回 'unfinished'。是完整的 JSON 但写法认不出时
// 返回 'unknown'：只有新版本的代码会写出这样的备份。
function parse(text: string): Leftover | 'unfinished' | 'unknown' {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    return 'unfinished';
  }
  return shaped(data) ?? 'unknown';
}

function shaped(data: unknown): Leftover | null {
  if (
    typeof data !== 'object' ||
    data === null ||
    !('stamp' in data && 'base' in data && 'files' in data)
  ) {
    return null;
  }
  const { stamp, base, files } = data;
  // 提交 5266aa03 和 fbe89531 之间的代码写的备份没有 full。当作只有一部分文件：空数据库不并它、也不删，
  // 其余情况的处理和当时一样。
  const full = 'full' in data ? data.full : false;
  if (!isStamp(stamp) || !(base === null || isStamp(base))) {
    return null;
  }
  if (typeof full !== 'boolean' || !Array.isArray(files)) {
    return null;
  }
  const entries = parseFiles(files);
  return entries === null ? null : { stamp, base, full, files: entries };
}

function parseFiles(files: unknown[]): Map<string, string | null> | null {
  const entries = new Map<string, string | null>();
  for (const entry of files) {
    if (!Array.isArray(entry)) {
      return null;
    }
    const [name, content] = entry as unknown[];
    if (typeof name !== 'string' || !(content === null || typeof content === 'string')) {
      return null;
    }
    entries.set(name, content);
  }
  return entries;
}

export interface FoundLeftover {
  readonly key: string;
  readonly leftover: Leftover;
}

/** localStorage 读写出错（浏览器禁止存储、空间满了）时不抛错。 */
export class Leftovers {
  private readonly store: LeftoverStore | null;
  private readonly prefix: string;

  constructor(store: LeftoverStore | null, prefix: string) {
    this.store = store;
    this.prefix = prefix;
  }

  /**
   * 返回写成没有。给了 replaced（已经并进内存、这一份包含了它们内容的旧备份）时写在其中第一个键上：
   * setItem 要么换成新的要么保持旧的，空间也只按两者的差计算。写成以后删掉其余的。
   */
  save({ stamp, base, full, files }: Leftover, replaced: readonly string[] = []): boolean {
    const [key = `${this.prefix}${stamp.session}`, ...rest] = replaced;
    try {
      if (this.store === null) {
        return false;
      }
      this.store.setItem(key, JSON.stringify({ stamp, base, full, files: [...files] }));
    } catch (error) {
      console.error('离开页面时没能在 localStorage 里留存档的备份', error);
      return false;
    }
    for (const old of rest) {
      this.remove(old);
    }
    return true;
  }

  /**
   * 全部备份，只读不改。unfinished 是内容不全的那些键，由调用方决定删不删；unknown 是有没有
   * 写法认不出的备份。
   */
  read(): { found: FoundLeftover[]; unfinished: string[]; unknown: boolean } {
    const found: FoundLeftover[] = [];
    const unfinished: string[] = [];
    let unknown = false;
    try {
      const { store } = this;
      // 先列出全部键再处理。
      const keys = Array.from({ length: store?.length ?? 0 }, (_, index) => store?.key(index));
      for (const key of keys) {
        if (typeof key !== 'string' || !key.startsWith(this.prefix)) {
          continue;
        }
        const text = store?.getItem(key);
        if (typeof text !== 'string') {
          continue;
        }
        const leftover = parse(text);
        if (leftover === 'unknown') {
          unknown = true;
        } else if (leftover === 'unfinished') {
          unfinished.push(key);
        } else {
          found.push({ key, leftover });
        }
      }
    } catch (error) {
      console.error('读不了 localStorage 里的存档备份', error);
    }
    return { found, unfinished, unknown };
  }

  /** 返回删掉没有。 */
  remove(key: string): boolean {
    try {
      this.store?.removeItem(key);
      return true;
    } catch (error) {
      // 留着的话，下次它的编号已经记过，不会再写进去。
      console.error(error);
      return false;
    }
  }
}
