import { expect, test, vi } from 'vitest';
import { FONT_TIMEOUT_MS, loadUiFonts } from './load-fonts';

test('载入五个字体，一个失败时报告并照常完成', async () => {
  const report = vi.spyOn(console, 'error').mockImplementation(() => {});
  const made: { family: string; source: string }[] = [];
  const added: string[] = [];
  class Face {
    constructor(
      readonly family: string,
      readonly source: string,
    ) {
      made.push({ family, source });
    }
    load(): Promise<string> {
      return this.family === 'pd-font2x'
        ? Promise.reject(new Error('坏了'))
        : Promise.resolve(this.family);
    }
  }
  await loadUiFonts(
    { add: (face) => added.push(face) },
    (file) => `/assets/${file}`,
    Face,
    () => {},
  );
  expect(made).toHaveLength(5);
  expect(made[0]).toEqual({ family: 'pd-font1x', source: 'url("/assets/font1x.woff2")' });
  expect(added).toHaveLength(4);
  expect(report).toHaveBeenCalledOnce();
  report.mockRestore();
});

test('一直不返回的字体到时间就放行，晚到了再换上', async () => {
  vi.useFakeTimers();
  const report = vi.spyOn(console, 'warn').mockImplementation(() => {});
  const arrive: (() => void)[] = [];
  class Face {
    constructor(readonly family: string) {}
    load(): Promise<string> {
      return new Promise((resolve) => {
        arrive.push(() => {
          resolve(this.family);
        });
      });
    }
  }
  const added: string[] = [];
  let lateCalls = 0;
  let done = false;
  const loading = loadUiFonts(
    { add: (face: string) => added.push(face) },
    (file) => file,
    Face,
    () => {
      lateCalls += 1;
    },
  ).then(() => {
    done = true;
  });
  await vi.advanceTimersByTimeAsync(FONT_TIMEOUT_MS - 1);
  expect(done).toBe(false);
  await vi.advanceTimersByTimeAsync(1);
  await loading;
  expect(done).toBe(true);
  expect(added).toEqual([]);

  arrive[0]?.();
  await vi.advanceTimersByTimeAsync(0);
  expect(added).toEqual(['pd-font1x']);
  expect(lateCalls).toBe(1);
  report.mockRestore();
  vi.useRealTimers();
});
