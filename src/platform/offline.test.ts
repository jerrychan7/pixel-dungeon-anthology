// 页面这一端：什么时候注册、什么时候注销、什么时候说有新版本。新写的。

import { afterEach, expect, test, vi } from 'vitest';
import { type OfflineOptions, startOffline } from './offline';

const ROOT = 'https://example.test/game/';

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

/** known 是启用着的版本里的入口脚本，served 是服务器上 index.html 的内容。 */
function setup(known: string, served: string, disabled = false) {
  const posted: unknown[] = [];
  const unregistered: string[] = [];
  const worker = {
    postMessage(message: { type: string; entry: string }, ports?: MessagePort[]) {
      posted.push(message);
      ports?.[0]?.postMessage(message.entry === known);
    },
  };
  const registration = { active: worker, update: vi.fn(async () => {}) };
  const container = {
    register: vi.fn(async () => registration),
    ready: Promise.resolve(registration),
    addEventListener: vi.fn(),
    getRegistrations: async () =>
      [ROOT, 'https://example.test/other/'].map((scope) => ({
        scope,
        unregister: async () => {
          unregistered.push(scope);
        },
      })),
  };
  const deleted: string[] = [];
  vi.stubGlobal('caches', {
    keys: async () => ['pixel-dungeon-anthology|/game/|a', 'other'],
    delete: async (name: string) => {
      deleted.push(name);
    },
  });
  const fetched: string[] = [];
  const onUpdate = vi.fn<() => void>();
  const shown: (() => void)[] = [];
  const options: OfflineOptions = {
    // 只用到这几个成员。
    // oxlint-disable-next-line eslint-js/no-restricted-syntax, typescript/no-unsafe-type-assertion
    container: container as unknown as ServiceWorkerContainer,
    disabled,
    root: ROOT,
    page: `${ROOT}original/index.html`,
    entry: 'assets/index-old.js',
    watchRequests: (listener) => {
      listener([`${ROOT}a`]);
    },
    watchLanguage: (listener) => {
      listener('de');
    },
    document: {
      visibilityState: 'visible',
      addEventListener: (_type, listener) => {
        shown.push(listener);
      },
    },
    fetch: async (url) => {
      fetched.push(url);
      return new Response(served);
    },
    onUpdate,
  };
  const show = () => {
    for (const listener of shown) {
      listener();
    }
  };
  return { options, container, fetched, posted, unregistered, deleted, onUpdate, show };
}

test('注册、报上用过的文件和语言', async () => {
  const s = setup('assets/index-old.js', '');
  await startOffline(s.options);
  expect(s.container.register).toHaveBeenCalledWith(`${ROOT}sw.js`, { updateViaCache: 'none' });
  expect(s.posted).toContainEqual({ type: 'keep', urls: [`${ROOT}a`] });
  expect(s.posted).toContainEqual({ type: 'clean', entry: 'assets/index-old.js' });
  expect(s.posted).toContainEqual({ type: 'language', code: 'de' });
});

test('启用着的版本和服务器都不用这个页面的脚本时说有新版本', async () => {
  const s = setup('assets/index-new.js', '<script src="./assets/index-new.js">');
  await startOffline(s.options);
  await vi.waitFor(() => {
    expect(s.onUpdate).toHaveBeenCalledOnce();
    expect(s.fetched).toContain(`${ROOT}original/index.html`);
  });
});

test.each([
  ['页面就是启用着的版本', 'assets/index-old.js', 'assets/index-new.js'],
  ['页面比启用着的版本新', 'assets/index-older.js', 'assets/index-old.js'],
])('%s时不提示', async (_name, known, served) => {
  const s = setup(known, served);
  await startOffline(s.options);
  await new Promise((resolve) => setTimeout(resolve, 20));
  expect(s.onUpdate).not.toHaveBeenCalled();
});

test('切回前台时再清一次旧缓存', async () => {
  const s = setup('assets/index-old.js', '');
  await startOffline(s.options);
  s.posted.length = 0;
  s.show();
  expect(s.posted).toContainEqual({ type: 'clean', entry: 'assets/index-old.js' });
});

test('取 index.html 失败时，切回前台再查', async () => {
  const s = setup('assets/index-new.js', '<script src="./assets/index-new.js">');
  const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
  const fetchPage = vi.fn(s.options.fetch).mockRejectedValueOnce(new TypeError('offline'));
  await startOffline({ ...s.options, fetch: fetchPage });
  await vi.waitFor(() => {
    expect(warn).toHaveBeenCalledOnce();
  });
  expect(s.onUpdate).not.toHaveBeenCalled();
  s.show();
  await vi.waitFor(() => {
    expect(s.onUpdate).toHaveBeenCalledOnce();
  });
});

test('开发服务器上不注册，只注销和删掉自己目录的', async () => {
  const s = setup('', '', true);
  await startOffline(s.options);
  expect(s.container.register).not.toHaveBeenCalled();
  expect(s.unregistered).toEqual([ROOT]);
  expect(s.deleted).toEqual(['pixel-dungeon-anthology|/game/|a']);
});

test('不支持或注册失败时不抛错', async () => {
  const s = setup('', '');
  await expect(startOffline({ ...s.options, container: undefined })).resolves.toBeUndefined();
  const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
  s.container.register.mockRejectedValueOnce(new Error('SecurityError'));
  await expect(startOffline(s.options)).resolves.toBeUndefined();
  expect(warn).toHaveBeenCalledOnce();
});
