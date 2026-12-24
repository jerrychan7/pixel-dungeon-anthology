// 独占锁：同一时间只让一个标签页玩。每个标签页各有一份内存里的存档，同时玩会互相覆盖。

// navigator.locks 里用到的部分。
export interface LockRequester {
  request(
    name: string,
    options: { ifAvailable: true },
    callback: (lock: object | null) => Promise<void> | undefined,
  ): Promise<unknown>;
}

// 拿到时返回放锁的函数，不调用就一直拿着，直到页面关闭；别的标签页拿着时返回 null。
export function holdLock(locks: LockRequester, name: string): Promise<(() => void) | null> {
  return new Promise((resolve, reject) => {
    locks
      .request(name, { ifAvailable: true }, (lock) => {
        if (lock === null) {
          resolve(null);
          return undefined;
        }
        // 返回的 Promise 结束以前，锁一直不放。
        const held = Promise.withResolvers<undefined>();
        resolve(() => {
          held.resolve(undefined);
        });
        return held.promise;
      })
      .catch(reject);
  });
}
