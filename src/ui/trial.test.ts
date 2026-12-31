import { afterEach, expect, test, vi } from 'vitest';
import { gameKey, siteKey } from '@shared/storage-names';

afterEach(() => {
  vi.unstubAllGlobals();
  vi.resetModules();
});

test('在浏览器外载入时不是测试局', async () => {
  expect((await import('./trial')).isTrial).toBe(false);
});

test('网站首页没有游戏挂载点，同样的试用参数也不会改变首页设置', async () => {
  vi.stubGlobal('window', { location: { search: '?webmcp=trial&lang=en' } });
  vi.stubGlobal('document', { querySelector: () => null });
  expect((await import('./trial')).isTrial).toBe(false);
});

test.each([
  ['', false],
  ['?lang=en', false],
  ['?webmcp', false],
  ['?webmcp=trial-run', false],
  ['?webmcp=TRIAL', false],
  ['?other=webmcp%3Dtrial', false],
  ['?webmcp=trial', true],
  ['?lang=de&webmcp=trial', true],
  ['?webmcp=off&webmcp=trial', true],
  ['?webmcp=trial&webmcp=off', true],
] as const)('启动时的查询串 %s 决定是否隔离，之后改地址不切换', async (search, trial) => {
  const location = new URL(`https://example.test/original/${search}`);
  const language = siteKey('language');
  const hero = gameKey('original', 'last_class');
  const saved = new Map([
    [language, 'de'],
    [hero, 'MAGE'],
  ]);
  const storage = vi.fn(() => ({
    getItem: (key: string) => saved.get(key) ?? null,
    setItem: (key: string, value: string) => saved.set(key, value),
  }));
  vi.stubGlobal('window', {
    location,
    get localStorage() {
      return storage();
    },
  });
  vi.stubGlobal('document', {
    querySelector: (selector: string) => (selector === '#app' ? {} : null),
  });

  expect((await import('./trial')).isTrial).toBe(trial);
  location.search = trial ? '' : '?webmcp=trial';
  const { appSettings } = await import('./app-settings');
  expect((await import('./trial')).isTrial).toBe(trial);
  expect(appSettings.language()).toBe(trial ? null : 'de');
  expect(appSettings.lastClass()).toBe(trial ? null : 'MAGE');
  appSettings.setLanguage('en');
  appSettings.setLastClass('WARRIOR');
  expect(appSettings.language()).toBe('en');
  expect(appSettings.lastClass()).toBe('WARRIOR');
  expect(storage).toHaveBeenCalledTimes(trial ? 0 : 1);
  expect(saved.get(language)).toBe(trial ? 'de' : 'en');
  expect(saved.get(hero)).toBe(trial ? 'MAGE' : 'WARRIOR');
});

test.each([false, true])('应用刷新：只有试用局恢复原入口（试用：%s）', async (trial) => {
  const initial = `https://example.test/sub/original/${trial ? '?webmcp=trial&lang=en' : ''}`;
  const changed = 'https://example.test/sub/original/?other=value';
  const reload = vi.fn();
  const location = Object.assign(new URL(initial), { reload });
  const replaceState = vi.fn((_state: unknown, _unused: string, href: string) => {
    location.href = href;
  });
  vi.stubGlobal('window', { location, history: { replaceState } });
  vi.stubGlobal('document', { querySelector: () => ({}) });
  const { reloadGamePage } = await import('./trial');
  location.href = changed;
  reloadGamePage();
  expect(location.href).toBe(trial ? initial : changed);
  expect(replaceState).toHaveBeenCalledTimes(trial ? 1 : 0);
  expect(reload).toHaveBeenCalledOnce();
  if (trial) expect(replaceState).toHaveBeenCalledBefore(reload);
});

test('浏览器忽略恢复试用地址的请求时不按普通局地址重载', async () => {
  const reload = vi.fn();
  const location = Object.assign(new URL('https://example.test/original/?webmcp=trial'), {
    reload,
  });
  vi.stubGlobal('window', { location, history: { replaceState: () => {} } });
  vi.stubGlobal('document', { querySelector: () => ({}) });
  const { reloadGamePage } = await import('./trial');
  location.search = '';
  reloadGamePage();
  expect(reload).not.toHaveBeenCalled();
});

test.each([
  ['?webmcp=trial', null],
  ['?webmcp=trial&seed=7', 7],
  ['?webmcp=trial&seed=0', 0],
  ['?webmcp=trial&seed=', null],
  ['?webmcp=trial&seed=abc', null],
  ['?webmcp=trial&seed=-1', null],
  ['?webmcp=trial&seed=1.5', null],
  // 普通局不看种子。
  ['?seed=7', null],
] as const)('查询串 %s 给出的种子是 %s', async (search, seed) => {
  vi.stubGlobal('window', { location: new URL(`https://example.test/original/${search}`) });
  vi.stubGlobal('document', { querySelector: () => ({}) });
  expect((await import('./trial')).trialSeed).toBe(seed);
});
