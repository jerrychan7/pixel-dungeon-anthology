// 把存档接到浏览器上：传入浏览器的接口，切换标签页时重试没写成功的文件，离开和回到页面时保护存档。
// 这里的代码只能在浏览器里跑。

import { browserStorage } from './browser-storage';
import { pauseRunningGames } from './game-host';
import { guardUnload, watchPage } from './leave-page';
import { SaveOpener } from './SaveOpener';
import type { SaveStorage } from './SaveStorage';

let opener: SaveOpener | null = null;

function onOpened(saves: SaveStorage): void {
  guardUnload(window, saves);
  // 请浏览器不要在空间紧张时清掉存档。不等结果，拿不到许可也照常玩。
  navigator.storage.persist().catch(() => {});
  // 变成隐藏和重新可见时都重试：隐藏以后的那一次写入可能没有写成功。
  document.addEventListener('visibilitychange', () => {
    // 失败已经由 failure 通知界面。
    saves.flush().catch(() => {});
  });
}

// 应用启动时调用。返回 null 表示游戏已经在另一个标签页里打开，不能进游戏。
// 正在打开或者已经打开过时，得到的是同一个 SaveStorage，game（游戏的编号）只有第一次的起作用。
// 读入失败时抛错，界面提示玩家以后可以再调用一次。
// 浏览器缺少要用的接口时抛 UnsupportedBrowserError，重试没有用。
export function openBrowserSaves(game: string): Promise<SaveStorage | null> {
  if (opener === null) {
    const created = new SaveOpener({
      game,
      locks: navigator.locks,
      indexedDB: window.indexedDB,
      localStorage: browserStorage(),
      hidden: () => document.visibilityState === 'hidden',
      onOpened,
    });
    opener = created;
    watchPage(window, {
      leave: () => {
        try {
          pauseRunningGames();
        } catch (error) {
          // 存不成也要往下做：以前没写成的内容要留备份，锁要放。
          console.error(error);
        }
        created.leave();
      },
      reload: () => {
        window.location.reload();
      },
      visible: () => document.visibilityState === 'visible',
      nextFrame: (callback) => {
        window.requestAnimationFrame(callback);
      },
    });
  }
  return opener.open();
}
