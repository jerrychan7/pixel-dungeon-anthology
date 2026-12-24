// 换语言和重试时设置什么时候写、语言什么时候换、页面什么时候放开；页面不刷新。

import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { language, setLanguage } from '@shared/i18n';
import { appSettings } from './app-settings';
import {
  cancelRetry,
  onLanguageSwitched,
  retryLanguage,
  startLanguage,
  SWITCH_TIMEOUT_MS,
  switchLanguage,
  SwitchSaveError,
  wantedLanguage,
} from './language-session';
import { LanguageStaleError } from './load-language';
import { setSaveFlush } from './save-wait';

// 页面上的东西只用到这几样。
const faces = new Set<unknown>();
const root = { lang: 'en', dir: 'ltr' };

class Face {
  readonly family: string;
  constructor(family: string) {
    this.family = family;
  }
  load(): Promise<Face> {
    return Promise.resolve(this);
  }
}

let done: string[];
let cancel: AbortController;
let stop: () => void = () => {};
/** 请求过的地址，和每个请求收到的 signal。 */
let asked: { url: string; signal: AbortSignal | undefined }[];

const LIST = [
  { code: 'zh-Hans', file: 'lang/zh-Hans.json' },
  { code: 'ja', file: 'lang/ja.json' },
];

function answer(url: string): Response {
  return url.endsWith('list.json') ? Response.json(LIST) : Response.json({});
}

function online(respond: (url: string) => Response | Promise<Response> = answer): void {
  vi.stubGlobal('fetch', (url: string, init?: { signal?: AbortSignal }) => {
    asked.push({ url, signal: init?.signal });
    return Promise.resolve(respond(url));
  });
}

beforeEach(() => {
  done = [];
  asked = [];
  faces.clear();
  root.lang = 'en';
  cancel = new AbortController();
  setLanguage('en');
  vi.stubGlobal('window', { location: { reload: () => done.push('reload') } });
  vi.stubGlobal('document', { documentElement: root, fonts: faces });
  vi.stubGlobal('FontFace', Face);
  online();
  appSettings.setLanguage('en');
  startLanguage('', []);
  stop = onLanguageSwitched(() => {
    done.push(`switched:${language()}`);
  });
});

afterEach(() => {
  stop();
  setSaveFlush(() => Promise.resolve());
  setLanguage('en');
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

const change = (code: 'en' | 'zh-Hans' | 'ja') =>
  switchLanguage(code, {
    hold: () => {
      done.push('hold');
      return () => done.push('release');
    },
    signal: cancel.signal,
    downloaded: () => done.push('downloaded'),
  });

const pixelFamilies = () =>
  [...faces]
    .map((face) => (face instanceof Face ? face.family : ''))
    .toSorted((a, b) => a.localeCompare(b));

/** 什么都没换。 */
function unchanged(): void {
  expect([language(), wantedLanguage(), appSettings.language(), root.lang]).toEqual([
    'en',
    'en',
    'en',
    'en',
  ]);
  expect(faces.size).toBe(0);
}

test('存档写完、译文和字体下载到手才记下选择并换过去，不刷新页面', async () => {
  const written = Promise.withResolvers<undefined>();
  setSaveFlush(() => written.promise);
  const result = change('zh-Hans');
  await vi.waitFor(() => {
    expect(done).toContain('downloaded');
  });
  unchanged();
  written.resolve(undefined);
  expect(await result).toBe(true);
  expect(done).toEqual(['hold', 'downloaded', 'release', 'switched:zh-Hans']);
  expect([appSettings.language(), root.lang, wantedLanguage()]).toEqual([
    'zh-Hans',
    'zh-Hans',
    'zh-Hans',
  ]);
  expect(pixelFamilies()).toEqual(
    ['pd-pixel-8', 'pd-pixel-10', 'pd-pixel-12'].toSorted((a, b) => a.localeCompare(b)),
  );
});

test('换回英文时拿掉像素字体，不下载任何东西', async () => {
  await change('zh-Hans');
  asked = [];
  expect(await change('en')).toBe(true);
  expect([asked, faces.size, root.lang]).toEqual([[], 0, 'en']);
});

test('换的时候再点另一种语言不起作用，换完可以接着换', async () => {
  const written = Promise.withResolvers<undefined>();
  setSaveFlush(() => written.promise);
  const first = change('zh-Hans');
  expect(await change('ja')).toBe(false);
  written.resolve(undefined);
  expect(await first).toBe(true);
  expect(await change('ja')).toBe(true);
  expect([language(), pixelFamilies().length]).toEqual(['ja', 3]);
});

test('取消中止下载，什么都不换，迟到的结果不起作用', async () => {
  const late = Promise.withResolvers<Response>();
  online(() => late.promise);
  const result = change('zh-Hans');
  cancel.abort();
  expect(await result).toBe(false);
  expect(asked.length).toBeGreaterThan(0);
  expect(asked.every(({ signal }) => signal?.aborted === true)).toBe(true);
  late.resolve(Response.json({}));
  await new Promise((resolve) => setTimeout(resolve, 0));
  unchanged();
  expect(done).toEqual(['hold', 'release']);
  // 取消以后马上可以再选。
  online();
  cancel = new AbortController();
  expect(await change('ja')).toBe(true);
});

test('下载完以后取消不起作用', async () => {
  const written = Promise.withResolvers<undefined>();
  setSaveFlush(() => written.promise);
  const result = change('zh-Hans');
  await vi.waitFor(() => {
    expect(done).toContain('downloaded');
  });
  cancel.abort();
  written.resolve(undefined);
  expect(await result).toBe(true);
  expect(language()).toBe('zh-Hans');
});

test('下载失败时放开，什么都不换', async () => {
  online((url) => (url.endsWith('.woff2') ? new Response('', { status: 500 }) : Response.json({})));
  await expect(change('zh-Hans')).rejects.toThrow('500');
  unchanged();
  expect(done).toEqual(['hold', 'release']);
});

test('文件不在了时抛 LanguageStaleError', async () => {
  online(() => new Response('', { status: 404 }));
  await expect(change('zh-Hans')).rejects.toBeInstanceOf(LanguageStaleError);
  unchanged();
});

test('存档写不进去时放开，什么都不换，可以再点', async () => {
  setSaveFlush(() => Promise.reject(new Error('满了')));
  await expect(change('zh-Hans')).rejects.toBeInstanceOf(SwitchSaveError);
  unchanged();
  setSaveFlush(() => Promise.resolve());
  expect(await change('zh-Hans')).toBe(true);
});

test('存档一直写不完时到时间放开；以后写完了也不换', async () => {
  vi.useFakeTimers();
  const written = Promise.withResolvers<undefined>();
  setSaveFlush(() => written.promise);
  const failed = expect(change('zh-Hans')).rejects.toBeInstanceOf(SwitchSaveError);
  await vi.advanceTimersByTimeAsync(SWITCH_TIMEOUT_MS - 1);
  expect(done).toEqual(['hold', 'downloaded']);
  await vi.advanceTimersByTimeAsync(1);
  await failed;
  written.resolve(undefined);
  await vi.advanceTimersByTimeAsync(0);
  unchanged();
});

test('下载一直没有结果时到时间放开', async () => {
  vi.useFakeTimers();
  online(() => new Promise<Response>(() => {}));
  const failed = expect(change('zh-Hans')).rejects.toThrow('太久');
  await vi.advanceTimersByTimeAsync(SWITCH_TIMEOUT_MS);
  await failed;
  unchanged();
});

// 启动时要的是简中，没载到。
function failedAtStart(): void {
  startLanguage('?lang=zh', []);
  appSettings.setLanguage('en');
}

test('重试成功换过去，不写设置，不刷新页面', async () => {
  failedAtStart();
  expect(await retryLanguage()).toBe('switched');
  expect([done, language(), appSettings.language()]).toEqual([
    ['switched:zh-Hans'],
    'zh-Hans',
    'en',
  ]);
});

test('结果回来前提示收起了，不换', async () => {
  failedAtStart();
  const result = retryLanguage();
  cancelRetry();
  expect(await result).toBe('superseded');
  expect([done, language()]).toEqual([[], 'en']);
});

test('重试没回来时另外选了语言，重试的结果不盖掉它', async () => {
  failedAtStart();
  const slow = Promise.withResolvers<Response>();
  online((url) => (url.endsWith('list.json') ? slow.promise : answer(url)));
  const result = retryLanguage();
  expect(await change('ja')).toBe(true);
  slow.resolve(Response.json(LIST));
  expect(await result).toBe('superseded');
  expect(language()).toBe('ja');
});
