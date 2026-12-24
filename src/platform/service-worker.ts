// service worker 本身：存打包产物，断网时从缓存给出。新写的。
// 打包脚本 scripts/offline.plugin.ts 把这个文件去掉类型和 export，接上文件清单，写成部署根目录下的 sw.js。
// 所以这里不能 import 任何东西，用到的值由参数给。页面那一端见 offline.ts。
//
// 缓存按版本分开，一个版本一个缓存。带内容哈希的文件（assets/、fonts/、original-assets/ 下的）网址就是内容，
// 在本项目的任何一个缓存里找到都能用，所以旧版本的页面还拿得到旧文件。别的文件（index.html 等）网址不随内容变，
// 有网时向服务器取，取不到才用当前版本缓存里的。

/** 清单里的一个文件。 */
export interface WorkerFile {
  /** 相对部署根目录的路径。 */
  readonly path: string;
  /** 内容的 SHA-256，十六进制。取到的内容对不上就不存。 */
  readonly digest: string;
  /** true：装 service worker 时就存。false：页面用到了才存。 */
  readonly now: boolean;
}

export interface WorkerSettings {
  /** 本项目的缓存名前缀。 */
  readonly prefix: string;
  /** 这一版的标识，由全部文件的内容算出。 */
  readonly version: string;
  readonly files: readonly WorkerFile[];
}

interface Extendable {
  waitUntil(work: Promise<unknown>): void;
}

interface FetchLike extends Extendable {
  readonly request: Request;
  respondWith(response: Promise<Response>): void;
}

interface MessageLike extends Extendable {
  readonly data: unknown;
  readonly ports: readonly { postMessage(message: unknown): void }[];
}

/** 浏览器里 service worker 全局对象上这里用到的部分。 */
export interface WorkerScope {
  readonly caches: {
    open(name: string): Promise<{
      match(url: string, options?: { ignoreVary: boolean }): Promise<Response | undefined>;
      put(url: string, response: Response): Promise<void>;
      keys(): Promise<readonly { readonly url: string }[]>;
    }>;
    has(name: string): Promise<boolean>;
    keys(): Promise<string[]>;
    delete(name: string): Promise<boolean>;
  };
  readonly crypto: {
    readonly subtle: { digest(name: string, data: ArrayBuffer): Promise<ArrayBuffer> };
  };
  readonly registration: {
    readonly scope: string;
    readonly installing: unknown;
    readonly waiting: unknown;
  };
  readonly clients: {
    claim(): Promise<void>;
    matchAll(options: {
      type: 'window';
      includeUncontrolled: boolean;
    }): Promise<readonly { readonly url: string }[]>;
  };
  fetch(url: string | Request, init?: RequestInit): Promise<Response>;
  skipWaiting(): Promise<void>;
  addEventListener(type: 'install' | 'activate', listener: (event: Extendable) => void): void;
  addEventListener(type: 'fetch', listener: (event: FetchLike) => void): void;
  addEventListener(type: 'message', listener: (event: MessageLike) => void): void;
}

/** 有网但很慢时，打开页面最多等服务器这么久，过了用缓存里的 index.html。 */
export const PAGE_TIMEOUT_MS = 4000;
/** 页面要过「下一次打开给缓存里的」以后，这么久没有打开就作废。 */
export const STORED_PAGE_MS = 10_000;

/**
 * 读本项目的缓存。读缓存出错（缓存坏了、浏览器不让用）一律当作没找到，网络照常走。
 * current 是当前版本的缓存名，skipped 是不属于哪个版本的那个缓存。
 */
function readers(scope: WorkerScope, own: string, current: string, skipped: string) {
  async function ownCaches(): Promise<string[]> {
    try {
      const names = (await scope.caches.keys()).filter(
        (name) => name.startsWith(own) && name !== skipped,
      );
      // 当前版本排在最前。
      return names.toSorted((a, b) => Number(b === current) - Number(a === current));
    } catch {
      return [];
    }
  }

  async function lookup(name: string, url: string): Promise<Response | undefined> {
    try {
      // 打开不存在的缓存会建出一个空的，所以先问有没有。
      if (!(await scope.caches.has(name))) {
        return undefined;
      }
      return await (await scope.caches.open(name)).match(url, { ignoreVary: true });
    } catch {
      return undefined;
    }
  }

  async function cached(url: string): Promise<Response | undefined> {
    for (const name of await ownCaches()) {
      const found = await lookup(name, url);
      if (found !== undefined) {
        return found;
      }
    }
    return undefined;
  }

  return { ownCaches, lookup, cached };
}

/** 应答是不是清单里写的那份内容。 */
async function matches(scope: WorkerScope, response: Response, file: WorkerFile): Promise<boolean> {
  if (response.status !== 200) {
    return false;
  }
  const bytes = await response.clone().arrayBuffer();
  const digest = new Uint8Array(await scope.crypto.subtle.digest('SHA-256', bytes));
  return Array.from(digest, (byte) => byte.toString(16).padStart(2, '0')).join('') === file.digest;
}

/** 目录里当作页面的文件名。 */
const INDEX = 'index.html';

// 网址在清单里对应的路径：去掉查询串和部署根，目录的网址指它下面的 index.html。部署根外面的是 null。
function pathOf(root: string, url: string): string | null {
  const [address = ''] = url.split(/[?#]/);
  if (!address.startsWith(root)) {
    return null;
  }
  const path = address.slice(root.length);
  return path === '' || path.endsWith('/') ? `${path}${INDEX}` : path;
}

function isPage(path: string): boolean {
  return path === INDEX || path.endsWith(`/${INDEX}`);
}

export function serviceWorker(scope: WorkerScope, settings: WorkerSettings): void {
  const { prefix, version, files } = settings;
  const root = scope.registration.scope;
  // 同一个域名下可以有几个部署目录，缓存名里带上目录，互不清理。
  const own = `${prefix}${new URL(root).pathname}|`;
  const current = `${own}${version}`;
  const known = new Map(files.map((file) => [file.path, file]));
  const hashed = (path: string): boolean => /^(assets|fonts|original-assets)\//.test(path);
  // 去掉文件名里的内容哈希。新旧两版里得到同一个结果的是同一个文件。
  const logical = (path: string): string => path.replace(/[.-][0-9a-f]{10}(?=\.\w+$)/, '');

  // 记着玩家用哪种语言的缓存，装新版本时只带这一种。它不属于哪个版本，清理旧版本时留着。
  const settingsCache = `${own}language`;
  const languageKey = `${root}language`;

  const { ownCaches, lookup, cached } = readers(scope, own, current, settingsCache);

  // 把清单里的一个文件放进当前版本的缓存。先从旧缓存里找，没有才下载。
  async function keep(file: WorkerFile): Promise<void> {
    const url = `${root}${file.path}`;
    const cache = await scope.caches.open(current);
    const here = await lookup(current, url);
    if (here !== undefined && (await matches(scope, here, file))) {
      return;
    }
    const old = await cached(url);
    if (old !== undefined && (await matches(scope, old, file))) {
      await cache.put(url, old);
      return;
    }
    // 带哈希的文件页面多半刚取过，用浏览器缓存里的。内容对不上时不经缓存再取一次。
    const modes: RequestCache[] = hashed(file.path) ? ['default', 'reload'] : ['reload'];
    for (const mode of modes) {
      const response = await scope.fetch(url, { cache: mode });
      if (await matches(scope, response, file)) {
        await cache.put(url, response);
        return;
      }
    }
    throw new Error(`${file.path} 取到的内容和清单对不上。`);
  }

  // 旧版本里听过的曲子和玩家现在用的语言的译文、字体。别的语言不带，不然只增不减。
  async function usedBefore(): Promise<WorkerFile[]> {
    const songs = new Set<string>();
    for (const name of await ownCaches()) {
      try {
        for (const { url } of await (await scope.caches.open(name)).keys()) {
          if (url.endsWith('.mp3')) {
            songs.add(logical(url.slice(root.length)));
          }
        }
      } catch {
        // 读不了这个缓存，里面的曲子用到时再下。
      }
    }
    const code = (await (await lookup(settingsCache, languageKey))?.text()) ?? '';
    const spoken = new RegExp(
      `^(assets/lang-${code}-[0-9a-f]{10}\\.json|fonts/${code}-\\d+\\.[0-9a-f]{10}\\.woff2)$`,
    );
    return files.filter(
      (file) => !file.now && (spoken.test(file.path) || songs.has(logical(file.path))),
    );
  }

  // 清单里标了 now 的少一个就不用这一版；用过的那些取不到就跳过，用到时再取。
  async function install(): Promise<void> {
    const existed = await scope.caches.has(current);
    const optional = await usedBefore();
    const results = await Promise.allSettled(files.filter((file) => file.now).map(keep));
    const failed = results.find((result) => result.status === 'rejected');
    if (failed !== undefined) {
      // 存不全就不用这一版，旧的照常。同名的缓存本来就在时（只改了 service worker 的代码）不删。
      if (!existed) {
        await scope.caches.delete(current);
      }
      throw failed.reason;
    }
    await Promise.allSettled(optional.map(keep));
    // 马上启用。开着的旧页面代码已经载入，不会被换掉；它要旧文件时旧缓存还在。
    await scope.skipWaiting();
  }

  // 有网时给服务器上的，取不到时给当前版本缓存里的。取到的不存：缓存里的要和同一版的其他文件配套。
  async function fresh(url: string, fallback: string, timeoutMs?: number): Promise<Response> {
    const spare = await lookup(current, fallback);
    try {
      const response = await scope.fetch(url, {
        cache: 'no-cache',
        ...(timeoutMs === undefined || spare === undefined
          ? {}
          : { signal: AbortSignal.timeout(timeoutMs) }),
      });
      if (response.status >= 500 && spare !== undefined) {
        return spare;
      }
      // 服务器转了地址时，导航请求不能直接用跟过去的应答，让浏览器自己转。
      return response.redirected ? Response.redirect(response.url) : response;
    } catch (error) {
      if (spare !== undefined) {
        return spare;
      }
      throw error;
    }
  }

  async function stored(event: FetchLike, path: string): Promise<Response> {
    const url = `${root}${path}`;
    const found = await cached(url);
    if (found !== undefined) {
      return found;
    }
    const response = await scope.fetch(event.request);
    const file = known.get(path);
    if (file !== undefined && response.status === 200) {
      const copy = response.clone();
      // 不让页面等着存完。存不进去（空间不够）时页面照常。
      event.waitUntil(
        (async () => {
          if (await matches(scope, copy, file)) {
            await (await scope.caches.open(current)).put(url, copy);
          }
        })().catch(() => {}),
      );
    }
    return response;
  }

  // 页面两次都取不到入口脚本时要过：这个页面下一次打开给缓存里完整的那一版。只管一次。
  let storedPage = { path: '', until: 0 };

  async function openStored(event: MessageLike, url: unknown): Promise<void> {
    const path = typeof url === 'string' ? pathOf(root, url) : null;
    const found =
      path !== null && isPage(path) && (await lookup(current, `${root}${path}`)) !== undefined;
    if (found) {
      storedPage = { path, until: Date.now() + STORED_PAGE_MS };
    }
    event.ports[0]?.postMessage(found);
  }

  // 记下玩家用哪种语言。
  async function remember(code: string): Promise<void> {
    if (/^[A-Za-z-]+$/.test(code)) {
      const cache = await scope.caches.open(settingsCache);
      await cache.put(languageKey, new Response(code));
    }
  }

  function onFetch(event: FetchLike): void {
    const { request } = event;
    const path = pathOf(root, request.url);
    if (request.method !== 'GET' || path === null) {
      return;
    }
    if (hashed(path)) {
      event.respondWith(stored(event, path));
    } else if (known.has(path)) {
      const url = `${root}${path}`;
      const page = isPage(path) && request.mode === 'navigate';
      const network = () => fresh(request.url, url, page ? PAGE_TIMEOUT_MS : undefined);
      if (page && path === storedPage.path && Date.now() < storedPage.until) {
        storedPage = { path: '', until: 0 };
        event.respondWith(lookup(current, url).then((found) => found ?? network()));
      } else {
        event.respondWith(network());
      }
    }
  }

  // 删掉别的版本的缓存。还开着别的标签页时不删：它可能还是旧版本的，要靠旧缓存。
  async function clean(entry: string): Promise<void> {
    // 发消息的页面不是当前版本的，不动。
    if (!known.has(entry)) {
      return;
    }
    const pages = await scope.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const old = (await ownCaches()).filter((name) => name !== current);
    // 又有新版本正在装时不动。要在列出缓存以后看：这时还没开始装的版本，它的缓存不在上面列出的里面。
    const { installing, waiting } = scope.registration;
    if (
      pages.filter((page) => page.url.startsWith(root)).length > 1 ||
      installing !== null ||
      waiting !== null
    ) {
      return;
    }
    await Promise.all(old.map((name) => scope.caches.delete(name)));
  }

  // 页面在 service worker 接管以前取过的文件，接管以后补存。
  async function keepUsed(urls: readonly unknown[]): Promise<void> {
    const wanted = urls.flatMap((url) => {
      const file =
        typeof url === 'string' && url.startsWith(root)
          ? known.get(url.slice(root.length))
          : undefined;
      return file === undefined || file.now ? [] : [file];
    });
    await Promise.allSettled(wanted.map(keep));
  }

  scope.addEventListener('install', (event) => {
    event.waitUntil(install());
  });
  scope.addEventListener('activate', (event) => {
    event.waitUntil(scope.clients.claim());
  });
  scope.addEventListener('fetch', onFetch);
  scope.addEventListener('message', (event) => {
    const data: object = typeof event.data === 'object' && event.data !== null ? event.data : {};
    const type: unknown = Reflect.get(data, 'type');
    const entry: unknown = Reflect.get(data, 'entry');
    const urls: unknown = Reflect.get(data, 'urls');
    const code: unknown = Reflect.get(data, 'code');
    if (type === 'keep' && Array.isArray(urls)) {
      event.waitUntil(keepUsed(urls));
    } else if (type === 'clean' && typeof entry === 'string') {
      event.waitUntil(clean(entry));
    } else if (type === 'has' && typeof entry === 'string') {
      // 页面问：当前版本里有没有这个文件。
      event.ports[0]?.postMessage(known.has(entry));
    } else if (type === 'language' && typeof code === 'string') {
      event.waitUntil(remember(code).catch(() => {}));
    } else if (type === 'use-stored') {
      event.waitUntil(openStored(event, Reflect.get(data, 'url')));
    }
  });
}

/**
 * 撤掉 service worker 时发布的版本：删掉本项目在这个目录下的缓存，注销自己。
 * 不拦请求，也不刷新开着的页面。
 */
export function removedServiceWorker(
  scope: WorkerScope & { registration: { unregister(): Promise<boolean> } },
  settings: Pick<WorkerSettings, 'prefix'>,
): void {
  const own = `${settings.prefix}${new URL(scope.registration.scope).pathname}|`;
  scope.addEventListener('install', (event) => {
    event.waitUntil(scope.skipWaiting());
  });
  scope.addEventListener('activate', (event) => {
    event.waitUntil(
      (async () => {
        const names = (await scope.caches.keys()).filter((name) => name.startsWith(own));
        await Promise.all(names.map((name) => scope.caches.delete(name)));
        await scope.registration.unregister();
      })(),
    );
  });
}
