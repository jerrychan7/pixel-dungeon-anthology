import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { language, setLanguage } from '@shared/i18n';
import { t } from '@ui/i18n';
import { loadLanguage, probeLanguage, type Fetch } from './load-language';

const root = { lang: '', dir: '' };
const answer =
  (data: unknown, ok = true): Fetch =>
  () =>
    Promise.resolve({ ok, status: ok ? 200 : 404, json: () => Promise.resolve(data) });

beforeEach(() => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
});

afterEach(() => {
  setLanguage('en');
});

test('载到就用它；和程序版本不一致的键显示英文，不抛错', async () => {
  const json = {
    ui: {
      // drop 缺了；多出来的键没人查；loadFailed 要了一个程序不给的参数。
      ActionLabel: { drink: '饮用', gone: '旧键' },
      Language: { loadFailed: '{oldName}没有载入成功', retry: { nested: '形状变了' } },
    },
    'removed/dir': {},
  };
  expect(await loadLanguage('zh-Hans', 'x.json', answer(json), root)).toBe(true);
  expect([language(), root.lang]).toEqual(['zh-Hans', 'zh-Hans']);
  expect([t('ActionLabel.drink'), t('ActionLabel.drop'), t('Language.retry')]).toEqual([
    '饮用',
    'DROP',
    'Retry',
  ]);
  expect(t('Language.loadFailed', { name: 'X' })).toBe("Couldn't load X. Showing English.");
});

test.each([
  ['状态码不对', answer({}, false)],
  ['不是对象', answer([1])],
  ['里面有数字', answer({ ui: { ActionLabel: { drink: 1 } } })],
  ['连不上', (() => Promise.reject(new TypeError('offline'))) satisfies Fetch],
])('%s：用英文', async (_, request) => {
  expect(await loadLanguage('zh-Hans', 'x.json', request, root)).toBe(false);
  expect([language(), root.lang, t('ActionLabel.drink')]).toEqual(['en', 'en', 'DRINK']);
});

test('超时也用英文', async () => {
  vi.spyOn(AbortSignal, 'timeout').mockReturnValue(AbortSignal.abort(new Error('timeout')));
  const hang: Fetch = (_url, { signal }) =>
    Promise.reject(new Error('超时', { cause: signal.reason }));
  expect(await loadLanguage('zh-Hans', 'x.json', hang, root)).toBe(false);
});

test('重试先重新取清单，再按清单里的文件名下载', async () => {
  const list = [{ code: 'zh-Hans', file: 'assets/new.json' }];
  const serve =
    (files: Readonly<Record<string, unknown>>): Fetch =>
    (url) =>
      Promise.resolve({
        ok: url in files,
        status: url in files ? 200 : 404,
        json: () => Promise.resolve(files[url]),
      });
  const probe = (files: Readonly<Record<string, unknown>>) =>
    probeLanguage('zh-Hans', '/sub/', 'languages.json', 'assets/new.json', serve(files));
  const manifest = { '/sub/languages.json': list };
  expect(await probe({ ...manifest, '/sub/assets/new.json': {} })).toEqual({});
  // 清单里的文件不在、清单里没有这种语言、清单不在：页面是旧版本的。
  expect(await probe(manifest)).toBe('stale');
  expect(await probe({ '/sub/languages.json': [] })).toBe('stale');
  expect(await probe({})).toBe('stale');
  expect(await probe({ ...manifest, '/sub/assets/new.json': [1] })).toBe('failed');
  // 清单里的文件换了名字：部署了新版本，新译文不配给这个页面。
  const renamed = [{ code: 'zh-Hans', file: 'assets/newer.json' }];
  expect(await probe({ '/sub/languages.json': renamed, '/sub/assets/newer.json': {} })).toBe(
    'stale',
  );
  const offline: Fetch = () => Promise.reject(new TypeError('offline'));
  expect(await probeLanguage('zh-Hans', '/', 'languages.json', 'assets/new.json', offline)).toBe(
    'failed',
  );
});
