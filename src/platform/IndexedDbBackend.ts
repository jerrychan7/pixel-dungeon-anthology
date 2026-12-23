// 用 IndexedDB 存取存档文件。数据库由构造时传入，测试时换成内存里的假实现。

import { SaveOpenError, type SaveBackend } from './SaveStorage';

const STORE = 'files';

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
  put(text: string, name: string): unknown;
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
  transaction(store: string, mode: Mode, options: { durability: 'strict' }): Transaction;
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
    return database.transaction(STORE, mode, { durability: 'strict' });
  } catch (error) {
    if (error instanceof Error && error.name === 'InvalidStateError') {
      return null;
    }
    throw error;
  }
}

// 事务整个完成才算成功。单个请求成功以后，事务仍然可能因为空间不够而作废。
function finish(transaction: Transaction, use: (store: FileStore) => void): Promise<void> {
  return new Promise((resolve, reject) => {
    transaction.addEventListener('complete', () => {
      resolve();
    });
    transaction.addEventListener('abort', () => {
      reject(toError(transaction.error, '存档的事务失败'));
    });
    try {
      use(transaction.objectStore(STORE));
    } catch (error) {
      // 当场抛错时事务不会自己作废，前面已经发出的改动照样会生效，所以要主动作废。
      transaction.abort();
      reject(error instanceof Error ? error : new Error(String(error)));
    }
  });
}

export class IndexedDbBackend implements SaveBackend {
  private readonly factory: DatabaseFactory;
  private readonly name: string;
  private database: Database | null = null;
  // 数据库是新建的，里面还什么都没有。读入以后又变成真，说明存档在玩的途中被清掉了。
  private empty = false;
  private limit = LOAD_TIMEOUT_MS;

  constructor(factory: DatabaseFactory, name: string) {
    this.factory = factory;
    this.name = name;
  }

  async loadAll(): Promise<ReadonlyMap<string, string>> {
    const files = new Map<string, string>();
    // 浏览器可能一直不回事件，例如别处要删这个数据库、还没删完。
    const connecting = this.connect();
    const database = await this.inTime(connecting, () => {
      // 打开的请求不能取消，迟到的连接没有人用，关掉。
      void connecting.then(
        (late) => {
          this.forget(late);
          late.close();
        },
        () => {},
      );
    });
    let current: Transaction | null = null;
    let late = false;
    const reading = this.transaction('readonly', async (transaction) => {
      // 超时以后才轮到这里：上面那个连接断了，重新打开的这一个很久才有结果。抛错让它关掉。
      if (late) {
        throw new Error('读存档已经超时。');
      }
      current = transaction;
      const invalid: unknown[] = [];
      await finish(transaction, (store) => {
        const request = store.openCursor();
        request.addEventListener('success', () => {
          const cursor = request.result;
          if (cursor !== null) {
            const { key: name, value: text } = cursor;
            if (typeof name !== 'string' || typeof text !== 'string') {
              // 不在这里抛错：浏览器只会说事件回调里有没接住的错误，原来的说明传不出去。
              invalid.push(name);
              return;
            }
            files.set(name, text);
            cursor.continue();
          }
        });
      });
      if (invalid.length > 0) {
        throw new TypeError('存档的数据库里有不是文本的内容。');
      }
    });
    // 读全部文件也可能一直没有结果。超时以后读到的内容丢掉，不能当成没有存档。
    await this.inTime(reading, () => {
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
    this.empty = false;
    this.limit = LOAD_TIMEOUT_MS;
    return files;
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
    await this.transaction('readwrite', (transaction) => {
      return finish(transaction, (store) => {
        for (const [name, text] of this.empty ? everything() : changes) {
          if (text === null) {
            store.delete(name);
          } else {
            store.put(text, name);
          }
        }
        // 不等浏览器发现没有后续请求再提交：切到后台时，那一步可能一直轮不到。
        transaction.commit();
      });
    });
    // 事务没有成功时不能改，下一次还要写全部文件。
    this.empty = false;
  }

  private async transaction(
    mode: Mode,
    run: (transaction: Transaction) => Promise<void>,
  ): Promise<void> {
    let database = await this.connect();
    try {
      let transaction = begin(database, mode);
      if (transaction === null) {
        this.forget(database);
        database = await this.connect();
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

  private async connect(): Promise<Database> {
    if (this.database === null) {
      const database = await this.open();
      this.database = database;
      // 浏览器自己断开连接时才有这个事件，例如用户清掉了网站数据。
      database.addEventListener('close', () => {
        this.forget(database);
      });
      // 别的页面或脚本要删掉这个数据库时发这个事件。这个连接不关，删除就一直等着，之后的打开
      // 也排在它后面。关掉以后，下一次写和 close 事件之后一样：重新打开，库是新建的就写回全部文件。
      database.addEventListener('versionchange', () => {
        this.forget(database);
        database.close();
      });
    }
    return this.database;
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
      });
      request.addEventListener('success', () => {
        resolve(request.result);
      });
      request.addEventListener('error', () => {
        reject(
          new SaveOpenError(toError(request.error, '打不开存档的数据库').message, {
            cause: request.error,
          }),
        );
      });
    });
  }
}
