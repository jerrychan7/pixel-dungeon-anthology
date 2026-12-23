// 换语言和重试时设置什么时候写、页面什么时候刷新。

import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { appSettings } from './app-settings';
import { retryLanguage, setSaveFlush, startLanguage, switchLanguage } from './language-session';

let done: string[];

beforeEach(() => {
  done = [];
  vi.stubGlobal('window', { location: { reload: () => done.push('reload') } });
  appSettings.setLanguage('en');
});

afterEach(() => {
  setSaveFlush(() => Promise.resolve());
  vi.unstubAllGlobals();
});

test('存档写完才记下选择并刷新', async () => {
  setSaveFlush(() => {
    done.push(`flush:${appSettings.language()}`);
    return Promise.resolve();
  });
  await switchLanguage('zh-Hans');
  expect([...done, appSettings.language()]).toEqual(['flush:en', 'reload', 'zh-Hans']);
});

test('存档写不进去时设置和页面都不动', async () => {
  setSaveFlush(() => Promise.reject(new Error('满了')));
  await expect(switchLanguage('zh-Hans')).rejects.toThrow('满了');
  expect([done, appSettings.language()]).toEqual([[], 'en']);
});

test('重试成功只刷新，不写设置', async () => {
  startLanguage('?lang=zh', []);
  appSettings.setLanguage('en');
  const list = [{ code: 'zh-Hans', file: 'zh.json' }];
  vi.stubGlobal('fetch', (url: string) =>
    Promise.resolve(Response.json(url.endsWith('list.json') ? list : {})),
  );
  expect(await retryLanguage()).toBe('loaded');
  expect([done, appSettings.language()]).toEqual([['reload'], 'en']);
});
