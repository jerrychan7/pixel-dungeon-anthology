import { afterEach, expect, test, vi } from 'vitest';
import { Bundle } from './Bundle';
import {
  type DatabaseFactory,
  IndexedDbBackend,
  LOAD_TIMEOUT_MS,
  MAX_LOAD_TIMEOUT_MS,
} from './IndexedDbBackend';
import { Leftovers, type LeftoverStore } from './leftovers';
import { SaveOpener, UnsupportedBrowserError } from './SaveOpener';
import type { LockRequester } from './save-lock';
import { isOutOfSpace, SaveOpenError, type SaveStorage } from './SaveStorage';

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

class FakeServer implements DatabaseFactory {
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

class FakeLocks implements LockRequester {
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

interface Setup {
  server: FakeServer;
  locks: FakeLocks;
  opened: SaveStorage[];
  opener: SaveOpener;
}

function setUp(files: Record<string, unknown> | null = null): Setup {
  const server = new FakeServer();
  if (files !== null) {
    server.exists = true;
    server.rows = new Map(Object.entries(files));
  }
  const locks = new FakeLocks();
  const opened: SaveStorage[] = [];
  const opener = new SaveOpener({
    game: 'original',
    localStorage: null,
    locks,
    indexedDB: server,
    onOpened: (saves) => opened.push(saves),
  });
  return { server, locks, opened, opener };
}

async function openSaves(opener: SaveOpener): Promise<SaveStorage> {
  const saves = await opener.open();
  if (saves === null) {
    throw new Error('没有拿到锁');
  }
  return saves;
}

function bundleOf(value: number): Bundle {
  const bundle = new Bundle();
  bundle.put('value', value);
  return bundle;
}

function textOf(value: number): string {
  return Bundle.write(bundleOf(value));
}

test('读入已有的文件', async () => {
  const { opener } = setUp({ a: textOf(1), b: textOf(2) });
  const saves = await openSaves(opener);
  expect(saves.read('a')?.getInt('value')).toBe(1);
  expect(saves.read('b')?.getInt('value')).toBe(2);
});

test('同时打开两次、打开以后再打开，都得到同一个，只申请一次锁', async () => {
  const { opener, locks, opened, server } = setUp();
  const [first, second] = await Promise.all([opener.open(), opener.open()]);
  expect(first).not.toBeNull();
  expect(second).toBe(first);
  expect(await opener.open()).toBe(first);
  expect(locks.requests).toBe(1);
  expect(opened).toEqual([first]);
  expect(server.connections).toHaveLength(1);
});

test('读入失败时抛错，马上重试能成功，不重新申请锁', async () => {
  const { opener, locks, opened, server } = setUp({ a: textOf(1) });
  server.openError = new Error('磁盘坏了');
  await expect(opener.open()).rejects.toThrow('打不开存档的数据库：磁盘坏了');
  expect(opened).toEqual([]);
  server.openError = null;
  const saves = await openSaves(opener);
  expect(saves.read('a')?.getInt('value')).toBe(1);
  expect(locks.requests).toBe(1);
  expect(opened).toHaveLength(1);
});

test('没拿到锁时返回 null，不碰数据库，以后可以再申请', async () => {
  const { opener, locks, server } = setUp();
  locks.taken = true;
  expect(await opener.open()).toBeNull();
  expect(server.connections).toHaveLength(0);
  locks.taken = false;
  expect(await opener.open()).not.toBeNull();
  expect(locks.requests).toBe(2);
});

test('浏览器缺少接口时抛单独的错误，写明局域网的 http 地址也会这样', async () => {
  const server = new FakeServer();
  const locks = new FakeLocks();
  const onOpened = (): void => {};
  const shared = { game: 'original', localStorage: null, onOpened };
  const noLocks = new SaveOpener({ ...shared, locks: undefined, indexedDB: server }).open();
  await expect(noLocks).rejects.toBeInstanceOf(UnsupportedBrowserError);
  await expect(noLocks).rejects.toThrow('局域网');
  const noDatabase = new SaveOpener({ ...shared, locks, indexedDB: undefined }).open();
  await expect(noDatabase).rejects.toBeInstanceOf(UnsupportedBrowserError);
  expect(locks.requests).toBe(0);
});

test('数据库里有不是文本的内容时读入失败，错误写明原因，连接关掉', async () => {
  const { opener, server } = setUp({ a: textOf(1), b: 5, c: textOf(2) });
  await expect(opener.open()).rejects.toThrow('不是文本');
  expect(server.connections[0]?.closed).toBe(true);
});

test('写和删都进数据库，写完主动提交', async () => {
  const { opener, server } = setUp({ old: textOf(0) });
  const saves = await openSaves(opener);
  expect(server.transactions[0]?.committed).toBe(false);
  saves.write('a', bundleOf(1));
  saves.delete('old');
  await saves.flush();
  expect(server.rows).toEqual(new Map([['a', textOf(1)]]));
  expect(server.transactions).toHaveLength(2);
  expect(server.transactions[1]?.committed).toBe(true);
  expect(server.connections).toHaveLength(1);
});

test.each([true, false])('空闲时断开，下一次写就成功；断开时有没有事件：%s', async (notify) => {
  const { opener, server } = setUp({ old: textOf(0) });
  const saves = await openSaves(opener);
  const failures: unknown[] = [];
  saves.failure.add({ onSignal: (error) => failures.push(error) });
  server.disconnect(notify);
  saves.write('a', bundleOf(1));
  await saves.flush();
  expect(server.rows.get('a')).toBe(textOf(1));
  expect(failures).toEqual([]);
  expect(server.connections).toHaveLength(2);
});

test('断开以后收到事件就不再用旧连接', async () => {
  const { opener, server } = setUp();
  const saves = await openSaves(opener);
  const old = server.connections[0];
  server.disconnect(true);
  // 就算旧连接还能用，也要重新打开。
  if (old !== undefined) {
    old.closed = false;
  }
  saves.write('a', bundleOf(1));
  await saves.flush();
  expect(server.connections).toHaveLength(2);
  // 旧连接的事件来晚了，不影响新连接。
  old?.emit('close');
  saves.write('a', bundleOf(2));
  await saves.flush();
  expect(server.connections).toHaveLength(2);
});

test('只重新打开一次，还是断开就算失败', async () => {
  const { opener, server } = setUp({});
  const saves = await openSaves(opener);
  server.disconnect(true);
  server.closeOnOpen = true;
  saves.write('a', bundleOf(1));
  await expect(saves.flush()).rejects.toThrow('刚打开就断开');
  expect(server.connections).toHaveLength(3);
});

test('开事务时的别的错误不重试', async () => {
  const { opener, server } = setUp({});
  const saves = await openSaves(opener);
  server.transactionError = new DOMException('没有这个表', 'NotFoundError');
  saves.write('a', bundleOf(1));
  await expect(saves.flush()).rejects.toThrow('没有这个表');
  expect(server.connections).toHaveLength(1);
});

test('事务最后作废时算失败，换一个连接重试能成功', async () => {
  const { opener, server } = setUp({ a: textOf(0) });
  const saves = await openSaves(opener);
  server.commitError = new Error('空间不够');
  saves.write('a', bundleOf(1));
  await expect(saves.flush()).rejects.toThrow('存档的事务失败：空间不够');
  expect(server.rows.get('a')).toBe(textOf(0));
  expect(server.connections[0]?.closed).toBe(true);

  server.commitError = null;
  await saves.flush();
  expect(server.rows.get('a')).toBe(textOf(1));
  expect(server.connections).toHaveLength(2);
});

test('发请求途中抛错时整个事务作废，前面的 put 不生效', async () => {
  const { opener, server } = setUp({ a: textOf(0) });
  const saves = await openSaves(opener);
  server.putError = { name: 'b', error: new Error('放不进去') };
  saves.write('a', bundleOf(1));
  saves.write('b', bundleOf(2));
  await expect(saves.flush()).rejects.toThrow('放不进去');
  // 等到没有作废的事务也该自己完成了，再看数据库。
  await new Promise((resolve) => {
    setTimeout(resolve, 30);
  });
  expect(server.rows).toEqual(new Map([['a', textOf(0)]]));
  server.putError = null;
  await saves.flush();
  expect(server.rows.size).toBe(2);
});

test('玩的途中数据库被清掉，下一次写把内存里的全部文件一起写回去；失败了下次仍然写全部', async () => {
  const { opener, server } = setUp({ game: textOf(1), depth1: textOf(2) });
  const saves = await openSaves(opener);
  server.exists = false;
  server.rows = new Map();
  server.disconnect(true);

  server.commitError = new Error('空间不够');
  saves.write('game', bundleOf(3));
  await expect(saves.flush()).rejects.toThrow('空间不够');
  await expect(saves.flush()).rejects.toThrow('空间不够');
  expect(server.rows.size).toBe(0);

  server.commitError = null;
  await saves.flush();
  const everything = new Map([
    ['game', textOf(3)],
    ['depth1', textOf(2)],
  ]);
  expect(server.rows).toEqual(everything);

  // 写回去以后又只写改过的。
  server.rows.delete('depth1');
  saves.write('game', bundleOf(4));
  await saves.flush();
  expect(server.rows).toEqual(new Map([['game', textOf(4)]]));
});

test('别处要删数据库时关掉连接让它删完，下一次写把全部文件写回去', async () => {
  const { opener, server } = setUp({ game: textOf(1), depth1: textOf(2) });
  const saves = await openSaves(opener);
  expect(await server.deleteDatabase()).toBe(true);

  saves.write('game', bundleOf(3));
  await saves.flush();
  expect(server.connections).toHaveLength(2);
  expect(server.rows).toEqual(
    new Map([
      ['game', textOf(3)],
      ['depth1', textOf(2)],
    ]),
  );
});

test('写到一半要删数据库：这次写完才删，下一次写把全部文件写回去', async () => {
  const { opener, server } = setUp({ game: textOf(1), depth1: textOf(2) });
  const saves = await openSaves(opener);
  saves.write('game', bundleOf(3));
  while (server.transactions.length < 2) {
    await Promise.resolve();
  }
  const deleted = server.deleteDatabase();
  expect(server.rows.get('game')).toBe(textOf(1));
  expect(await deleted).toBe(true);
  expect(server.rows.size).toBe(0);

  saves.write('game', bundleOf(4));
  await saves.flush();
  expect(server.rows).toEqual(
    new Map([
      ['game', textOf(4)],
      ['depth1', textOf(2)],
    ]),
  );
});

test('第一次玩时数据库是新建的，读入以后只写改过的', async () => {
  const { opener, server } = setUp();
  const saves = await openSaves(opener);
  saves.write('a', bundleOf(1));
  await saves.flush();
  server.rows.delete('a');
  saves.write('b', bundleOf(2));
  await saves.flush();
  expect(server.rows).toEqual(new Map([['b', textOf(2)]]));
});

afterEach(() => {
  vi.useRealTimers();
});

test('打开一直没有结果时报错，不当成空存档；迟到的连接关掉，重试能读到原来的存档', async () => {
  vi.useFakeTimers();
  const { opener, server, opened, locks } = setUp({ a: textOf(1) });
  server.openDelay = 60_000;
  const first = expect(opener.open()).rejects.toBeInstanceOf(SaveOpenError);
  await vi.advanceTimersByTimeAsync(LOAD_TIMEOUT_MS);
  await first;
  expect(opened).toEqual([]);
  expect(server.transactions).toEqual([]);

  await vi.advanceTimersByTimeAsync(60_000);
  expect(server.connections.map(({ closed }) => closed)).toEqual([true]);

  server.openDelay = 0;
  const second = openSaves(opener);
  await vi.advanceTimersByTimeAsync(100);
  expect((await second).read('a')?.getInt('value')).toBe(1);
  expect(server.rows).toEqual(new Map([['a', textOf(1)]]));
  expect(locks.requests).toBe(1);
});

test('每次打开都要很久时，重试等得更久，能成功', async () => {
  vi.useFakeTimers();
  const { opener, server } = setUp({ a: textOf(1) });
  server.openDelay = LOAD_TIMEOUT_MS * 1.5;
  const first = expect(opener.open()).rejects.toThrow('没有结果');
  await vi.advanceTimersByTimeAsync(LOAD_TIMEOUT_MS);
  await first;

  const second = openSaves(opener);
  await vi.advanceTimersByTimeAsync(LOAD_TIMEOUT_MS * 2);
  expect((await second).read('a')?.getInt('value')).toBe(1);
  expect(server.connections.map(({ closed }) => closed)).toEqual([true, false]);
});

test('玩的途中重新打开很慢时一直等，打开了就写完；库是迟到才建的，写全部', async () => {
  const { opener, server } = setUp({ game: textOf(1), depth1: textOf(2) });
  const saves = await openSaves(opener);
  const failures: (Error | null)[] = [];
  saves.failure.add({ onSignal: (error) => failures.push(error) });
  vi.useFakeTimers();
  server.exists = false;
  server.rows = new Map();
  server.disconnect(true);
  server.openDelay = MAX_LOAD_TIMEOUT_MS * 3;

  saves.write('game', bundleOf(3));
  await vi.advanceTimersByTimeAsync(MAX_LOAD_TIMEOUT_MS * 3 + 100);
  expect(server.rows).toEqual(
    new Map([
      ['game', textOf(3)],
      ['depth1', textOf(2)],
    ]),
  );
  // 中间只提示过写得慢。
  expect(failures.map((error) => error?.name ?? null)).toEqual(['SaveSlowError', null]);
  expect(server.connections).toHaveLength(2);
});

test('时限每次加倍，最多 40 秒', async () => {
  vi.useFakeTimers();
  const { opener, server } = setUp({ a: textOf(1) });
  server.openDelay = MAX_LOAD_TIMEOUT_MS * 100;
  for (const seconds of [10, 20, 40, 40]) {
    const failed = expect(opener.open()).rejects.toThrow(` ${seconds} 秒`);
    await vi.advanceTimersByTimeAsync(seconds * 1000);
    await failed;
  }
});

test('读成功以后时限回到 10 秒', async () => {
  vi.useFakeTimers();
  const server = new FakeServer();
  const backend = new IndexedDbBackend(server, 'db', new Leftovers(null, ''), 'page');
  const load = async (delay: number, wait: number): Promise<unknown> => {
    server.openDelay = delay;
    const result = backend.loadAll().catch((error: unknown) => String(error));
    await vi.advanceTimersByTimeAsync(wait);
    return result;
  };
  await load(60_000, 60_000);
  await load(0, 100);
  server.disconnect(true);
  expect(await load(60_000, LOAD_TIMEOUT_MS)).toContain(' 10 秒');
});

test('读全部文件一直没有结果时关掉连接报错，迟到的结果丢掉，重试能读到', async () => {
  vi.useFakeTimers();
  const { opener, server, opened } = setUp({ a: textOf(1) });
  server.readDelay = 60_000;
  const first = expect(opener.open()).rejects.toBeInstanceOf(SaveOpenError);
  await vi.advanceTimersByTimeAsync(LOAD_TIMEOUT_MS + 100);
  await first;
  expect(server.connections.map(({ closed }) => closed)).toEqual([true]);
  expect(server.transactions[0]?.aborted).toBe(true);
  await vi.advanceTimersByTimeAsync(60_000);
  expect(opened).toEqual([]);

  server.readDelay = 0;
  const second = openSaves(opener);
  await vi.advanceTimersByTimeAsync(100);
  expect((await second).read('a')?.getInt('value')).toBe(1);
  expect(server.rows).toEqual(new Map([['a', textOf(1)]]));
});

test('超时时作废事务抛错，仍然关掉连接并报错', async () => {
  vi.useFakeTimers();
  const { opener, server } = setUp({ a: textOf(1) });
  server.readDelay = 60_000;
  server.abortError = new DOMException('已经结束', 'InvalidStateError');
  const first = expect(opener.open()).rejects.toBeInstanceOf(SaveOpenError);
  await vi.advanceTimersByTimeAsync(LOAD_TIMEOUT_MS + 100);
  await first;
  expect(server.connections.map(({ closed }) => closed)).toEqual([true]);
});

test('读的时候连接断了，重新打开超时以后才到的连接也关掉', async () => {
  vi.useFakeTimers();
  const { opener, server } = setUp({ a: textOf(1) });
  server.closeOnOpen = true;
  server.openDelays.push(0, 60_000);
  const failed = expect(opener.open()).rejects.toBeInstanceOf(SaveOpenError);
  await vi.advanceTimersByTimeAsync(0);
  server.closeOnOpen = false;
  await vi.advanceTimersByTimeAsync(LOAD_TIMEOUT_MS);
  await failed;
  await vi.advanceTimersByTimeAsync(60_000);
  expect(server.connections.map(({ closed }) => closed)).toEqual([true, true]);
});

// 下面是离开页面。一个 Site 是同一个网址下共用的数据库和 localStorage，page() 是打开一次游戏页面。
class FakeStorage implements LeftoverStore {
  readonly items = new Map<string, string>();
  full = false;
  // 单个值最长多少。
  limit = Number.POSITIVE_INFINITY;
  stuck = false;

  get length(): number {
    return this.items.size;
  }

  key(index: number): string | null {
    return [...this.items.keys()][index] ?? null;
  }

  getItem(key: string): string | null {
    return this.items.get(key) ?? null;
  }

  setItem(key: string, value: string): void {
    if (this.full || value.length > this.limit) {
      throw new DOMException('满了', 'QuotaExceededError');
    }
    this.items.set(key, value);
  }

  // stuck 为真时删不掉，和页面在并进数据库以后、删掉以前就没了是同一个结果。
  removeItem(key: string): void {
    if (this.stuck) {
      throw new Error('删不掉');
    }
    this.items.delete(key);
  }
}

class Site {
  readonly server = new FakeServer();
  readonly storage = new FakeStorage();

  async page(localStorage: LeftoverStore | null = this.storage) {
    const locks = new FakeLocks();
    const opener = new SaveOpener({
      game: 'original',
      localStorage,
      locks,
      indexedDB: this.server,
      onOpened: () => {},
    });
    const saves = await openSaves(opener);
    return { opener, saves, locks };
  }

  stored(name: string): number | undefined {
    const text = this.server.rows.get(name);
    return typeof text === 'string' ? Bundle.read(text)?.getInt('value') : undefined;
  }
}

// 假数据库的每一步是一个 setTimeout(0)。同样时长的定时器按登记的先后触发，所以按轮数等，
// 不按毫秒等：机器忙时事件循环卡住，固定等几毫秒会比前面登记的步骤先到。
async function settle(): Promise<void> {
  for (let round = 0; round < 30; round += 1) {
    await new Promise((resolve) => {
      setTimeout(resolve, 0);
    });
  }
}

// 进了一层已经存好，又走了几步，离开时发起的写入丢了（WebKit）。
async function lost(site: Site) {
  const page = await site.page();
  page.saves.write('game', bundleOf(1));
  page.saves.write('depth1', bundleOf(1));
  await page.saves.flush();
  site.server.loseWrites = true;
  page.saves.write('game', bundleOf(2));
  page.saves.write('depth1', bundleOf(2));
  page.opener.leave();
  await settle();
  site.server.loseWrites = false;
  return page;
}

test('离开时的写入丢了：下次打开先把备份并进数据库再读，然后删掉备份', async () => {
  const site = new Site();
  await lost(site);
  expect([site.stored('game'), site.storage.length]).toEqual([1, 1]);
  const { saves } = await site.page();
  expect(saves.read('game')?.getInt('value')).toBe(2);
  expect([site.stored('game'), site.stored('depth1'), site.storage.length]).toEqual([2, 2, 0]);
});

test('备份写在 localStorage 里，键带游戏编号', async () => {
  const site = new Site();
  await lost(site);
  expect(site.storage.key(0)).toMatch(/^pixel-dungeon-anthology:original:backup:.+/);
});

test('离开时的事务先发出，再放锁', async () => {
  const site = new Site();
  const { saves, opener, locks } = await site.page();
  saves.write('game', bundleOf(1));
  const before = site.server.transactions.length;
  opener.leave();
  expect(site.server.transactions).toHaveLength(before + 1);
  expect(locks.released).toBe(0);
  await settle();
  expect(locks.released).toBe(1);
  expect(site.stored('game')).toBe(1);
});

test('离开时没有没写成的内容：不留备份，不开事务', async () => {
  const site = new Site();
  const { saves, opener } = await site.page();
  saves.write('game', bundleOf(1));
  await saves.flush();
  const before = site.server.transactions.length;
  opener.leave();
  await settle();
  expect([site.server.transactions.length, site.storage.length]).toEqual([before, 0]);
});

test('离开时的写入成功了：备份的编号已经记过，下次只删不并', async () => {
  const site = new Site();
  const { saves, opener } = await site.page();
  saves.write('game', bundleOf(2));
  opener.leave();
  await settle();
  expect(site.storage.length).toBe(1);
  const writer = site.server.meta.get('writer');
  // 改掉内容：要是又并了一次，会变回 2。
  site.server.rows.set('game', textOf(9));
  const next = await site.page();
  expect(next.saves.read('game')?.getInt('value')).toBe(9);
  expect(site.server.meta.get('writer')).toEqual(writer);
  expect(site.storage.length).toBe(0);
});

test('并进数据库以后备份没删掉，别的页面又存过：旧内容不盖掉新的', async () => {
  const site = new Site();
  await lost(site);
  site.storage.stuck = true;
  const second = await site.page();
  expect([second.saves.read('game')?.getInt('value'), site.storage.length]).toEqual([2, 1]);
  // 还没有别的写入时再读到同一份，也只删不并。
  const again = await site.page();
  expect(again.saves.read('game')?.getInt('value')).toBe(2);
  again.saves.write('game', bundleOf(3));
  await again.saves.flush();
  site.storage.stuck = false;
  const last = await site.page();
  expect(last.saves.read('game')?.getInt('value')).toBe(3);
  expect(site.storage.length).toBe(0);
});

test('备份比数据库里的旧（别的标签页后来存过）：删掉，不并', async () => {
  const site = new Site();
  await lost(site);
  // 别的标签页没看到这份备份，读了数据库接着玩。
  const kept = [...site.storage.items];
  site.storage.items.clear();
  const other = await site.page();
  other.saves.write('game', bundleOf(3));
  await other.saves.flush();
  for (const [key, value] of kept) {
    site.storage.items.set(key, value);
  }
  const last = await site.page();
  expect(last.saves.read('game')?.getInt('value')).toBe(3);
  expect(site.storage.length).toBe(0);
});

const quota = () => new DOMException('满了', 'QuotaExceededError');

test('空间不够、备份并不进数据库：照常进游戏，读到备份里的内容，提示写失败；有空间以后写进去', async () => {
  const site = new Site();
  await lost(site);
  site.server.commitError = quota();
  const { saves } = await site.page();
  const failures: (Error | null)[] = [];
  saves.failure.add({ onSignal: (error) => failures.push(error) });
  expect(saves.read('game')?.getInt('value')).toBe(2);
  await settle();
  expect(failures.map((error) => isOutOfSpace(error))).toEqual([true]);
  expect([site.stored('game'), site.storage.length]).toEqual([1, 1]);

  site.server.commitError = null;
  await saves.flush();
  expect([site.stored('game'), site.stored('depth1')]).toEqual([2, 2]);
  const next = await site.page();
  expect([next.saves.read('game')?.getInt('value'), site.storage.length]).toEqual([2, 0]);
});

test('一直写不进时接着玩再离开：新备份换掉旧备份，内容包含旧的', async () => {
  const site = new Site();
  await lost(site);
  const oldKey = site.storage.key(0);
  site.server.commitError = quota();
  const second = await site.page();
  await settle();
  second.saves.write('game', bundleOf(3));
  await settle();
  second.opener.leave();
  await settle();
  expect([site.storage.length, site.storage.key(0)]).toEqual([1, oldKey]);
  site.server.commitError = null;
  const last = await site.page();
  expect([site.stored('game'), site.stored('depth1')]).toEqual([3, 2]);
  expect(last.saves.read('depth1')?.getInt('value')).toBe(2);
});

test('写不进时新备份放不进 localStorage：旧备份原样留着', async () => {
  const site = new Site();
  await lost(site);
  const kept = [...site.storage.items];
  site.server.commitError = quota();
  const second = await site.page();
  await settle();
  second.saves.write('game', bundleOf(3));
  await settle();
  site.storage.full = true;
  second.opener.leave();
  expect([...site.storage.items]).toEqual(kept);
});

// 玩过以后存着游戏、两层关卡和排行榜，再开一个页面，它的 base 不是 null。
async function played(site: Site) {
  const first = await site.page();
  for (const name of ['game', 'depth1', 'depth2', 'rankings']) {
    first.saves.write(name, bundleOf(1));
  }
  await first.saves.flush();
  return site.page();
}

async function reopened(site: Site): Promise<(number | undefined)[]> {
  const { saves } = await site.page();
  return ['game', 'depth1', 'depth2', 'rankings'].map((name) => saves.read(name)?.getInt('value'));
}

test('数据库被删，重建后第一次写失败就离开：备份里的全部文件并进空库', async () => {
  const site = new Site();
  const { saves, opener } = await played(site);
  await site.server.deleteDatabase();
  site.server.commitError = quota();
  saves.write('game', bundleOf(2));
  await expect(saves.flush()).rejects.toThrow('满了');
  site.server.commitError = null;
  opener.leave();
  expect(await reopened(site)).toEqual([2, 1, 1, 1]);
});

test.each([true, false])(
  '数据库被删、还没重新打开就离开（有没有事件：%s）：备份是全部文件',
  async (notify) => {
    const site = new Site();
    const { saves, opener } = await played(site);
    if (notify) {
      await site.server.deleteDatabase();
    } else {
      site.server.disconnect(false);
      site.server.exists = false;
      site.server.rows = new Map();
      site.server.meta = new Map();
    }
    saves.write('game', bundleOf(2));
    opener.leave();
    await settle();
    expect(await reopened(site)).toEqual([2, 1, 1, 1]);
  },
);

test('别处删了数据库，没有没写成的内容时离开：也留全部文件的备份', async () => {
  const site = new Site();
  const { opener } = await played(site);
  await site.server.deleteDatabase();
  opener.leave();
  expect(await reopened(site)).toEqual([1, 1, 1, 1]);
});

test('连接断过、以后又写成功了：离开时只留改过的', async () => {
  const site = new Site();
  const { saves, opener } = await played(site);
  site.server.disconnect(true);
  saves.write('game', bundleOf(2));
  await saves.flush();
  opener.leave();
  expect(site.storage.length).toBe(0);
});

test('全部文件放不进 localStorage：退回只留改过的', async () => {
  const site = new Site();
  const { saves, opener } = await played(site);
  site.server.disconnect(true);
  saves.write('game', bundleOf(2));
  site.storage.limit = 250;
  opener.leave();
  const [value] = [...site.storage.items.values()];
  expect(value).toContain('"full":false');
  expect(value).not.toContain('rankings');
  expect(value).toContain('game');
});

test('只有改过的文件的备份遇到空库：不并，也不删', async () => {
  const site = new Site();
  // 第一次玩：读入时数据库从没写过；depth1 写成功了，离开时写 game 的事务丢了。
  const { saves, opener } = await site.page();
  saves.write('depth1', bundleOf(1));
  await saves.flush();
  site.server.loseWrites = true;
  saves.write('game', bundleOf(2));
  opener.leave();
  await settle();
  site.server.loseWrites = false;
  site.server.rows = new Map();
  site.server.meta = new Map();

  const next = await site.page();
  expect(next.saves.read('game')).toBeNull();
  expect([site.server.rows.size, site.storage.length]).toEqual([0, 1]);
});

test('第一次玩、一次都没写成就离开：备份是全部文件，并进空库', async () => {
  const site = new Site();
  const { saves, opener } = await site.page();
  site.server.loseWrites = true;
  saves.write('game', bundleOf(2));
  opener.leave();
  await settle();
  site.server.loseWrites = false;
  const next = await site.page();
  expect(next.saves.read('game')?.getInt('value')).toBe(2);
});

test.each([
  ['删档', false],
  ['删档时上一次写入还没结束', true],
])('%s以后离开，这一局不会回来', async (_title, inFlight) => {
  const site = new Site();
  const { saves, opener } = await site.page();
  saves.write('game', bundleOf(1));
  await saves.flush();
  site.server.loseWrites = true;
  if (inFlight) {
    saves.write('game', bundleOf(2));
    await settle();
  }
  saves.delete('game');
  opener.leave();
  await settle();
  site.server.loseWrites = false;
  const next = await site.page();
  expect(next.saves.read('game')).toBeNull();
  expect(site.server.rows.has('game')).toBe(false);
});

test('留着备份的页面以后，别的页面删了存档：旧备份不把它写回来', async () => {
  const site = new Site();
  await lost(site);
  site.storage.stuck = true;
  const second = await site.page();
  second.saves.delete('game');
  await second.saves.flush();
  site.storage.stuck = false;
  const last = await site.page();
  expect(last.saves.read('game')).toBeNull();
});

test.each([
  ['localStorage 满了', true],
  ['浏览器禁止存储', false],
])('%s：离开时照样写数据库、放锁，不抛错', async (_title, full) => {
  const site = new Site();
  site.storage.full = full;
  const { saves, opener, locks } = await site.page(full ? site.storage : null);
  saves.write('game', bundleOf(1));
  opener.leave();
  await settle();
  expect([site.stored('game'), locks.released, site.storage.length]).toEqual([1, 1, 0]);
});

test('备份被截断：删掉，用数据库里的内容', async () => {
  const site = new Site();
  await lost(site);
  const [key, value] = [...site.storage.items][0] ?? ['', ''];
  site.storage.items.set(key, value.slice(0, value.length / 2));
  const { saves } = await site.page();
  expect(saves.read('game')?.getInt('value')).toBe(1);
  expect(site.storage.length).toBe(0);
});

test('离开以后回来的页面写什么都不进数据库，也不改备份', async () => {
  const site = new Site();
  const old = await site.page();
  // 离开时有一次没写成的内容。
  site.server.commitError = new Error('空间不够');
  old.saves.write('game', bundleOf(2));
  await expect(old.saves.flush()).rejects.toThrow('空间不够');
  old.opener.leave();
  await settle();
  site.server.commitError = null;

  const other = await site.page();
  other.saves.write('game', bundleOf(3));
  await other.saves.flush();

  old.saves.write('game', bundleOf(4));
  await expect(old.saves.flush()).rejects.toThrow('离开过');
  old.opener.leave();
  await settle();
  expect([site.stored('game'), site.storage.length]).toEqual([3, 0]);
});

test('离开时一个事务在写、另一个排队：排队的不再自己接着写', async () => {
  const site = new Site();
  const { saves, opener } = await site.page();
  saves.write('game', bundleOf(1));
  await Promise.resolve();
  await Promise.resolve();
  saves.write('depth1', bundleOf(1));
  const before = site.server.transactions.length;
  opener.leave();
  await settle();
  expect(site.server.transactions).toHaveLength(before + 1);
  expect([site.stored('game'), site.stored('depth1')]).toEqual([1, 1]);
});

test('离开时正在重新打开数据库：打开以后也不写，靠备份', async () => {
  const site = new Site();
  const { saves, opener } = await site.page();
  site.server.disconnect(true);
  saves.write('game', bundleOf(1));
  await Promise.resolve();
  await Promise.resolve();
  opener.leave();
  await settle();
  expect(site.stored('game')).toBeUndefined();
  const next = await site.page();
  expect(next.saves.read('game')?.getInt('value')).toBe(1);
});

test('数据库被清掉以后离开：写全部文件', async () => {
  const site = new Site();
  const { saves, opener } = await site.page();
  saves.write('game', bundleOf(1));
  saves.write('depth1', bundleOf(1));
  await saves.flush();
  await site.server.deleteDatabase();
  // 这一次写失败，库是新建的、空的。
  site.server.commitError = new Error('空间不够');
  saves.write('game', bundleOf(2));
  await expect(saves.flush()).rejects.toThrow('空间不够');
  site.server.commitError = null;
  // 连接已经关掉，只能靠备份。备份里要有全部文件，不只是改过的。
  opener.leave();
  const next = await site.page();
  expect([
    next.saves.read('game')?.getInt('value'),
    next.saves.read('depth1')?.getInt('value'),
  ]).toEqual([2, 1]);
});

test('读存档的途中离开：放锁，不再写，一直不给结果', async () => {
  const site = new Site();
  await lost(site);
  const locks = new FakeLocks();
  const opener = new SaveOpener({
    game: 'original',
    localStorage: site.storage,
    locks,
    indexedDB: site.server,
    onOpened: () => {
      throw new Error('不该打开');
    },
  });
  let settled = false;
  void opener.open().finally(() => {
    settled = true;
  });
  await Promise.resolve();
  opener.leave();
  await settle();
  expect([locks.released, settled, site.stored('game'), site.storage.length]).toEqual([
    1,
    false,
    1,
    1,
  ]);
});
