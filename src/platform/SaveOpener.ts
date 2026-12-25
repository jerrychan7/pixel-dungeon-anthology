// 打开存档的流程：拿独占锁，再把全部文件读进内存。浏览器的接口由构造时传入，这里不直接用。

import { gameKey, saveDatabaseName, saveLockName } from '@shared/storage-names';
import { IndexedDbBackend, type DatabaseFactory } from './IndexedDbBackend';
import { Leftovers, type LeftoverStore } from './leftovers';
import { holdLock, type LockRequester } from './save-lock';
import { SaveNewerError, SaveStorage } from './SaveStorage';

/** 浏览器没有存档要用的接口。重试没有用，要换浏览器或者换网址。 */
export class UnsupportedBrowserError extends Error {
  override readonly name = 'UnsupportedBrowserError';
}

export interface SaveEnvironment {
  /** 游戏的编号，数据库、锁和备份的名字里带着它。 */
  readonly game: string;
  /** 浏览器禁止存储时是 null。 */
  readonly localStorage: LeftoverStore | null;
  /** 浏览器没有这个接口时是 undefined。 */
  readonly locks: LockRequester | undefined;
  readonly indexedDB: DatabaseFactory | undefined;
  /** 页面现在是不是隐藏着。 */
  readonly hidden?: () => boolean;
  /** 第一次打开成功时调用一次。 */
  onOpened(saves: SaveStorage): void;
}

export class SaveOpener {
  private readonly environment: SaveEnvironment;
  private release: (() => void) | null = null;
  private saves: SaveStorage | null = null;
  // 调用过 leave。
  private left = false;
  // 重试时用同一个：它记着上一次超时了，这一次要多等。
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

  // 等待期间 left 可能被 leave 改掉，写成方法，类型检查才不会当它一直是假。
  private hasLeft(): boolean {
    return this.left;
  }

  private async start(): Promise<SaveStorage | null> {
    const { locks, indexedDB } = this.environment;
    if (locks === undefined || indexedDB === undefined) {
      throw new UnsupportedBrowserError(
        '浏览器不支持存档要用的功能（navigator.locks 和 IndexedDB）。' +
          '浏览器太旧，或者网址是局域网里的 http 地址时会这样：要用 https 或者 localhost 打开。',
      );
    }
    const { game } = this.environment;
    this.release ??= await holdLock(locks, saveLockName(game));
    // 等锁的时候页面离开了：锁放掉，什么都不再做。页面回来时整个刷新，所以这里一直不给结果。
    if (this.hasLeft()) {
      this.release?.();
      return new Promise(() => {});
    }
    if (this.release === null) {
      return null;
    }

    this.backend ??= new IndexedDbBackend(
      indexedDB,
      saveDatabaseName(game),
      new Leftovers(this.environment.localStorage, gameKey(game, 'backup:')),
      crypto.randomUUID(),
      this.environment.hidden,
    );
    const saves = new SaveStorage(this.backend);
    try {
      await saves.loadAll();
    } catch (error) {
      // 离开以后不许写，并备份的事务因此失败。
      if (!this.hasLeft()) {
        // 这个页面以后什么都不写，不占着锁：别的标签页里可能是能读这份存档的新版本。
        if (error instanceof SaveNewerError) {
          this.releaseLock();
        }
        throw error;
      }
    }
    if (this.hasLeft()) {
      return new Promise(() => {});
    }
    this.saves = saves;
    // 玩的途中发现存档是新版本写的，同样不再占着锁。
    saves.failure.add({
      onSignal: (error) => {
        if (error instanceof SaveNewerError) {
          this.releaseLock();
        }
      },
    });
    this.environment.onOpened(saves);
    // 读入时可能有只并进了内存的内容，这时写一次；没有就什么也不做。放在 onOpened 以后，
    // 那里接上的监听者才收得到。
    saves.flush().catch(() => {});
    return saves;
  }

  private releaseLock(): void {
    this.release?.();
    this.release = null;
  }

  // 页面要离开时调用：写最后一次存档、不许再写、放锁。次序不能换，放锁以后别的页面就会读存档。
  // 之后这个对象不能再用。
  leave(): void {
    this.left = true;
    if (this.saves !== null) {
      this.saves.leave();
    } else {
      // 还在读：没有要写的，只是不许再写。
      this.backend?.leave(new Map(), () => new Map());
    }
    this.release?.();
  }
}
