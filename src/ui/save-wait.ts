// 要离开或者刷新页面以前等存档写完，最多等一段时间。新写的。

import { SaveSlowError } from '@platform/SaveStorage';
import type { Signal } from '@shared/Signal';

/** 最多等这么久。 */
export const SAVE_TIMEOUT_MS = 10_000;

let flush: () => Promise<void> = () => Promise.resolve();
let changes: Signal<boolean> | undefined;

/** 存档打开以后登记怎样等它写完。unwritten 是 SaveStorage 的同名信号。 */
export function setSaveFlush(wait: () => Promise<void>, unwritten?: Signal<boolean>): void {
  flush = wait;
  changes = unwritten;
}

/** 没写成的内容后来全部写进去时调用 listener。返回的函数停止接收。 */
export function onSavesWritten(listener: () => void): () => void {
  const signal = changes;
  const watcher = {
    onSignal: (unwritten: boolean): void => {
      // 信号是在写存档的途中发的，listener 放到外面执行，它抛错不打断写存档。
      if (!unwritten) {
        queueMicrotask(listener);
      }
    },
  };
  signal?.add(watcher);
  return () => {
    signal?.remove(watcher);
  };
}

/** 等存档写完。写不进去、或者过了 SAVE_TIMEOUT_MS 还没写完时抛错。写的那一步照常继续，只是不再等它。 */
export async function waitForSaves(): Promise<void> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const late = new Promise<never>((_resolve, reject) => {
    timer = setTimeout(() => {
      reject(new SaveSlowError('存档很久没有写完。'));
    }, SAVE_TIMEOUT_MS);
  });
  try {
    await Promise.race([flush(), late]);
  } finally {
    clearTimeout(timer);
  }
}

/**
 * 给退出按钮用：存档写完返回 true；没写成返回 false，由玩家选「留下」还是「仍然离开」。
 * 仍然离开时页面照常给没写完的内容留备份，浏览器不再问第二次，见 leave-site.ts。
 */
export async function savesWritten(): Promise<boolean> {
  try {
    await waitForSaves();
    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
}
