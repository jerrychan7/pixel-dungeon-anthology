// 换语言和重试时设置什么时候写、页面什么时候刷新、页面什么时候被按住。

import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { appSettings } from './app-settings';
import {
  cancelRetry,
  retryLanguage,
  setSaveFlush,
  startLanguage,
  SWITCH_TIMEOUT_MS,
  switchLanguage,
} from './language-session';

let done: string[];

beforeEach(() => {
  done = [];
  vi.stubGlobal('window', { location: { reload: () => done.push('reload') } });
  startLanguage('', []);
  appSettings.setLanguage('en');
});

const hold = (): (() => void) => {
  done.push('hold');
  return () => done.push('release');
};

afterEach(() => {
  setSaveFlush(() => Promise.resolve());
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

test('存档写完才记下选择并刷新，刷新以前不放开', async () => {
  setSaveFlush(() => {
    done.push(`flush:${appSettings.language()}`);
    return Promise.resolve();
  });
  expect(await switchLanguage('zh-Hans', hold)).toBe(true);
  expect([...done, appSettings.language()]).toEqual(['hold', 'flush:en', 'reload', 'zh-Hans']);
});

test('等存档时再点另一种语言不起作用', async () => {
  const written = Promise.withResolvers<undefined>();
  setSaveFlush(() => written.promise);
  const first = switchLanguage('zh-Hans', hold);
  expect(await switchLanguage('ja', hold)).toBe(false);
  expect([done, appSettings.language()]).toEqual([['hold'], 'en']);
  written.resolve(undefined);
  expect(await first).toBe(true);
  // 页面刷新以前仍然不接受下一次。
  expect(await switchLanguage('ja', hold)).toBe(false);
  expect([done, appSettings.language()]).toEqual([['hold', 'reload'], 'zh-Hans']);
});

test('存档写不进去时放开，设置和页面都不动，可以再点', async () => {
  setSaveFlush(() => Promise.reject(new Error('满了')));
  await expect(switchLanguage('zh-Hans', hold)).rejects.toThrow('满了');
  expect([done, appSettings.language()]).toEqual([['hold', 'release'], 'en']);
  setSaveFlush(() => Promise.resolve());
  expect(await switchLanguage('zh-Hans', hold)).toBe(true);
});

test('存档一直写不完时到时间放开，不换语言；以后写完了也不换', async () => {
  vi.useFakeTimers();
  const written = Promise.withResolvers<undefined>();
  setSaveFlush(() => written.promise);
  const failed = expect(switchLanguage('zh-Hans', hold)).rejects.toThrow('没有写完');
  await vi.advanceTimersByTimeAsync(SWITCH_TIMEOUT_MS - 1);
  expect(done).toEqual(['hold']);
  await vi.advanceTimersByTimeAsync(1);
  await failed;
  written.resolve(undefined);
  await vi.advanceTimersByTimeAsync(0);
  expect([done, appSettings.language()]).toEqual([['hold', 'release'], 'en']);
  // 放开以后可以再点。
  expect(await switchLanguage('zh-Hans', hold)).toBe(true);
});

// 清单和语言文件都下载得到。
function online(): void {
  startLanguage('?lang=zh', []);
  appSettings.setLanguage('en');
  const list = [{ code: 'zh-Hans', file: 'zh.json' }];
  vi.stubGlobal('fetch', (url: string) =>
    Promise.resolve(Response.json(url.endsWith('list.json') ? list : {})),
  );
  setSaveFlush(() => {
    done.push('flush');
    return Promise.resolve();
  });
}

const save = (): void => {
  done.push('save');
};

test('重试成功先存档、等写完再刷新，不写设置', async () => {
  online();
  expect(await retryLanguage(save)).toBe('loaded');
  expect([done, appSettings.language()]).toEqual([['save', 'flush', 'reload'], 'en']);
});

test('结果回来前提示收起了，不刷新页面', async () => {
  online();
  const result = retryLanguage(save);
  cancelRetry();
  expect(await result).toBe('loaded');
  expect(done).toEqual([]);
});

test('等存档时提示收起了，不刷新页面', async () => {
  online();
  setSaveFlush(() => {
    cancelRetry();
    return Promise.resolve();
  });
  await retryLanguage(save);
  expect(done).toEqual(['save']);
});
