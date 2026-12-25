// 用 IndexedDB 存取存档文件。数据库由构造时传入，测试时换成内存里的假实现。

import { type FoundLeftover, isStamp, type Leftovers, type Stamp, verdict } from './leftovers';
import { isNewerSave, SaveNewerError, SaveOpenError } from './SaveStorage';
import type { SaveBackend, Unmerged } from './SaveStorage';

const STORE = 'files';
// 另一张表只记一项：最后一次写事务的编号，见 leftovers.ts。
const META = 'meta';
const WRITER = 'writer';
// 另存的坏文件（SaveStorage.setAside）。游戏不读也不改它们，检查版本时不看。
const SET_ASIDE = /\.damaged-\d+$/;

/**
 * 启动时读存档，打开数据库第一次最多等这么久。超时一次，下一次多等一倍，最多 MAX_LOAD_TIMEOUT_MS：
 * 机器慢时确实要很久。玩的途中重新打开不限时，等到了就接着写。
 */
export const LOAD_TIMEOUT_MS = 10_000;
export const MAX_LOAD_TIMEOUT_MS = 40_000;

// 下面几个接口只列出 IndexedDB 里用到的部分，浏览器自带的对象都对得上。
interface EventSource {
  addEventListener(type: string, listener: () => void): void;
}

interface DatabaseRequest<T> extends EventSource {
  readonly result: T;
  readonly error: Error | null;
}

interface FileCursor {
  readonly key: unknown;
  readonly value: unknown;
  continue(): void;
}

interface FileStore {
  openCursor(): DatabaseRequest<FileCursor | null>;
  get(name: string): DatabaseRequest<unknown>;
  put(value: string | Stamp, name: string): unknown;
  delete(name: string): unknown;
}

interface Transaction extends EventSource {
  readonly error: Error | null;
  objectStore(name: string): FileStore;
  commit(): void;
  abort(): void;
}

type Mode = 'readonly' | 'readwrite';

interface Database extends EventSource {
  createObjectStore(name: string): unknown;
  transaction(stores: string[], mode: Mode, options: { durability: 'strict' }): Transaction;
  close(): void;
}

export interface DatabaseFactory {
  open(name: string, version: number): DatabaseRequest<Database>;
}

function toError(error: Error | null, text: string): Error {
  return new Error(`${text}：${error?.message ?? '原因不明'}`, { cause: error });
}

// 连接已经断开时返回 null。
function begin(database: Database, mode: Mode): Transaction | null {
  try {
    // strict：真正写到磁盘才算完成。
    return database.transaction([STORE, META], mode, { durability: 'strict' });
  } catch (error) {
    if (error instanceof Error && error.name === 'InvalidStateError') {
      return null;
    }
    throw error;
  }
}

// 事务整个完成才算成功。单个请求成功以后，事务仍然可能因为空间不够而作废。
function finish(
  transaction: Transaction,
  use: (store: FileStore, meta: FileStore) => void,
): Promise<void> {
  return new Promise((resolve, reject) => {
    transaction.addEventListener('complete', () => {
      resolve();
    });
    transaction.addEventListener('abort', () => {
      reject(toError(transaction.error, '存档的事务失败'));
    });
    try {
      use(transaction.objectStore(STORE), transaction.objectStore(META));
    } catch (error) {
      // 当场抛错时事务不会自己作废，前面已经发出的改动照样会生效，所以要主动作废。
      transaction.abort();
      reject(error instanceof Error ? error : new Error(String(error)));
    }
  });
}

function newerError(): SaveNewerError {
  return new SaveNewerError('存档是比现在的游戏新的版本写的。');
}

// 有一个文件是新版本写的就算。
function anyNewer(files: Iterable<readonly [string, string | null]>): boolean {
  for (const [name, text] of files) {
    if (!SET_ASIDE.test(name) && text !== null && isNewerSave(text)) {
      return true;
    }
  }
  return false;
}

function apply(store: FileStore, changes: ReadonlyMap<string, string | null>): void {
  for (const [name, text] of changes) {
    if (text === null) {
      store.delete(name);
    } else {
      store.put(text, name);
    }
  }
}

export class IndexedDbBackend implements SaveBackend {
  private readonly factory: DatabaseFactory;
  private readonly name: string;
  private database: Database | null = null;
  // 数据库是新建的，里面还什么都没有。读入以后又变成真，说明存档在玩的途中被清掉了。
  private empty = false;
  private limit = LOAD_TIMEOUT_MS;
  private readonly leftovers: Leftovers;
  private readonly session: string;
  private writes = 0;
  // 读入时数据库里记着的编号。
  private base: Stamp | null = null;
  // 最后一次确认写成的事务记下的编号，还没写成过时和 base 相同。
  private written: Stamp | null = null;
  // 页面离开过。以后只读不写。
  private sealed = false;
  // 浏览器断开了连接，或者别处要删数据库，之后还没有写成功过。库可能已经不在了。
  private disconnected = false;
  // 连接这样断过几次。
  private losses = 0;
  // 没能并进数据库、只并进了内存的备份。
  private absorbed: string[] = [];
  private pending: Unmerged | null = null;

  private readonly hidden: () => boolean;

  // session 每次页面运行都不同。hidden 返回页面现在是不是隐藏着。
  constructor(
    factory: DatabaseFactory,
    name: string,
    leftovers: Leftovers,
    session: string,
    hidden: () => boolean = () => false,
  ) {
    this.hidden = hidden;
    this.factory = factory;
    this.name = name;
    this.leftovers = leftovers;
    this.session = session;
  }

  // 数据库或者 localStorage 备份里有新版本写的文件时抛 SaveNewerError，什么都不改，以后也不写。
  // 检查排在并备份以前：并备份会写数据库、删备份。
  async loadAll(): Promise<ReadonlyMap<string, string>> {
    let database = await this.connectInTime();
    let { files, writer } = await this.readAll(database);
    // 备份只读这一次，查过的和并进去的是同一份。
    const { found, unfinished, unknown } = this.leftovers.read();
    if (unknown || found.some(({ leftover }) => anyNewer(leftover.files))) {
      this.sealed = true;
      this.forget(database);
      database.close();
      throw newerError();
    }
    // 确认没有新版本的内容以后才清理不完整的备份。
    for (const key of unfinished) {
      console.error(`存档的备份不完整，删掉：${key}`);
      this.leftovers.remove(key);
    }
    // 把离开页面时留的备份并进去，有备份时重新读一遍。
    let failure: Error | null = null;
    let changed = false;
    try {
      changed = await this.merge(database, found);
    } catch (error) {
      // 例如空间不够。不能因此进不了游戏：下面照常读，备份并进内存。
      console.error('存档的备份没能并进数据库', error);
      failure = error instanceof Error ? error : new Error(String(error));
      database = await this.connectInTime();
    }
    if (changed || failure !== null) {
      ({ files, writer } = await this.readAll(database));
    }
    this.base = isStamp(writer) ? writer : null;
    this.written = this.base;
    this.absorbed = [];
    this.pending = failure === null ? null : this.absorb(files, failure, found);
    this.disconnected = false;
    this.empty = false;
    this.limit = LOAD_TIMEOUT_MS;
    return files;
  }

  // 读出全部文件和记着的编号。有新版本写的文件时抛 SaveNewerError。
  private async readAll(
    database: Database,
  ): Promise<{ files: Map<string, string>; writer: unknown }> {
    const files = new Map<string, string>();
    let writer: unknown;
    await this.bounded(database, 'readonly', async (transaction) => {
      const invalid: unknown[] = [];
      await finish(transaction, (store, meta) => {
        const stamp = meta.get(WRITER);
        stamp.addEventListener('success', () => {
          writer = stamp.result;
        });
        const request = store.openCursor();
        request.addEventListener('success', () => {
          const cursor = request.result;
          if (cursor !== null) {
            const { key: name, value: text } = cursor;
            if (typeof name !== 'string' || typeof text !== 'string') {
              // 不在这里抛错：浏览器只会说事件回调里有没接住的错误，原来的说明传不出去。
              invalid.push(name);
            } else {
              files.set(name, text);
            }
            cursor.continue();
          }
        });
      });
      // 排在下面的检查前面：新版本可能正是改了存法。
      if (anyNewer(files)) {
        this.sealed = true;
        throw newerError();
      }
      if (invalid.length > 0) {
        throw new TypeError('存档的数据库里有不是文本的内容。');
      }
    });
    return { files, writer };
  }

  /** 读入时只并进了内存、还要写进数据库的文件名，和当时没写进去的原因。只返回一次。 */
  unmerged(): Unmerged | null {
    const { pending } = this;
    this.pending = null;
    return pending;
  }

  private absorb(
    files: Map<string, string>,
    error: Error,
    found: readonly FoundLeftover[],
  ): Unmerged | null {
    const empty = files.size === 0;
    let current = this.base;
    const names = new Set<string>();
    for (const { key, leftover } of found) {
      if (verdict(leftover, current, empty) !== 'apply') {
        // 对照数据库本身也用不上的当场删掉，不然库单独丢失以后会并进这份旧内容。
        // 只是因为前面并了另一份才用不上的留着：那一份还没写进数据库。
        if (verdict(leftover, this.base, empty) === 'drop') {
          this.leftovers.remove(key);
        }
        continue;
      }
      for (const [name, text] of leftover.files) {
        names.add(name);
        if (text === null) {
          files.delete(name);
        } else {
          files.set(name, text);
        }
      }
      current = leftover.stamp;
      this.absorbed.push(key);
    }
    return names.size === 0 ? null : { names: [...names], error };
  }

  private connectInTime(): Promise<Database> {
    // 浏览器可能一直不回事件，例如别处要删这个数据库、还没删完。
    const connecting = this.connect();
    return this.inTime(connecting, () => {
      // 打开的请求不能取消，迟到的连接没有人用，关掉。
      void connecting.then(
        (late) => {
          this.forget(late);
          late.close();
        },
        () => {},
      );
    });
  }

  // 并进数据库的事务成功以后才删备份。中间页面没了的话，下次再读到它，编号已经记过，只删不并。
  // 返回有没有备份要处理。
  private async merge(database: Database, found: readonly FoundLeftover[]): Promise<boolean> {
    if (found.length === 0) {
      return false;
    }
    const done: string[] = [];
    await this.bounded(database, 'readwrite', (transaction) =>
      finish(transaction, (store, meta) => {
        const writer = meta.get(WRITER);
        writer.addEventListener('success', () => {
          // 只看有没有第一项，知道库里有没有文件。
          const first = store.openCursor();
          first.addEventListener('success', () => {
            const empty = first.result === null;
            let current = isStamp(writer.result) ? writer.result : null;
            for (const { key, leftover } of found) {
              const decision = verdict(leftover, current, empty);
              if (decision === 'apply') {
                apply(store, leftover.files);
                current = leftover.stamp;
                meta.put(current, WRITER);
              }
              if (decision !== 'keep') {
                done.push(key);
              }
            }
            transaction.commit();
          });
        });
      }),
    );
    for (const key of done) {
      this.leftovers.remove(key);
    }
    return true;
  }

  // 启动时的一个事务。可能一直没有结果，超时就作废并关掉连接，之后读到的内容丢掉，不能当成没有存档。
  private async bounded(
    database: Database,
    mode: Mode,
    run: (transaction: Transaction) => Promise<void>,
  ): Promise<void> {
    let current: Transaction | null = null;
    let late = false;
    const work = this.transaction(mode, async (transaction) => {
      // 超时以后才轮到这里：上面那个连接断了，重新打开的这一个很久才有结果。抛错让它关掉。
      if (late) {
        throw new Error('读存档已经超时。');
      }
      current = transaction;
      await run(transaction);
    });
    await this.inTime(work, () => {
      late = true;
      // 只关连接的话，事务要等它自己结束；一直不结束时，后面的写事务都排在它后面。
      try {
        current?.abort();
      } catch {
        // 事务正在提交或刚结束时 abort 会抛 InvalidStateError。后面的关连接和报错照样要做。
      }
      this.forget(database);
      database.close();
    });
  }

  // work 过了时限还没有结果就调用 onTimeout 并抛错，之后的结果丢掉。
  private inTime<T>(work: Promise<T>, onTimeout: () => void): Promise<T> {
    const limit = this.limit;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.limit = Math.min(limit * 2, MAX_LOAD_TIMEOUT_MS);
        onTimeout();
        reject(new SaveOpenError(`读存档的数据库 ${limit / 1000} 秒没有结果。`));
      }, limit);
      void work.then(resolve, reject).finally(() => {
        clearTimeout(timer);
      });
    });
  }

  async commit(
    changes: ReadonlyMap<string, string | null>,
    everything: () => ReadonlyMap<string, string>,
  ): Promise<void> {
    const stamp = this.nextStamp();
    let { losses } = this;
    await this.transaction('readwrite', (transaction) => {
      // 发现旧连接断了、换了新连接时，从这里数起，这次写成就算连上了。
      ({ losses } = this);
      const files = (): ReadonlyMap<string, string | null> => (this.empty ? everything() : changes);
      // 页面隐藏以后等回调的那一步可能一直轮不到，当场发完请求。连接没断过时，独占锁一直在本页面
      // 手里，别的标签页写不了数据库，和 leave 不检查是一个道理。
      if (this.hidden() && !this.disconnected) {
        return this.write(transaction, stamp, files());
      }
      return this.checkedWrite(transaction, stamp, files);
    });
    // 事务没有成功时不能改，下一次还要写全部文件。
    this.empty = false;
    // 写到一半别处要删数据库时，这次仍然写成，写完库就删掉了，不能算连上了。
    if (this.losses === losses) {
      this.disconnected = false;
    }
    this.written = stamp;
    // 每次写都带上全部没写成的文件，所以并进内存的旧备份这时已经在数据库里了。
    // 离开以后不能删：这些键上是离开时写的新备份。
    if (!this.sealed) {
      // 删不掉的接着记着，离开时新备份写在它的键上，不会并存两份全部文件的备份。
      this.absorbed = this.absorbed.filter((key) => !this.leftovers.remove(key));
    }
  }

  // 整个过程不能等待：这是在 pagehide 里调用的，返回以后页面可能不再执行。
  leave(
    changes: ReadonlyMap<string, string | null>,
    everything: () => ReadonlyMap<string, string>,
  ): void {
    if (this.sealed) {
      return;
    }
    this.sealed = true;
    if (changes.size === 0 && !this.disconnected && !this.empty) {
      return;
    }
    // 连接没开着时开不出事务，只能靠备份：打开数据库要等。断过、还没写成功过时也只留备份：
    // 这时数据库里可能是别处写的内容，这里等不了回调去查，下次打开时查过版本再按编号决定并不并。
    let transaction: Transaction | null = null;
    try {
      transaction =
        this.database === null || this.disconnected ? null : begin(this.database, 'readwrite');
    } catch (error) {
      console.error(error);
    }
    // 库可能是空的、或者连不上时写全部文件。changes 里的 null 是还没写成的删除，要带上。
    const all = everything();
    const whole = this.empty || this.disconnected || transaction === null;
    const files = whole ? new Map<string, string | null>([...all, ...changes]) : changes;
    if (files.size === 0) {
      return;
    }
    const stamp = this.nextStamp();
    // 先留备份：下面的事务在 WebKit 里会丢。
    this.keep(stamp, all, files, changes);
    if (transaction !== null) {
      this.write(transaction, stamp, files).catch((error: unknown) => {
        console.error(error);
      });
    }
  }

  // 全部文件放不进 localStorage 时，退回只留改过的。
  private keep(
    stamp: Stamp,
    all: ReadonlyMap<string, string>,
    files: ReadonlyMap<string, string | null>,
    changes: ReadonlyMap<string, string | null>,
  ): void {
    const save = (kept: ReadonlyMap<string, string | null>): boolean => {
      const full = [...all.keys()].every((name) => kept.has(name));
      // 只有一部分文件的备份，只能叠在它改动以前的那个内容上，所以记最后写成的编号。
      const base = full ? this.base : this.written;
      return this.leftovers.save({ stamp, base, full, files: kept }, this.absorbed);
    };
    if (!save(files) && files.size > changes.size && changes.size > 0) {
      save(changes);
    }
  }

  private nextStamp(): Stamp {
    this.writes += 1;
    return { session: this.session, seq: this.writes };
  }

  private write(
    transaction: Transaction,
    stamp: Stamp,
    changes: ReadonlyMap<string, string | null>,
  ): Promise<void> {
    return finish(transaction, (store, meta) => {
      apply(store, changes);
      meta.put(stamp, WRITER);
      // 不等浏览器发现没有后续请求再提交：切到后台时，那一步可能一直轮不到。
      transaction.commit();
    });
  }

  // 页面开着时的写事务。记着的编号不是本页面认得的，说明别处写过：在同一个事务里读一遍全部
  // 文件，有新版本写的就整个作废，以后也不写。正常情况下独占锁让别的标签页写不了。
  // leave 和页面隐藏时的写入不用它：要当场把写请求全部发出，不能等回调，见调用处。
  private async checkedWrite(
    transaction: Transaction,
    stamp: Stamp,
    changes: () => ReadonlyMap<string, string | null>,
  ): Promise<void> {
    // 回调里记下、等事务作废以后要抛的错误。
    const refused: { error?: Error } = {};
    try {
      await finish(transaction, (store, meta) => {
        const write = (): void => {
          // 回调里抛的错误传不到 finish，要自己记下并作废事务。
          try {
            apply(store, changes());
            meta.put(stamp, WRITER);
            transaction.commit();
          } catch (error) {
            refused.error = error instanceof Error ? error : new Error(String(error));
            transaction.abort();
          }
        };
        const writer = meta.get(WRITER);
        writer.addEventListener('success', () => {
          if (this.wroteLast(writer.result)) {
            write();
            return;
          }
          const request = store.openCursor();
          request.addEventListener('success', () => {
            const cursor = request.result;
            if (cursor === null) {
              write();
              return;
            }
            const { key: name, value: text } = cursor;
            if (typeof name === 'string' && typeof text === 'string' && anyNewer([[name, text]])) {
              this.sealed = true;
              refused.error = newerError();
              transaction.abort();
              return;
            }
            cursor.continue();
          });
        });
      });
    } catch (error) {
      throw refused.error ?? error;
    }
  }

  // 数据库里记着的编号是不是本页面读入时的那个，或者本页面自己写的。
  private wroteLast(writer: unknown): boolean {
    if (!isStamp(writer)) {
      return writer === undefined && this.base === null;
    }
    const { base } = this;
    return (
      writer.session === this.session ||
      (writer.session === base?.session && writer.seq === base.seq)
    );
  }

  private async transaction(
    mode: Mode,
    run: (transaction: Transaction) => Promise<void>,
  ): Promise<void> {
    let database = await this.connect();
    try {
      this.refuseAfterLeave(mode);
      let transaction = begin(database, mode);
      if (transaction === null) {
        this.lose(database);
        database = await this.connect();
        this.refuseAfterLeave(mode);
        transaction = begin(database, mode);
      }
      if (transaction === null) {
        throw new Error('存档的数据库刚打开就断开了。');
      }
      // 从 begin 到发出请求之间不能有 await，否则事务可能已经自己结束。
      await run(transaction);
    } catch (error) {
      // 出错以后不再用这个连接，下一次重新打开。
      this.forget(database);
      database.close();
      throw error;
    }
  }

  // 紧接在开事务以前调用，中间不能有 await。排着队的、正在重新打开数据库的写入都在这里拦下。
  private refuseAfterLeave(mode: Mode): void {
    if (this.sealed && mode === 'readwrite') {
      throw new Error('页面已经离开过，不再写存档。');
    }
  }

  private async connect(): Promise<Database> {
    if (this.database === null) {
      const database = await this.open();
      this.database = database;
      // 浏览器自己断开连接时才有这个事件，例如用户清掉了网站数据。
      database.addEventListener('close', () => {
        this.lose(database);
      });
      // 别的页面或脚本要删掉这个数据库时发这个事件。这个连接不关，删除就一直等着，之后的打开
      // 也排在它后面。关掉以后，下一次写和 close 事件之后一样：重新打开，库是新建的就写回全部文件。
      database.addEventListener('versionchange', () => {
        this.lose(database);
        database.close();
      });
    }
    return this.database;
  }

  // 不是自己关的连接断了。
  private lose(database: Database): void {
    if (this.database === database) {
      this.disconnected = true;
      this.losses += 1;
    }
    this.forget(database);
  }

  private forget(database: Database): void {
    if (this.database === database) {
      this.database = null;
    }
  }

  private open(): Promise<Database> {
    return new Promise((resolve, reject) => {
      const request = this.factory.open(this.name, 1);
      request.addEventListener('upgradeneeded', () => {
        this.empty = true;
        request.result.createObjectStore(STORE);
        request.result.createObjectStore(META);
      });
      request.addEventListener('success', () => {
        resolve(request.result);
      });
      request.addEventListener('error', () => {
        // 数据库的版本比这里要的大：新版本的代码改过数据库的结构。
        if (request.error?.name === 'VersionError') {
          this.sealed = true;
          reject(newerError());
          return;
        }
        reject(
          new SaveOpenError(toError(request.error, '打不开存档的数据库').message, {
            cause: request.error,
          }),
        );
      });
    });
  }
}
