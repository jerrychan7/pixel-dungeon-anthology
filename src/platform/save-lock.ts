// 独占锁：同一时间只让一个标签页玩。每个标签页各有一份内存里的存档，同时玩会互相覆盖。

// navigator.locks 里用到的部分。
export interface LockRequester {
  request(
    name: string,
    options: { ifAvailable: true },
    callback: (lock: object | null) => Promise<void> | undefined,
  ): Promise<unknown>;
}

// 拿到时返回 true，并且一直拿着，直到页面关闭；别的标签页拿着时返回 false。
export function holdLock(locks: LockRequester, name: string): Promise<boolean> {
  return new Promise((resolve, reject) => {
    locks
      .request(name, { ifAvailable: true }, (lock) => {
        resolve(lock !== null);
        // 返回的 Promise 一直不结束，锁就一直不放。
        return lock === null ? undefined : new Promise<void>(() => {});
      })
      .catch(reject);
  });
}
