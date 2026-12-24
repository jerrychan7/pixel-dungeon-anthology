import { afterEach, expect, test, vi } from 'vitest';
import { SAVE_TIMEOUT_MS, savesWritten, setSaveFlush } from './save-wait';

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

test('存档写完返回真', async () => {
  setSaveFlush(() => Promise.resolve());
  expect(await savesWritten()).toBe(true);
});

test('写不进去返回假', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  setSaveFlush(() => Promise.reject(new Error('满了')));
  expect(await savesWritten()).toBe(false);
});

test('一直写不完时，满 10 秒返回假，不提前', async () => {
  vi.useFakeTimers();
  vi.spyOn(console, 'error').mockImplementation(() => {});
  setSaveFlush(() => new Promise(() => {}));
  let result: boolean | null = null;
  void savesWritten().then((written) => {
    result = written;
  });
  await vi.advanceTimersByTimeAsync(9999);
  expect(result).toBeNull();
  await vi.advanceTimersByTimeAsync(1);
  expect([result, SAVE_TIMEOUT_MS]).toEqual([false, 10_000]);
});
