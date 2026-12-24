// service worker 的行为：装哪些、缓存怎样分版本、断网时给什么、什么时候清理。缓存和网络用假的。新写的。

import { createHash } from 'node:crypto';
import { describe, expect, test } from 'vitest';
import {
  removedServiceWorker,
  serviceWorker,
  type WorkerFile,
  type WorkerSettings,
} from './service-worker';

const ROOT = 'https://example.test/game/';
const OWN = 'pd|/game/|';

type Listener = (event: never) => void;

/** 一套假的浏览器：server 是服务器上现在有的文件，stores 是缓存。 */
function world() {
  const server = new Map<string, string>();
  const stores = new Map<string, Map<string, string>>();
  const asked: string[] = [];
  const state = {
    offline: false,
    full: false,
    broken: false,
    windows: [ROOT],
    waiting: null as unknown,
  };
  const listeners = new Map<string, Listener>();
  const calls = { skipped: 0, claimed: 0, unregistered: 0 };
  const scope: Parameters<typeof removedServiceWorker>[0] = {
    caches: {
      async open(name: string) {
        if (state.broken) throw new Error('UnknownError');
        const store = stores.get(name) ?? new Map<string, string>();
        stores.set(name, store);
        return {
          async match(url: string) {
            const body = store.get(url);
            return body === undefined ? undefined : new Response(body);
          },
          async put(url: string, response: Response) {
            if (state.full) throw new Error('QuotaExceededError');
            store.set(url, await response.text());
          },
          async keys() {
            return [...store.keys()].map((url) => ({ url }));
          },
        };
      },
      has: async (name: string) => stores.has(name),
      keys: async () => {
        if (state.broken) throw new Error('UnknownError');
        return [...stores.keys()];
      },
      delete: async (name: string) => stores.delete(name),
    },
    crypto,
    registration: {
      scope: ROOT,
      installing: null,
      get waiting() {
        return state.waiting;
      },
      unregister: async () => {
        calls.unregistered += 1;
        return true;
      },
    },
    clients: {
      claim: async () => {
        calls.claimed += 1;
      },
      matchAll: async () => state.windows.map((url) => ({ url })),
    },
    async fetch(input: string | Request) {
      const url = typeof input === 'string' ? input : input.url;
      asked.push(url);
      if (state.offline) throw new TypeError('offline');
      const path = url.slice(ROOT.length).replace(/\?.*$/, '');
      const body = server.get(path === '' || path.endsWith('/') ? `${path}index.html` : path);
      return new Response(body ?? 'not found', { status: body === undefined ? 404 : 200 });
    },
    skipWaiting: async () => {
      calls.skipped += 1;
    },
    addEventListener(type: string, listener: Listener) {
      listeners.set(type, listener);
    },
  };

  const dispatch = async (type: string, fields: object = {}): Promise<Response | undefined> => {
    const waits: Promise<unknown>[] = [];
    let response: Promise<Response> | undefined;
    const event = {
      ...fields,
      waitUntil: (work: Promise<unknown>) => waits.push(work),
      respondWith: (work: Promise<Response>) => {
        response = work;
      },
    };
    const listener = listeners.get(type);
    if (listener !== undefined) {
      Reflect.apply(listener, undefined, [event]);
    }
    const answer = response === undefined ? undefined : await response;
    await Promise.all(waits);
    return answer;
  };

  /** 发布一版：服务器换成这些文件，返回它的设置。later 里的文件用到才存。 */
  const publish = (
    files: Record<string, string>,
    later: readonly string[] = [],
  ): WorkerSettings => {
    server.clear();
    const list: WorkerFile[] = Object.entries(files).map(([path, body]) => {
      server.set(path, body);
      return {
        path,
        digest: createHash('sha256').update(body).digest('hex'),
        now: !later.includes(path),
      };
    });
    return { prefix: 'pd|', version: JSON.stringify(files).length.toString(36), files: list };
  };

  const run = (settings: WorkerSettings) => {
    listeners.clear();
    serviceWorker(scope, settings);
    const get = async (path: string, mode = 'cors'): Promise<string | undefined> => {
      const request = { url: `${ROOT}${path}`, method: 'GET', mode };
      return (await dispatch('fetch', { request }))?.text();
    };
    return {
      install: () => dispatch('install'),
      get,
      message: (data: unknown, ports: unknown[] = []) => dispatch('message', { data, ports }),
      name: `${OWN}${settings.version}`,
    };
  };

  return { server, stores, state, asked, calls, scope, publish, run, dispatch };
}

const FIRST = {
  'index.html': '<v1>',
  'assets/index-aaaaaaaa.js': 'one',
  'assets/lang-de-1111111111.json': 'de1',
  'original-assets/theme.2222222222.mp3': 'song',
};
const DE = 'assets/lang-de-1111111111.json';
const SONG = 'original-assets/theme.2222222222.mp3';
const LATER = [DE, SONG];
const SECOND = {
  'index.html': '<v2 longer>',
  'assets/index-bbbbbbbb.js': 'two',
  'assets/lang-de-3333333333.json': 'de2',
  'original-assets/theme.2222222222.mp3': 'song',
};
const LATER_2 = ['assets/lang-de-3333333333.json', 'original-assets/theme.2222222222.mp3'];

describe('装上和取文件', () => {
  test('装的时候只存标了现在就存的；装完马上启用', async () => {
    const w = world();
    const one = w.run(w.publish(FIRST, LATER));
    await one.install();
    const stored = [...(w.stores.get(one.name)?.keys() ?? [])];
    // 几个文件同时存，先后不定。
    expect(stored.toSorted((a, b) => a.localeCompare(b))).toEqual([
      `${ROOT}assets/index-aaaaaaaa.js`,
      `${ROOT}index.html`,
    ]);
    expect(w.calls.skipped).toBe(1);
  });

  test('用到过的文件断网时还取得到，没用到过的取不到', async () => {
    const w = world();
    const one = w.run(w.publish(FIRST, LATER));
    await one.install();
    await one.get('assets/lang-de-1111111111.json');
    w.state.offline = true;
    expect(await one.get('assets/lang-de-1111111111.json')).toBe('de1');
    await expect(one.get('original-assets/theme.2222222222.mp3')).rejects.toThrow('offline');
  });

  test('接管以前取过的文件，页面报上来以后补存', async () => {
    const w = world();
    const one = w.run(w.publish(FIRST, LATER));
    await one.install();
    await one.message({ type: 'keep', urls: [`${ROOT}${LATER[1]}`, 'https://example.test/other'] });
    w.state.offline = true;
    expect(await one.get(SONG)).toBe('song');
  });

  test('404 和内容对不上的应答不存', async () => {
    const w = world();
    const one = w.run(w.publish(FIRST, LATER));
    await one.install();
    w.server.delete(DE);
    expect(await one.get(DE)).toBe('not found');
    w.server.set(DE, '<html>');
    await one.get(DE);
    expect(w.stores.get(one.name)?.has(`${ROOT}${LATER[0]}`)).toBe(false);
  });

  test('缓存空间不够时照常给页面', async () => {
    const w = world();
    const one = w.run(w.publish(FIRST, LATER));
    await one.install();
    w.state.full = true;
    expect(await one.get(DE)).toBe('de1');
  });

  test('读缓存出错时，联网照常打开', async () => {
    const w = world();
    const one = w.run(w.publish(FIRST, LATER));
    await one.install();
    w.state.broken = true;
    expect(await one.get('', 'navigate')).toBe('<v1>');
    expect(await one.get('assets/index-aaaaaaaa.js')).toBe('one');
    expect(await one.get(DE)).toBe('de1');
  });

  test('目录的网址给它下面的 index.html，子目录页面断网时也打得开', async () => {
    const w = world();
    const files = { ...FIRST, 'original/index.html': '<game v1>' };
    const one = w.run(w.publish(files, LATER));
    await one.install();
    w.server.set('original/index.html', '<game newer>');
    expect(await one.get('original/', 'navigate')).toBe('<game newer>');
    w.state.offline = true;
    expect(await one.get('original/', 'navigate')).toBe('<game v1>');
    expect(await one.get('original/?keep=1', 'navigate')).toBe('<game v1>');
    expect(await one.get('', 'navigate')).toBe('<v1>');
  });

  test('缓存里的一版只给要过它的那个页面', async () => {
    const w = world();
    const files = { ...FIRST, 'original/index.html': '<game v1>' };
    const one = w.run(w.publish(files, LATER));
    await one.install();
    w.server.set('index.html', '<hub newer>');
    w.server.set('original/index.html', '<broken>');
    const answers: unknown[] = [];
    const port = { postMessage: (message: unknown) => answers.push(message) };
    await one.message({ type: 'use-stored', url: `${ROOT}original/?keep=1` }, [port]);
    expect(answers).toEqual([true]);
    expect(await one.get('', 'navigate')).toBe('<hub newer>');
    expect(await one.get('original/', 'navigate')).toBe('<game v1>');
    expect(await one.get('original/', 'navigate')).toBe('<broken>');
    await one.message({ type: 'use-stored', url: `${ROOT}nothing/` }, [port]);
    expect(answers).toEqual([true, false]);
  });

  test('页面要过以后，下一次打开给缓存里的一版，再下一次照常取服务器上的', async () => {
    const w = world();
    const one = w.run(w.publish(FIRST, LATER));
    await one.install();
    w.server.set('index.html', '<broken>');
    const answers: unknown[] = [];
    const port = { postMessage: (message: unknown) => answers.push(message) };
    await one.message({ type: 'use-stored', url: ROOT }, [port]);
    expect(answers).toEqual([true]);
    expect(await one.get('index.html')).toBe('<broken>');
    expect(await one.get('', 'navigate')).toBe('<v1>');
    expect(await one.get('', 'navigate')).toBe('<broken>');
  });

  test('有一个一开始就存的文件存不下来就整个不装，写了一半的缓存删掉', async () => {
    const w = world();
    const settings = w.publish(FIRST, LATER);
    w.server.delete('assets/index-aaaaaaaa.js');
    const one = w.run(settings);
    await expect(one.install()).rejects.toThrow('对不上');
    expect([...w.stores.keys()]).toEqual([]);
    expect(w.calls.skipped).toBe(0);
  });

  test('index.html 有网时取服务器上的，断网或服务器出错时用缓存的，查询串不影响', async () => {
    const w = world();
    const one = w.run(w.publish(FIRST, LATER));
    await one.install();
    w.server.set('index.html', '<newer>');
    expect(await one.get('', 'navigate')).toBe('<newer>');
    expect(await one.get('?keep=1', 'navigate')).toBe('<newer>');
    w.state.offline = true;
    expect(await one.get('', 'navigate')).toBe('<v1>');
    expect(await one.get('index.html?lang=de', 'navigate')).toBe('<v1>');
  });

  test('目录外面的请求和清单里没有的文件不管', async () => {
    const w = world();
    const one = w.run(w.publish(FIRST, LATER));
    const request = {
      url: 'https://example.test/other/index.html',
      method: 'GET',
      mode: 'navigate',
    };
    expect(await w.dispatch('fetch', { request })).toBeUndefined();
    expect(await one.get('nothing.txt')).toBeUndefined();
  });
});

describe('发布新版本', () => {
  async function updated(before: (w: ReturnType<typeof world>) => void = () => {}) {
    const w = world();
    const first = w.publish(FIRST, LATER);
    const one = w.run(first);
    await one.install();
    await one.message({ type: 'language', code: 'de' });
    await one.get(DE);
    await one.get(SONG);
    const second = w.publish(SECOND, LATER_2);
    before(w);
    w.asked.length = 0;
    const two = w.run(second);
    await two.install();
    return { w, one, two };
  }

  test('现在用的语言和用过的曲子换成新版；没变的文件不重新下载', async () => {
    const { w, two } = await updated();
    expect(w.asked).not.toContain(`${ROOT}original-assets/theme.2222222222.mp3`);
    w.state.offline = true;
    expect(await two.get('assets/lang-de-3333333333.json')).toBe('de2');
    expect(await two.get('', 'navigate')).toBe('<v2 longer>');
  });

  test('只带现在用的语言；换过语言以后原来那种不带', async () => {
    const w = world();
    const files = { ...FIRST, 'assets/lang-ko-4444444444.json': 'ko1' };
    const later = [...LATER, 'assets/lang-ko-4444444444.json'];
    const one = w.run(w.publish(files, later));
    await one.install();
    await one.get(DE);
    await one.get('assets/lang-ko-4444444444.json');
    await one.message({ type: 'language', code: 'ko' });
    const next = { ...SECOND, 'assets/lang-ko-5555555555.json': 'ko2' };
    const two = w.run(w.publish(next, [...LATER_2, 'assets/lang-ko-5555555555.json']));
    await two.install();
    w.state.offline = true;
    expect(await two.get('assets/lang-ko-5555555555.json')).toBe('ko2');
    await expect(two.get('assets/lang-de-3333333333.json')).rejects.toThrow('offline');
  });

  test('用过的文件取不到时照样装上', async () => {
    const { w, two } = await updated((w) => w.server.delete('assets/lang-de-3333333333.json'));
    expect(w.calls.skipped).toBe(2);
    w.state.offline = true;
    expect(await two.get('', 'navigate')).toBe('<v2 longer>');
  });

  test('旧页面还拿得到旧文件', async () => {
    const { w, two } = await updated();
    w.state.offline = true;
    expect(await two.get('assets/index-aaaaaaaa.js')).toBe('one');
  });

  test('只有一个当前版本的页面时才删旧缓存', async () => {
    const { w, one, two } = await updated();
    const entry = 'assets/index-bbbbbbbb.js';
    w.state.windows = [ROOT, `${ROOT}?tab=2`];
    await two.message({ type: 'clean', entry });
    expect(w.stores.has(one.name)).toBe(true);
    w.state.windows = [ROOT, 'https://example.test/other-project/'];
    await two.message({ type: 'clean', entry: 'assets/index-aaaaaaaa.js' });
    expect(w.stores.has(one.name)).toBe(true);
    w.state.waiting = {};
    await two.message({ type: 'clean', entry });
    expect(w.stores.has(one.name)).toBe(true);
    w.state.waiting = null;
    w.stores.set('pd|/elsewhere/|x', new Map());
    w.stores.set('other', new Map());
    await two.message({ type: 'clean', entry });
    expect([...w.stores.keys()].toSorted((a, b) => a.localeCompare(b))).toEqual([
      'other',
      'pd|/elsewhere/|x',
      two.name,
      `${OWN}language`,
    ]);
  });

  test('回答当前版本里有没有某个文件', async () => {
    const { two } = await updated();
    const answers: unknown[] = [];
    const port = { postMessage: (message: unknown) => answers.push(message) };
    await two.message({ type: 'has', entry: 'assets/index-aaaaaaaa.js' }, [port]);
    await two.message({ type: 'has', entry: 'assets/index-bbbbbbbb.js' }, [port]);
    expect(answers).toEqual([false, true]);
  });
});

test('撤掉用的版本删掉自己的缓存并注销，别人的缓存留着', async () => {
  const w = world();
  w.stores.set(`${OWN}a`, new Map());
  w.stores.set('other', new Map());
  removedServiceWorker(w.scope, { prefix: 'pd|' });
  await w.dispatch('install');
  await w.dispatch('activate');
  expect([...w.stores.keys()]).toEqual(['other']);
  expect(w.calls).toMatchObject({ skipped: 1, unregistered: 1 });
});
