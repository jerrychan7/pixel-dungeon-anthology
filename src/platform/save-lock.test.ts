import { expect, test } from 'vitest';
import { holdLock, type LockRequester } from './save-lock';

// 照浏览器的规则：回调返回的 Promise 结束以前，锁一直被占着。
class FakeLocks implements LockRequester {
  private readonly held = new Set<string>();

  async request(
    name: string,
    options: { ifAvailable: true },
    callback: (lock: object | null) => Promise<void> | undefined,
  ): Promise<void> {
    if (this.held.has(name)) {
      expect(options.ifAvailable).toBe(true);
      await callback(null);
      return;
    }
    this.held.add(name);
    await callback({ name });
    this.held.delete(name);
  }
}

function settle(): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, 0);
  });
}

test('第一个拿到并且一直拿着，第二个拿不到；放掉以后能拿到', async () => {
  const locks = new FakeLocks();
  const release = await holdLock(locks, 'saves');
  expect(release).not.toBeNull();
  await settle();
  expect(await holdLock(locks, 'saves')).toBeNull();
  expect(await holdLock(locks, '别的')).not.toBeNull();
  release?.();
  await settle();
  expect(await holdLock(locks, 'saves')).not.toBeNull();
});

test('申请本身出错时抛错', async () => {
  const locks: LockRequester = { request: () => Promise.reject(new Error('不允许')) };
  await expect(holdLock(locks, 'saves')).rejects.toThrow('不允许');
});
