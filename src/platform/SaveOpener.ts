// 打开存档的流程：拿独占锁，再把全部文件读进内存。浏览器的接口由构造时传入，这里不直接用。

import { IndexedDbBackend, type DatabaseFactory } from './IndexedDbBackend';
import { holdLock, type LockRequester } from './save-lock';
import { SaveStorage } from './SaveStorage';

const DATABASE = 'pixel-dungeon-anthology';
const LOCK = 'pixel-dungeon-anthology-saves';

/** 浏览器没有存档要用的接口。重试没有用，要换浏览器或者换网址。 */
export class UnsupportedBrowserError extends Error {
  override readonly name = 'UnsupportedBrowserError';
}

export interface SaveEnvironment {
  /** 浏览器没有这个接口时是 undefined。 */
  readonly locks: LockRequester | undefined;
  readonly indexedDB: DatabaseFactory | undefined;
  /** 第一次打开成功时调用一次。 */
  onOpened(saves: SaveStorage): void;
}

export class SaveOpener {
  private readonly environment: SaveEnvironment;
  private locked = false;
  // 重试时用同一个：它记着上一次打开超时了，这一次要多等。
  private backend: IndexedDbBackend | null = null;
  private opening: Promise<SaveStorage | null> | null = null;

  constructor(environment: SaveEnvironment) {
    this.environment = environment;
  }

  // 正在打开或者已经打开时返回同一个：另建一个会有两份内存里的存档，互相覆盖。
  // 没拿到锁或者读入失败以后可以再调用一次；已经拿到的锁不会重新拿。
  open(): Promise<SaveStorage | null> {
    if (this.opening === null) {
      const opening = this.start();
      this.opening = opening;
      // 最先登记，所以调用方拿到结果时已经清掉了，可以立即重试。
      opening.then(
        (saves) => {
          if (saves === null) {
            this.opening = null;
          }
        },
        () => {
          this.opening = null;
        },
      );
    }
    return this.opening;
  }

  private async start(): Promise<SaveStorage | null> {
    const { locks, indexedDB } = this.environment;
    if (locks === undefined || indexedDB === undefined) {
      throw new UnsupportedBrowserError(
        '浏览器不支持存档要用的功能（navigator.locks 和 IndexedDB）。' +
          '浏览器太旧，或者网址是局域网里的 http 地址时会这样：要用 https 或者 localhost 打开。',
      );
    }
    if (!this.locked) {
      this.locked = await holdLock(locks, LOCK);
    }
    if (!this.locked) {
      return null;
    }

    this.backend ??= new IndexedDbBackend(indexedDB, DATABASE);
    const saves = new SaveStorage(this.backend);
    await saves.loadAll();
    this.environment.onOpened(saves);
    return saves;
  }
}
