// 要离开或者刷新页面以前等存档写完，最多等一段时间。新写的。

import { SaveSlowError } from '@platform/SaveStorage';

/** 最多等这么久。 */
export const SAVE_TIMEOUT_MS = 10_000;

let flush: () => Promise<void> = () => Promise.resolve();

/** 存档打开以后登记怎样等它写完。 */
export function setSaveFlush(wait: () => Promise<void>): void {
  flush = wait;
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
 * 仍然离开时页面照常给没写完的内容留备份；还有内容没写成时，浏览器自己还会再问一次。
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
