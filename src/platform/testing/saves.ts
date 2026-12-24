// SaveOpener.test.ts 用的假数据库和假锁。新写的。

import type { DatabaseFactory } from '../IndexedDbBackend';
import type { LockRequester } from '../save-lock';

// 内存里的假数据库，只照 IndexedDB 的规则做用得到的部分：
// 事件都在以后才发出；事务里的改动先记着，完成时才一起生效，作废时全部丢掉。
class Events {
  private readonly listeners = new Map<string, (() => void)[]>();

  addEventListener(type: string, listener: () => void): void {
    this.listeners.set(type, [...(this.listeners.get(type) ?? []), listener]);
  }

  emit(type: string): void {
    for (const listener of this.listeners.get(type) ?? []) {
      listener();
    }
  }
}

class FakeRequest<T> extends Events {
  error: Error | null = null;
  readonly result: T;

  constructor(result: T) {
    super();
    this.result = result;
  }
}

type Row = readonly [key: unknown, value: unknown];

class FakeTransaction extends Events {
  error: Error | null = null;
  // 完成或者作废时结束。
  private readonly ending = Promise.withResolvers<undefined>();
  readonly ended = this.ending.promise;
  committed = false;
  aborted = false;
  private state: 'open' | 'done' = 'open';
  // 发出过读请求。这样的事务在请求有结果以前不会自己完成。
  private reading = false;
  private readonly server: FakeServer;
  private readonly mode: string;
  private readonly draft: Map<unknown, unknown>;
  private readonly changes: (() => void)[] = [];

  constructor(server: FakeServer, mode: string) {
    super();
    this.server = server;
    this.mode = mode;
    this.draft = new Map(server.rows);
  }

  objectStore(table: string): {
    openCursor: () => FakeRequest<{ key: unknown; value: unknown; continue: () => void } | null>;
    get: (key: string) => FakeRequest<unknown>;
    put: (value: unknown, name: string) => void;
    delete: (name: string) => void;
  } {
    // 没有主动提交的写事务，发现没有后续请求以后自己完成，比主动提交晚一些。
    if (this.mode === 'readwrite') {
      setTimeout(() => {
        if (!this.committed && !this.reading) {
          this.complete();
        }
      }, 5);
    }
    return {
      openCursor: () => this.openCursor(),
      get: (key) => {
        this.reading = true;
        const request = new FakeRequest<unknown>(this.server.meta.get(key));
        setTimeout(() => {
          request.emit('success');
        }, 0);
        return request;
      },
      put: (value, name) => {
        if (this.server.putError?.name === name) {
          throw this.server.putError.error;
        }
        this.changes.push(() => {
          (table === 'meta' ? this.server.meta : this.server.rows).set(name, value);
        });
      },
      delete: (name) => {
        this.changes.push(() => {
          this.server.rows.delete(name);
        });
      },
    };
  }

  commit(): void {
    this.committed = true;
    // 页面离开时发起的写入没有下文。
    if (this.server.loseWrites && this.mode === 'readwrite') {
      return;
    }
    setTimeout(() => {
      if (this.server.commitError !== null) {
        this.error = this.server.commitError;
        this.abort();
      } else {
        this.complete();
      }
    }, 0);
  }

  abort(): void {
    if (this.server.abortError !== null) {
      throw this.server.abortError;
    }
    if (this.state === 'open') {
      this.state = 'done';
      this.aborted = true;
      this.ending.resolve(undefined);
      setTimeout(() => {
        this.emit('abort');
      }, 0);
    }
  }

  private complete(): void {
    if (this.state === 'open') {
      this.state = 'done';
      for (const change of this.changes) {
        change();
      }
      this.ending.resolve(undefined);
      this.emit('complete');
    }
  }

  private openCursor(): FakeRequest<{
    key: unknown;
    value: unknown;
    continue: () => void;
  } | null> {
    this.reading = true;
    const rows: Row[] = [...this.draft];
    let index = 0;
    // 回调里有没有要求读下一项。没有要求时，事务自己完成。
    let continues = 0;
    class CursorRequest extends Events {
      error = null;
      get result(): { key: unknown; value: unknown; continue: () => void } | null {
        const row = rows[index];
        return row === undefined
          ? null
          : {
              key: row[0],
              value: row[1],
              continue: () => {
                continues += 1;
                index += 1;
                setTimeout(step, 0);
              },
            };
      }
    }
    const request = new CursorRequest();
    const step = (): void => {
      const before = continues;
      try {
        request.emit('success');
      } catch {
        // 浏览器不把回调里抛的错误交给事务，只给一个笼统的 AbortError。
        this.error = new DOMException('Uncaught exception in event handler.', 'AbortError');
        this.abort();
        return;
      }
      // 已经主动提交的，等提交的结果。
      if (continues === before && !this.committed) {
        this.complete();
      }
    };
    setTimeout(step, this.server.readDelay);
    return request;
  }
}

class FakeDatabase extends Events {
  closed = false;
  private readonly server: FakeServer;

  constructor(server: FakeServer) {
    super();
    this.server = server;
  }

  createObjectStore(): void {
    this.server.exists = true;
    this.server.rows = new Map();
    this.server.meta = new Map();
  }

  transaction(_stores: string[], mode: string): FakeTransaction {
    if (this.server.transactionError !== null) {
      throw this.server.transactionError;
    }
    if (this.closed) {
      throw new DOMException('The database connection is closing.', 'InvalidStateError');
    }
    const transaction = new FakeTransaction(this.server, mode);
    this.server.transactions.push(transaction);
    return transaction;
  }

  close(): void {
    this.closed = true;
  }
}

export class FakeServer implements DatabaseFactory {
  exists = false;
  rows = new Map<unknown, unknown>();
  meta = new Map<unknown, unknown>();
  // 写事务提交以后一直没有结果、也不生效。
  loseWrites = false;
  openError: Error | null = null;
  transactionError: Error | null = null;
  commitError: Error | null = null;
  /** 不是 null 时，作废事务抛它：浏览器在事务正在提交或刚结束时这样做 */
  abortError: Error | null = null;
  putError: { name: string; error: Error } | null = null;
  // 打开以后马上断开，模拟一直连不上。
  closeOnOpen = false;
  // 打开的请求过这么久才有结果。
  openDelay = 0;
  // 排在前面的几次打开各用这里的时间。
  readonly openDelays: number[] = [];
  // 读全部文件过这么久才开始有结果。
  readDelay = 0;
  readonly connections: FakeDatabase[] = [];
  readonly transactions: FakeTransaction[] = [];

  open(): FakeRequest<FakeDatabase> {
    const database = new FakeDatabase(this);
    const request = new FakeRequest(database);
    setTimeout(() => {
      if (this.openError !== null) {
        request.error = this.openError;
        request.emit('error');
        return;
      }
      if (!this.exists) {
        request.emit('upgradeneeded');
      }
      this.connections.push(database);
      database.closed = this.closeOnOpen;
      request.emit('success');
    }, this.openDelays.shift() ?? this.openDelay);
    return request;
  }

  // 别的页面要删掉数据库：先通知开着的连接，全都关了、进行中的事务也结束了才删。
  // 有连接不关时返回 false。
  async deleteDatabase(): Promise<boolean> {
    for (const database of this.connections) {
      if (!database.closed) {
        database.emit('versionchange');
      }
    }
    if (this.connections.some(({ closed }) => !closed)) {
      return false;
    }
    await Promise.all(this.transactions.map(({ ended }) => ended));
    this.exists = false;
    this.rows = new Map();
    this.meta = new Map();
    return true;
  }

  // 浏览器断开连接。notify 是假时不发事件，只有下一次开事务时才会发现。
  disconnect(notify: boolean): void {
    const database = this.connections.at(-1);
    if (database !== undefined) {
      database.closed = true;
      if (notify) {
        database.emit('close');
      }
    }
  }
}

export class FakeLocks implements LockRequester {
  taken = false;
  requests = 0;
  released = 0;

  async request(
    _name: string,
    _options: { ifAvailable: true },
    callback: (lock: object | null) => Promise<void> | undefined,
  ): Promise<void> {
    this.requests += 1;
    await callback(this.taken ? null : {});
    this.released += 1;
  }
}
