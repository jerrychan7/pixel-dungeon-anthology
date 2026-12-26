// 存档文件。启动时把全部文件读进内存，之后读、写、删都在内存里同步完成，再写进浏览器存储。
// 做法和原因见 [存取文件](/docs/research/original/dungeon-and-badges.md#存取文件)。
// 这个文件不碰浏览器的接口，真正的存取由构造时传入的 SaveBackend 做，浏览器里用的是 IndexedDbBackend.ts。

import { Signal } from '@shared/Signal';
import { Bundle } from './Bundle';

/** 读入时已经算在内容里、但还没写进浏览器存储的文件。 */
export interface Unmerged {
  readonly names: readonly string[];
  /** 当时没写进去的原因。 */
  readonly error: Error;
}

export interface SaveBackend {
  // loadAll 以后调用一次。
  unmerged?(): Unmerged | null;
  // 读出全部文件：文件名和内容。
  loadAll(): Promise<ReadonlyMap<string, string>>;
  // 在一个事务里写进这些文件，值是 null 的删掉。要么全部成功，要么一个都没改并且抛错。
  // 浏览器存储在读入以后被清空过时，改成写进 everything 返回的全部文件。
  commit(
    changes: ReadonlyMap<string, string | null>,
    everything: () => ReadonlyMap<string, string>,
  ): Promise<void>;
  // 页面要离开了。当场留备份并发起最后一次写入（changes 是空的时不写），以后的 commit 都不再写进存储。
  leave(
    changes: ReadonlyMap<string, string | null>,
    everything: () => ReadonlyMap<string, string>,
  ): void;
}

// 存档格式的版本号，整数。write 把它写进每个存档文件的最外层，见
// [格式版本号](/docs/research/original/dungeon-and-badges.md#格式版本号)。
// 新代码不能再正确读出旧文件时加一。把旧内容改成新格式的步骤写在读文件的地方，也就是 SaveStorage.read。
export const SAVE_FORMAT_VERSION = 1;
export const SAVE_FORMAT_KEY = 'saveFormat';

/** 存档是比正在运行的代码新的版本写的。这时不能写、删、合并任何存档内容，界面要玩家刷新页面。 */
export class SaveNewerError extends Error {
  override readonly name = 'SaveNewerError';
}

// write 把版本号放在最后，绝大多数文件看结尾就知道，不用把整个文件解析一遍。
const TRAILING_FORMAT = new RegExp(`"${SAVE_FORMAT_KEY}":(\\d+)\\}$`);

/**
 * 这个文件内容的 saveFormat 是不是比 SAVE_FORMAT_VERSION 大。没有这一项、不是整数、内容不是
 * 完整的 JSON 都返回 false：坏文件照原来读坏文件的办法处理。
 */
export function isNewerSave(text: string): boolean {
  const trailing = TRAILING_FORMAT.exec(text.slice(-40))?.[1];
  // 结尾这样写的完整 JSON，这一项一定在最外层；不完整的本来就不算新版本。
  if (trailing !== undefined && Number(trailing) <= SAVE_FORMAT_VERSION) {
    return false;
  }
  if (!text.includes(`"${SAVE_FORMAT_KEY}"`)) {
    return false;
  }
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    return false;
  }
  if (typeof data !== 'object' || data === null || Array.isArray(data)) {
    return false;
  }
  const format: unknown = Reflect.get(data, SAVE_FORMAT_KEY);
  return Number.isInteger(format) && Number(format) > SAVE_FORMAT_VERSION;
}

// 一个事务过了这么久还没有结果，就提示玩家。
const SLOW_MS = 10_000;

/** 存档的数据库打不开。界面按类认出它，换成玩家的语言。 */
export class SaveOpenError extends Error {
  override readonly name = 'SaveOpenError';
}

/** 存档很久没有写完。 */
export class SaveSlowError extends Error {
  override readonly name = 'SaveSlowError';
}

/** 错误的原因链上有没有「浏览器存储空间不够」。 */
export function isOutOfSpace(error: unknown): boolean {
  let current = error;
  while (current instanceof Error) {
    if (current.name === 'QuotaExceededError') {
      return true;
    }
    current = current.cause;
  }
  return false;
}

export class SaveStorage {
  // 写进浏览器存储失败，或者很久没有结果时发出错误，以后又写成功时发出 null。界面用它提示玩家。
  // 很久没有结果以后，每次再写、删文件都再发一次，直到写成功或者明确失败。
  readonly failure = new Signal<Error | null>();
  // 有没有还没写成功的内容，变化时发出。页面用它决定关闭以前要不要让浏览器问一句。
  readonly unwritten = new Signal<boolean>();

  private readonly backend: SaveBackend;
  // loadAll 成功以前是 null。
  private files: Map<string, string> | null = null;
  // 改过或者删掉、还没有写成功的文件名。内容在写的那一刻从 files 里取，所以总是最新的。
  private readonly unsaved = new Set<string>();
  // 正在写的那个事务里的文件名。
  private writing: readonly string[] = [];
  private hadUnwritten = false;
  // 调用过 leave，或者写的时候发现存档是新版本写的。以后不再写进浏览器存储。
  private stopped = false;
  private lastError: Error | null = null;

  // 正在写的那一轮。同一时间只有一个事务，先后才不会乱。
  private running: Promise<void> | null = null;
  // 这一轮写完以后要不要再写一次。
  private again = false;

  constructor(backend: SaveBackend) {
    this.backend = backend;
  }

  // 失败时抛错，可以再调用一次重试。成功以后不能再调用：再读会盖掉内存里还没写成功的内容。
  async loadAll(): Promise<void> {
    const loaded = await this.backend.loadAll();
    if (this.files !== null) {
      throw new Error('SaveStorage.loadAll：已经读过了。');
    }
    this.files = new Map(loaded);
    // 记成没写成功。由打开存档的一方调用 flush 去写，写不进时照常发出 failure。
    for (const name of this.backend.unmerged?.()?.names ?? []) {
      this.unsaved.add(name);
    }
  }

  newBundle(): Bundle {
    return new Bundle();
  }

  // 只有文件不存在时返回 null，内容坏了时抛错。
  read(name: string): Bundle | null {
    const text = this.loadedFiles().get(name);
    if (text === undefined) {
      return null;
    }
    const bundle = Bundle.read(text);
    if (bundle === null) {
      throw new Error(`SaveStorage.read：文件 ${name} 的内容坏了。`);
    }
    return bundle;
  }

  // 返回只表示内存里已经更新，不表示已经写进浏览器存储。
  write(name: string, bundle: Bundle): void {
    const files = this.loadedFiles();
    // 在副本上加版本号，调用方的容器不变。
    const stamped = bundle.shallowCopy();
    stamped.put(SAVE_FORMAT_KEY, SAVE_FORMAT_VERSION);
    files.set(name, Bundle.write(stamped));
    this.changed(name);
  }

  // 返回文件原来在不在。
  delete(name: string): boolean {
    const existed = this.loadedFiles().delete(name);
    if (existed) {
      this.changed(name);
    }
    return existed;
  }

  // 把读不出来的文件原样另存一份，再删掉原来的。
  setAside(name: string): void {
    const files = this.loadedFiles();
    const text = files.get(name);
    if (text === undefined) {
      throw new Error(`SaveStorage.setAside：没有文件 ${name}。`);
    }
    let number = 1;
    while (files.has(`${name}.damaged-${number}`)) {
      number += 1;
    }
    const copy = `${name}.damaged-${number}`;
    files.set(copy, text);
    files.delete(name);
    this.changed(copy);
    this.changed(name);
  }

  // 页面要离开时调用：没写成功的和正在写的文件一起交给 backend 写最后一次。以后内存里照常读写，
  // 但不再写进浏览器存储：离开以后别的页面可能接着玩，回来的这个页面内容是旧的。
  leave(): void {
    if (this.stopped) {
      return;
    }
    this.stopped = true;
    const names = [...new Set([...this.writing, ...this.unsaved])];
    const changes = this.files === null ? new Map<string, null>() : this.latest(names);
    this.backend.leave(changes, () => this.files ?? new Map<string, string>());
    this.track();
  }

  // 等所有还没写成功的文件写完，包括以前失败的。仍然写不进去时抛错。
  // 页面离开过时也抛错，包括等的途中离开的：调用它的一方不能再接着换页。
  // 发现存档是新版本写的以后同样抛错。
  async flush(): Promise<void> {
    // 写成功的通知里可能又写了文件，那不是失败，接着等。
    do {
      this.refuseAfterLeave();
      await this.save();
      this.refuseAfterLeave();
    } while (this.lastError === null && this.unsaved.size > 0);
    if (this.lastError !== null) {
      throw this.lastError;
    }
  }

  private refuseAfterLeave(): void {
    // 发现新版本的那一次抛 SaveNewerError，和其他写失败一样。
    if (this.lastError instanceof SaveNewerError) {
      throw this.lastError;
    }
    if (this.stopped) {
      throw new Error('页面已经离开过，不再写存档。');
    }
  }

  private loadedFiles(): Map<string, string> {
    if (this.files === null) {
      throw new Error('SaveStorage：还没有读入存档，不能读写。');
    }
    return this.files;
  }

  private changed(name: string): void {
    this.unsaved.add(name);
    this.track();
    // 一个事务一直没有结果时，后面的存档都排在它后面，不会再有别的通知。玩家可能已经关掉了提示，
    // 这里再发一次。事务明确失败的情况不用管：下一次写失败时照常发。
    if (this.lastError instanceof SaveSlowError) {
      this.report(this.lastError);
    }
    void this.save();
  }

  private save(): Promise<void> {
    this.again = true;
    this.running ??= this.run();
    return this.running;
  }

  // 不会抛错：失败记在 lastError 里，没写成功的文件名放回 unsaved，等下一次 save 重试。
  private async run(): Promise<void> {
    // 等当前这段同步代码执行完，这样接连写的游戏文件和关卡文件会进同一个事务。
    await Promise.resolve();
    while (!this.stopped && this.again && this.unsaved.size > 0) {
      this.again = false;
      const names = [...this.unsaved];
      this.unsaved.clear();
      this.writing = names;
      // 只提示，不另开事务：这一个以后仍然可能写成功，两个事务同时写，先后就乱了。
      const slow = setTimeout(() => {
        this.report(new SaveSlowError('存档很久没有写完。'));
      }, SLOW_MS);
      try {
        // 必须一个事务写完再开始下一个。
        await this.backend.commit(this.latest(names), () => this.loadedFiles());
        this.report(null);
      } catch (error) {
        for (const name of names) {
          this.unsaved.add(name);
        }
        this.report(error instanceof Error ? error : new Error(String(error)));
        // 放在 report 后面：停下以后 report 什么也不发。
        if (error instanceof SaveNewerError) {
          this.stopped = true;
        }
      } finally {
        clearTimeout(slow);
        this.writing = [];
        this.track();
      }
    }
    // 和上面的判断之间不能有 await，否则中间调用的 save 会以为还在写，而实际没有人写。
    this.running = null;
  }

  private latest(names: readonly string[]): Map<string, string | null> {
    const files = this.loadedFiles();
    return new Map(names.map((name) => [name, files.get(name) ?? null]));
  }

  // 停下以后一律当作没有：离开时剩下的已经交给 leave，发现新版本时不会再写，都不该拦着刷新。
  private track(): void {
    const now = !this.stopped && (this.writing.length > 0 || this.unsaved.size > 0);
    if (now !== this.hadUnwritten) {
      this.hadUnwritten = now;
      this.unwritten.dispatch(now);
    }
  }

  private report(error: Error | null): void {
    // 离开以后的失败不提示：回来时页面整个刷新。
    if (this.stopped) {
      return;
    }
    const recovered = error === null && this.lastError !== null;
    this.lastError = error;
    if (error !== null || recovered) {
      // 放到外面执行：监听者抛错时，不能打断写存档。
      queueMicrotask(() => {
        this.failure.dispatch(error);
      });
    }
  }
}
