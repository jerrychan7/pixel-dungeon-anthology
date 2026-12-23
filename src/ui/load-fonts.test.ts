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
    { urlOf: (file) => file, code: 'en' },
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
    { urlOf: (file) => file, code: 'en' },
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
  await loadUiFonts(
    { add: () => {} },
    (file) => file,
    Face,
    () => {},
    {
      urlOf: (file) => `/r/${file}`,
      code,
    },
  );
  expect(sources.slice(5)).toEqual(files.map((file) => `url("${file}")`));
});
