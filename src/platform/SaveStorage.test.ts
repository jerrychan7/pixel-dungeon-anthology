import { afterEach, expect, test, vi } from 'vitest';
import { Bundle } from './Bundle';
import {
  isOutOfSpace,
  SAVE_FORMAT_KEY,
  SAVE_FORMAT_VERSION,
  SaveSlowError,
  SaveStorage,
  type SaveBackend,
} from './SaveStorage';

type Changes = [string, string | null][];

// 每个事务都停住，由用例决定成功还是失败。
class FakeBackend implements SaveBackend {
  stored = new Map<string, string>();
  loadError: Error | null = null;
  commits: Changes[] = [];
  everything: (() => ReadonlyMap<string, string>) | null = null;
  left: Changes[] = [];
  private waiting: { resolve: () => void; reject: (error: unknown) => void }[] = [];

  async loadAll(): Promise<ReadonlyMap<string, string>> {
    if (this.loadError !== null) {
      throw this.loadError;
    }
    return this.stored;
  }

  leave(changes: ReadonlyMap<string, string | null>): void {
    this.left.push([...changes]);
  }

  commit(
    changes: ReadonlyMap<string, string | null>,
    everything: () => ReadonlyMap<string, string>,
  ): Promise<void> {
    this.everything = everything;
    this.commits.push([...changes]);
    return new Promise((resolve, reject) => {
      this.waiting.push({ resolve, reject });
    });
  }

  async succeed(): Promise<void> {
    this.waiting.shift()?.resolve();
    await settle();
  }

  async fail(error: unknown = new Error('空间不够')): Promise<void> {
    this.waiting.shift()?.reject(error);
    await settle();
  }
}

// 让已经排队的 Promise 全部执行完。
function settle(): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, 0);
  });
}

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

function bundleOf(value: number): Bundle {
  const bundle = new Bundle();
  bundle.put('value', value);
  return bundle;
}

// bundleOf(value) 经 SaveStorage.write 写出的文本。
function textOf(value: number): string {
  const bundle = bundleOf(value);
  bundle.put(SAVE_FORMAT_KEY, SAVE_FORMAT_VERSION);
  return Bundle.write(bundle);
}

async function open(
  files: Record<string, string> = {},
): Promise<{ backend: FakeBackend; saves: SaveStorage; failures: (Error | null)[] }> {
  const backend = new FakeBackend();
  backend.stored = new Map(Object.entries(files));
  const saves = new SaveStorage(backend);
  const failures: (Error | null)[] = [];
  saves.failure.add({ onSignal: (error) => failures.push(error) });
  await saves.loadAll();
  return { backend, saves, failures };
}

test('启动时读入的文件可以同步读到，不存在的返回 null', async () => {
  const { saves } = await open({ 'game.dat': textOf(7) });
  expect(saves.read('game.dat')?.getInt('value')).toBe(7);
  expect(saves.read('mage.dat')).toBeNull();
});

test('读入以前不能读、写、删、另存', () => {
  const saves = new SaveStorage(new FakeBackend());
  expect(() => saves.read('a')).toThrow('还没有读入');
  expect(() => {
    saves.write('a', bundleOf(1));
  }).toThrow('还没有读入');
  expect(() => saves.delete('a')).toThrow('还没有读入');
  expect(() => {
    saves.setAside('a');
  }).toThrow('还没有读入');
});

test('读入失败时抛错，仍然不能读写，可以重试', async () => {
  const backend = new FakeBackend();
  backend.stored.set('game.dat', textOf(7));
  backend.loadError = new Error('打不开');
  const saves = new SaveStorage(backend);
  await expect(saves.loadAll()).rejects.toThrow('打不开');
  expect(() => saves.read('game.dat')).toThrow('还没有读入');
  backend.loadError = null;
  await saves.loadAll();
  expect(saves.read('game.dat')?.getInt('value')).toBe(7);
});

test('读入成功以后不能再读入，内存里的内容不变', async () => {
  const { saves } = await open({ 'game.dat': textOf(7) });
  saves.write('game.dat', bundleOf(8));
  await expect(saves.loadAll()).rejects.toThrow('已经读过');
  expect(saves.read('game.dat')?.getInt('value')).toBe(8);
});

test('内容坏了时抛错，不当成不存在', async () => {
  const { saves } = await open({ 'badges.dat': '{"a":', 'list.dat': '[]' });
  expect(() => saves.read('badges.dat')).toThrow('badges.dat');
  expect(() => saves.read('list.dat')).toThrow('list.dat');
});

test('新建的容器是空的，每次都是新的', async () => {
  const { saves } = await open();
  const bundle = saves.newBundle();
  expect(bundle.isNull()).toBe(false);
  expect(bundle.fields()).toEqual([]);
  expect(saves.newBundle()).not.toBe(bundle);
});

test('写完马上能读到；之后再改容器，不影响已经写的内容', async () => {
  const { backend, saves } = await open();
  const bundle = bundleOf(1);
  saves.write('game.dat', bundle);
  bundle.put('value', 2);
  expect(saves.read('game.dat')?.getInt('value')).toBe(1);
  await settle();
  expect(backend.commits).toEqual([[['game.dat', textOf(1)]]]);
});

test('接连写的几个文件和删除放进同一个事务', async () => {
  const { backend, saves } = await open({ 'old.dat': textOf(0) });
  saves.write('game.dat', bundleOf(1));
  saves.write('depth1.dat', bundleOf(2));
  expect(saves.delete('old.dat')).toBe(true);
  expect(backend.commits).toEqual([]);
  await settle();
  expect(backend.commits).toEqual([
    [
      ['game.dat', textOf(1)],
      ['depth1.dat', textOf(2)],
      ['old.dat', null],
    ],
  ]);
});

test('删除返回文件原来在不在，删掉以后读不到', async () => {
  const { backend, saves } = await open({ 'depth1.dat': textOf(1) });
  expect(saves.delete('depth1.dat')).toBe(true);
  expect(saves.read('depth1.dat')).toBeNull();
  expect(saves.delete('depth1.dat')).toBe(false);
  await settle();
  await backend.succeed();
  expect(saves.delete('depth2.dat')).toBe(false);
  await settle();
  expect(backend.commits).toEqual([[['depth1.dat', null]]]);
});

test('正在写的时候又写，等这个事务结束再写，只写新改的', async () => {
  const { backend, saves } = await open();
  saves.write('a', bundleOf(1));
  await settle();
  saves.write('b', bundleOf(2));
  saves.write('b', bundleOf(3));
  await settle();
  expect(backend.commits).toHaveLength(1);
  await backend.succeed();
  expect(backend.commits.slice(1)).toEqual([[['b', textOf(3)]]]);
  await backend.succeed();
  expect(backend.commits).toHaveLength(2);
});

test('正在写的那个文件又改了，写完以后再写一次新的', async () => {
  const { backend, saves } = await open();
  saves.write('a', bundleOf(1));
  await settle();
  saves.write('a', bundleOf(2));
  await backend.succeed();
  expect(backend.commits.slice(1)).toEqual([[['a', textOf(2)]]]);
});

test('写完一轮以后再写，照样会写进去', async () => {
  const { backend, saves } = await open();
  saves.write('a', bundleOf(1));
  await settle();
  await backend.succeed();
  saves.write('a', bundleOf(2));
  await settle();
  expect(backend.commits).toHaveLength(2);
});

test('写失败时留着，不自己反复重试；下次写入时连同最新内容一起写', async () => {
  const { backend, saves, failures } = await open({ c: textOf(0) });
  saves.write('a', bundleOf(1));
  saves.write('b', bundleOf(1));
  saves.delete('c');
  await settle();
  await backend.fail();
  expect(backend.commits).toHaveLength(1);
  expect(failures.map((error) => error?.message)).toEqual(['空间不够']);
  expect(saves.read('a')?.getInt('value')).toBe(1);

  saves.write('a', bundleOf(2));
  await settle();
  expect(new Map(backend.commits[1])).toEqual(
    new Map([
      ['a', textOf(2)],
      ['b', textOf(1)],
      ['c', null],
    ]),
  );
  await backend.succeed();
  expect(failures.at(-1)).toBeNull();
  expect(failures).toHaveLength(2);
});

test('一直成功时不发通知', async () => {
  const { backend, saves, failures } = await open();
  saves.write('a', bundleOf(1));
  await settle();
  await backend.succeed();
  expect(failures).toEqual([]);
});

test('失败的那个事务进行中又写过，失败以后马上再试一次', async () => {
  const { backend, saves } = await open();
  saves.write('a', bundleOf(1));
  await settle();
  saves.write('b', bundleOf(2));
  await backend.fail();
  expect(new Map(backend.commits[1])).toEqual(
    new Map([
      ['a', textOf(1)],
      ['b', textOf(2)],
    ]),
  );
});

test('flush 等到全部写完才结束', async () => {
  const { backend, saves } = await open();
  saves.write('a', bundleOf(1));
  await settle();
  saves.write('b', bundleOf(2));
  let done = false;
  const flushed = saves.flush().then(() => {
    done = true;
  });
  await backend.succeed();
  expect(done).toBe(false);
  await backend.succeed();
  await flushed;
  expect(done).toBe(true);
});

test('没有要写的内容时，flush 直接结束，不开事务', async () => {
  const { backend, saves } = await open();
  await saves.flush();
  expect(backend.commits).toEqual([]);
});

test('flush 会重试以前失败的；仍然失败时抛出那个错误，以后还能再试', async () => {
  const { backend, saves } = await open();
  saves.write('a', bundleOf(1));
  await settle();
  await backend.fail();

  const first = expect(saves.flush()).rejects.toThrow('还是不够');
  await settle();
  await backend.fail(new Error('还是不够'));
  await first;

  const second = saves.flush();
  await settle();
  await backend.succeed();
  await second;
  expect(backend.commits).toEqual([[['a', textOf(1)]], [['a', textOf(1)]], [['a', textOf(1)]]]);
});

test('抛出来的不是 Error 时，也转成 Error', async () => {
  const { backend, saves, failures } = await open();
  saves.write('a', bundleOf(1));
  await settle();
  await backend.fail('断开了');
  expect(failures[0]).toBeInstanceOf(Error);
  expect(failures[0]?.message).toBe('断开了');
});

test('刚写完就在后续代码里再写，不会漏掉', async () => {
  const { backend, saves } = await open();
  saves.write('a', bundleOf(1));
  const next = saves.flush().then(() => {
    saves.write('b', bundleOf(2));
  });
  await settle();
  await backend.succeed();
  await next;
  await settle();
  expect(backend.commits).toHaveLength(2);
});

test('另存坏掉的文件：内容原样留着，名字不和以前另存的重复，原来的删掉', async () => {
  const { backend, saves } = await open({ 'badges.dat': '{坏', 'badges.dat.damaged-1': '以前的' });
  saves.setAside('badges.dat');
  expect(saves.read('badges.dat')).toBeNull();
  await settle();
  expect(new Map(backend.commits[0])).toEqual(
    new Map([
      ['badges.dat.damaged-2', '{坏'],
      ['badges.dat', null],
    ]),
  );
  expect(() => {
    saves.setAside('badges.dat');
  }).toThrow('没有文件');
});

test('交给存取那一半的全部文件，是当时内存里的全部内容，不含删掉的', async () => {
  const { backend, saves } = await open({ a: textOf(1), b: textOf(2) });
  saves.write('c', bundleOf(3));
  saves.delete('a');
  await settle();
  expect(backend.everything?.()).toEqual(
    new Map([
      ['b', textOf(2)],
      ['c', textOf(3)],
    ]),
  );
});

test('正在写的时候删掉同一个文件，写完以后再删', async () => {
  const { backend, saves } = await open();
  saves.write('a', bundleOf(1));
  await settle();
  expect(saves.delete('a')).toBe(true);
  await backend.succeed();
  expect(backend.commits).toEqual([[['a', textOf(1)]], [['a', null]]]);
});

test('通知的监听者抛错时，后面的写入照常', async () => {
  const { backend, saves } = await open();
  saves.failure.add({
    onSignal: () => {
      throw new Error('界面坏了');
    },
  });
  // 浏览器里这个错误会报到控制台；测试里接住它，否则整个测试进程算失败。
  const thrown: unknown[] = [];
  const original = queueMicrotask;
  vi.stubGlobal('queueMicrotask', (callback: () => void) => {
    original(() => {
      try {
        callback();
      } catch (error) {
        thrown.push(error);
      }
    });
  });
  saves.write('a', bundleOf(1));
  await settle();
  await backend.fail();
  expect(thrown).toHaveLength(1);

  saves.write('b', bundleOf(2));
  await settle();
  expect(backend.commits).toHaveLength(2);
  await backend.succeed();
  await saves.flush();
  expect(backend.commits).toHaveLength(2);
});

test('写成功的通知里又写文件，flush 等它写完，不当成失败', async () => {
  const { backend, saves } = await open();
  saves.write('a', bundleOf(1));
  await settle();
  await backend.fail();
  saves.failure.add({
    onSignal: (error) => {
      if (error === null) {
        saves.write('b', bundleOf(2));
      }
    },
  });

  let done = false;
  const flushed = saves.flush().then(() => {
    done = true;
  });
  await settle();
  await backend.succeed();
  expect(backend.commits.at(-1)).toEqual([['b', textOf(2)]]);
  expect(done).toBe(false);
  await backend.succeed();
  await flushed;
  expect(done).toBe(true);
});

test('很久没有写完时提示，不另开事务；后来写成功了再通知恢复', async () => {
  const { backend, saves, failures } = await open();
  vi.useFakeTimers();
  saves.write('a', bundleOf(1));
  await vi.advanceTimersByTimeAsync(9_999);
  expect(failures).toEqual([]);
  await vi.advanceTimersByTimeAsync(1);
  expect(failures.map((error) => error?.message)).toEqual(['存档很久没有写完。']);
  // 计时器不再发第二次；又有存档排上来时发。
  await vi.advanceTimersByTimeAsync(60_000);
  expect(failures).toHaveLength(1);
  saves.write('b', bundleOf(2));
  await vi.advanceTimersByTimeAsync(0);
  expect(failures).toHaveLength(2);
  expect(backend.commits).toHaveLength(1);

  vi.useRealTimers();
  await backend.succeed();
  expect(failures.at(-1)).toBeNull();
  expect(backend.commits).toHaveLength(2);
});

test('按时写完以后，不再提示写得慢', async () => {
  const { backend, saves, failures } = await open();
  vi.useFakeTimers();
  saves.write('a', bundleOf(1));
  await vi.advanceTimersByTimeAsync(0);
  void backend.succeed();
  await vi.advanceTimersByTimeAsync(60_000);
  expect(failures).toEqual([]);
});

test('一个事务一直没有结果时，以后每次存档都再发一次提示', async () => {
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
  const { backend, saves, failures } = await open();
  saves.write('a', bundleOf(1));
  await vi.advanceTimersByTimeAsync(10_000);
  expect(failures).toHaveLength(1);
  saves.write('a', bundleOf(2));
  await vi.advanceTimersByTimeAsync(0);
  expect(failures).toHaveLength(2);
  expect(failures[1]).toBeInstanceOf(SaveSlowError);
  expect(backend.commits).toHaveLength(1);
  // 终于写成功以后撤掉提示，之后正常存档不再提示。
  void backend.succeed();
  await vi.advanceTimersByTimeAsync(0);
  void backend.succeed();
  await vi.advanceTimersByTimeAsync(0);
  expect(failures.at(-1)).toBeNull();
  const count = failures.length;
  saves.write('a', bundleOf(3));
  await vi.advanceTimersByTimeAsync(0);
  expect(failures).toHaveLength(count);
});

test('leave 交出正在写的和还没写的全部内容，只交一次', async () => {
  const { backend, saves } = await open({ c: textOf(0) });
  saves.write('a', bundleOf(1));
  await settle();
  // a 在写；下面两个排队。
  saves.write('b', bundleOf(2));
  saves.delete('c');
  saves.leave();
  saves.leave();
  expect(backend.left).toHaveLength(1);
  expect(new Map(backend.left[0])).toEqual(
    new Map([
      ['a', textOf(1)],
      ['b', textOf(2)],
      ['c', null],
    ]),
  );
});

test('leave 以后不再提交，flush 抛错，之后的失败不提示', async () => {
  const { backend, saves, failures } = await open();
  saves.write('a', bundleOf(1));
  await settle();
  saves.write('b', bundleOf(1));
  saves.leave();
  await backend.fail();
  saves.write('a', bundleOf(2));
  await settle();
  await expect(saves.flush()).rejects.toThrow('离开过');
  expect(backend.commits).toHaveLength(1);
  expect(failures).toEqual([]);
});

test('flush 等着的途中离开了页面：那次写成了也抛错', async () => {
  const { backend, saves } = await open();
  saves.write('a', bundleOf(1));
  const flushed = expect(saves.flush()).rejects.toThrow('离开过');
  await settle();
  saves.leave();
  await backend.succeed();
  await flushed;
});

test('有没写成的内容时发出真，写成了或者离开了发出假', async () => {
  const { backend, saves } = await open();
  const seen: boolean[] = [];
  saves.unwritten.add({ onSignal: (value) => seen.push(value) });
  saves.write('a', bundleOf(1));
  saves.write('a', bundleOf(2));
  await settle();
  expect(seen).toEqual([true]);
  await backend.succeed();
  expect(seen).toEqual([true, false]);
  saves.write('a', bundleOf(3));
  await settle();
  await backend.fail();
  expect(seen).toEqual([true, false, true]);
  saves.leave();
  saves.write('a', bundleOf(4));
  expect(seen).toEqual([true, false, true, false]);
});

test('读入时只并进了内存的文件记成没写成功，flush 写进去，删掉的写成删除', async () => {
  const backend = new FakeBackend();
  backend.stored = new Map([['a', textOf(1)]]);
  const saves = new SaveStorage(
    Object.assign(backend, {
      unmerged: () => ({ names: ['a', 'gone'], error: new Error('满了') }),
    }),
  );
  await saves.loadAll();
  const done = saves.flush();
  await settle();
  await backend.succeed();
  await done;
  expect(backend.commits).toEqual([
    [
      ['a', textOf(1)],
      ['gone', null],
    ],
  ]);
});

test('空间不够从错误的原因链上认出来', () => {
  const quota = new DOMException('满了', 'QuotaExceededError');
  expect(isOutOfSpace(quota)).toBe(true);
  expect(isOutOfSpace(new Error('存档的事务失败', { cause: quota }))).toBe(true);
  expect(isOutOfSpace(new Error('别的'))).toBe(false);
  expect(isOutOfSpace(null)).toBe(false);
});

test('写进的文件带格式版本号，调用方的容器不变', async () => {
  const { saves } = await open();
  const bundle = bundleOf(7);
  saves.write('game.dat', bundle);
  expect(bundle.fields()).toEqual(['value']);
  const read = saves.read('game.dat');
  expect([read?.getInt('value'), read?.getInt(SAVE_FORMAT_KEY)]).toEqual([7, SAVE_FORMAT_VERSION]);
});

test('读旧文件和另存坏文件时内容原样，不补版本号', async () => {
  const { backend, saves } = await open({ 'game.dat': '{"value":7}' });
  expect(saves.read('game.dat')?.fields()).toEqual(['value']);
  saves.setAside('game.dat');
  await settle();
  expect(backend.commits).toEqual([
    [
      ['game.dat.damaged-1', '{"value":7}'],
      ['game.dat', null],
    ],
  ]);
});
