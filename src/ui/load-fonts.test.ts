import { expect, test, vi } from 'vitest';
import { FONT_TIMEOUT_MS, loadUiFonts, preparePixelFonts } from './load-fonts';

test('载入五个原版字体和两个语言名字的字体，一个失败时报告、等的时候再下一次，照常完成', async () => {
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
  expect(made).toHaveLength(7);
  await new Promise((resolve) => setTimeout(resolve, 0));
  await wait();
  expect(made).toHaveLength(8);
  expect(made[0]).toEqual({ family: 'pd-font1x', source: 'url("/assets/font1x.woff2")' });
  expect(added).toHaveLength(6);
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
  expect(sources.slice(5)).toEqual(
    [...files, '/r/fonts/names-10.woff2', '/r/fonts/names-12.woff2'].map(
      (file) => `url("${file}")`,
    ),
  );
});

test('换语言时语言名字的字体留着，像素字体换成新语言的那一份', async () => {
  class Face {
    constructor(readonly family: string) {}
    load(): Promise<Face> {
      return Promise.resolve(this);
    }
  }
  const faces = new Set<Face>();
  const fonts = {
    add: (face: Face) => faces.add(face),
    delete: (face: Face) => faces.delete(face),
  };
  await loadUiFonts(
    fonts,
    (file) => file,
    Face,
    () => {},
    { urlOf: (file) => file, code: 'en' },
  )();
  const change = async (code: string) => {
    const use = await preparePixelFonts({
      fonts,
      urlOf: (file) => file,
      Face,
      code,
      request: () =>
        Promise.resolve({
          ok: true,
          status: 200,
          arrayBuffer: () => Promise.resolve(new ArrayBuffer(8)),
        }),
      signal: new AbortController().signal,
    });
    use();
    return Array.from(faces, (face) => face.family)
      .filter((family) => !family.startsWith('pd-font'))
      .toSorted((a, b) => a.localeCompare(b));
  };
  const names = ['pd-names-10', 'pd-names-12'];
  expect(await change('he')).toEqual([...names, 'pd-pixel-9']);
  expect(await change('zh-Hans')).toEqual(
    [...names, 'pd-pixel-8', 'pd-pixel-10', 'pd-pixel-12'].toSorted((a, b) => a.localeCompare(b)),
  );
  expect(await change('en')).toEqual(names);
});
