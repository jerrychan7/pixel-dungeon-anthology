import { expect, test, vi } from 'vitest';
import { FONT_TIMEOUT_MS, loadUiFonts } from './load-fonts';

test('载入五个字体，一个失败时报告、等的时候再下一次，照常完成', async () => {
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
  const wait = loadUiFonts(
    { add: (face) => added.push(face), delete: () => true },
    (file) => `/assets/${file}`,
    Face,
    () => {},
    { urlOf: (file) => file, code: 'en' },
  );
  expect(made).toHaveLength(5);
  await new Promise((resolve) => setTimeout(resolve, 0));
  await wait();
  expect(made).toHaveLength(6);
  expect(made[0]).toEqual({ family: 'pd-font1x', source: 'url("/assets/font1x.woff2")' });
  expect(added).toHaveLength(4);
  expect(report).toHaveBeenCalledTimes(2);
  report.mockRestore();
});

test('时限从开始等的时候算；一直不返回就放行，晚到了再换上', async () => {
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
  const wait = loadUiFonts(
    { add: (face: string) => added.push(face), delete: () => true },
    (file) => file,
    Face,
    () => {
      lateCalls += 1;
    },
    { urlOf: (file) => file, code: 'en' },
  );
  // 图片还在下的这段时间不算。
  await vi.advanceTimersByTimeAsync(FONT_TIMEOUT_MS * 3);
  expect(vi.getTimerCount()).toBe(0);
  const loading = wait().then(() => {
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

test.each([
  ['en', []],
  ['zh', ['/r/fonts/zh-Hans-8.woff2', '/r/fonts/zh-Hans-10.woff2', '/r/fonts/zh-Hans-12.woff2']],
  ['ru', ['/r/fonts/ru-10.woff2', '/r/fonts/ru-12.woff2']],
])('%s 只取自己那一份像素字体', async (code, files) => {
  const sources: string[] = [];
  class Face {
    constructor(_family: string, source: string) {
      sources.push(source);
    }
    load(): Promise<string> {
      return Promise.resolve('');
    }
  }
  const wait = loadUiFonts(
    { add: () => {}, delete: () => {} },
    (file) => file,
    Face,
    () => {},
    {
      urlOf: (file) => `/r/${file}`,
      code,
    },
  );
  await wait();
  expect(sources.slice(5)).toEqual(files.map((file) => `url("${file}")`));
});
