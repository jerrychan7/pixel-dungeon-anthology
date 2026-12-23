import { afterEach, expect, test, vi } from 'vitest';
import { Bundle } from './Bundle';
import {
  type DatabaseFactory,
  IndexedDbBackend,
  LOAD_TIMEOUT_MS,
  MAX_LOAD_TIMEOUT_MS,
} from './IndexedDbBackend';
import { SaveOpener, UnsupportedBrowserError } from './SaveOpener';
import type { LockRequester } from './save-lock';
import { SaveOpenError, type SaveStorage } from './SaveStorage';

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
  private readonly server: FakeServer;
  private readonly mode: string;
  private readonly draft: Map<unknown, unknown>;

  constructor(server: FakeServer, mode: string) {
    super();
    this.server = server;
    this.mode = mode;
    this.draft = new Map(server.rows);
  }

  objectStore(): {
    openCursor: () => FakeRequest<{ key: unknown; value: unknown; continue: () => void } | null>;
    put: (text: string, name: string) => void;
    delete: (name: string) => void;
  } {
    // 没有主动提交的写事务，发现没有后续请求以后自己完成，比主动提交晚一些。
    if (this.mode === 'readwrite') {
      setTimeout(() => {
        if (!this.committed) {
          this.complete();
        }
      }, 5);
    }
    return {
      openCursor: () => this.openCursor(),
      put: (text, name) => {
        if (this.server.putError?.name === name) {
          throw this.server.putError.error;
        }
        this.draft.set(name, text);
      },
      delete: (name) => {
        this.draft.delete(name);
      },
    };
  }

  commit(): void {
    this.committed = true;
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
      this.server.rows = this.draft;
      this.ending.resolve(undefined);
      this.emit('complete');
    }
  }

  private openCursor(): FakeRequest<{
    key: unknown;
    value: unknown;
    continue: () => void;
  } | null> {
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
      if (continues === before) {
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
  }

  transaction(_store: string, mode: string): FakeTransaction {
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

  async request(
    _name: string,
    _options: { ifAvailable: true },
    callback: (lock: object | null) => Promise<void> | undefined,
  ): Promise<void> {
    this.requests += 1;
    await callback(this.taken ? null : {});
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
  const noLocks = new SaveOpener({ locks: undefined, indexedDB: server, onOpened }).open();
  await expect(noLocks).rejects.toBeInstanceOf(UnsupportedBrowserError);
  await expect(noLocks).rejects.toThrow('局域网');
  const noDatabase = new SaveOpener({ locks, indexedDB: undefined, onOpened }).open();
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
  const backend = new IndexedDbBackend(server, 'db');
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
