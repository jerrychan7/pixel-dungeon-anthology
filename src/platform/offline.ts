// 页面这一端：注册 service worker，告诉它这个页面用过哪些文件，发现新版本时通知界面。新写的。
// service worker 本身见 service-worker.ts。

import { CACHE_PREFIX, WORKER_FILE } from '../shared/offline';

export interface OfflineOptions {
  /** 浏览器的 navigator.serviceWorker。不支持或页面不安全（局域网的 http）时没有。 */
  readonly container: ServiceWorkerContainer | undefined;
  /** 开发服务器，或者 service worker 已经撤掉：不注册，并注销以前注册的。 */
  readonly disabled: boolean;
  /** 部署根的网址，以 / 结尾。 */
  readonly root: string;
  /** 这个页面自己的 HTML 文件的网址，查新版本时取它。 */
  readonly page: string;
  /** 这个页面的入口脚本相对 root 的路径。 */
  readonly entry: string;
  /** 页面取过和以后取的每个网址都报给 listener。 */
  readonly watchRequests: (listener: (urls: readonly string[]) => void) => void;
  /** 玩家现在用的语言代码，以及以后每次换的，都报给 listener。 */
  readonly watchLanguage: (listener: (code: string) => void) => void;
  readonly document: {
    readonly visibilityState: string;
    addEventListener(type: 'visibilitychange', listener: () => void): void;
  };
  readonly fetch: (url: string, init: RequestInit) => Promise<Response>;
  /** 新版本已经存好，刷新页面就能用。只调一次。 */
  readonly onUpdate: () => void;
}

/** 页面切回前台时查新版本，两次至少隔这么久。浏览器只在打开页面时自己查。 */
export const CHECK_INTERVAL_MS = 60 * 60 * 1000;

/** 用浏览器的 PerformanceObserver 报出页面取过的网址。buffered 把开始观察以前的也给出来。 */
export function watchResources(listener: (urls: readonly string[]) => void): void {
  new PerformanceObserver((list) => {
    listener(list.getEntries().map((entry) => entry.name));
  }).observe({ type: 'resource', buffered: true });
}

async function remove(container: ServiceWorkerContainer, root: string): Promise<void> {
  for (const registration of await container.getRegistrations()) {
    // 只注销自己目录的。
    if (registration.scope === root) {
      await registration.unregister();
    }
  }
  const own = `${CACHE_PREFIX}${new URL(root).pathname}|`;
  const names = (await caches.keys()).filter((name) => name.startsWith(own));
  await Promise.all(names.map((name) => caches.delete(name)));
}

// 当前版本的 service worker 里有没有这个页面的入口脚本。问不到时当作有。
function contains(worker: ServiceWorker, entry: string): Promise<boolean> {
  return new Promise((resolve) => {
    const { port1, port2 } = new MessageChannel();
    port1.onmessage = (event) => {
      resolve(event.data !== false);
      port1.close();
    };
    worker.postMessage({ type: 'has', entry }, [port2]);
  });
}

/** 注册或注销。失败时只在控制台警告，游戏照常。 */
export async function startOffline(options: OfflineOptions): Promise<void> {
  const { container, disabled, root, entry, document, onUpdate } = options;
  if (container === undefined) {
    return;
  }
  try {
    if (disabled) {
      await remove(container, root);
      return;
    }
    const registration = await container.register(`${root}${WORKER_FILE}`, {
      updateViaCache: 'none',
    });
    let told = false;
    // 几次检查可能同时在进行，只通知一次。
    const tell = () => {
      if (!told) {
        told = true;
        onUpdate();
      }
    };
    // 启用着的版本里没有这个页面的入口脚本，服务器上这个页面的 HTML 也不再用它：页面是旧的。
    // 只看前一条不够：刚部署时页面已经是新的，启用着的还是旧的。
    const check = async (): Promise<void> => {
      const worker = registration.active;
      if (told || worker === null || (await contains(worker, entry))) {
        return;
      }
      const page = await options.fetch(options.page, { cache: 'no-cache' });
      if (page.ok && !(await page.text()).includes(entry)) {
        tell();
      }
    };
    const checkQuietly = () => {
      check().catch((error: unknown) => {
        console.warn('查新版本失败。', error);
      });
    };
    container.addEventListener('controllerchange', checkQuietly);
    const clean = () => {
      registration.active?.postMessage({ type: 'clean', entry });
    };
    let checked = Date.now();
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState !== 'visible') {
        return;
      }
      // 别的标签页可能已经关了，旧缓存这时能删。上一次查新版本时没取到页面的 HTML 的话这时补查。
      clean();
      checkQuietly();
      if (Date.now() - checked >= CHECK_INTERVAL_MS) {
        checked = Date.now();
        registration.update().catch((error: unknown) => {
          console.warn('查新版本失败。', error);
        });
      }
    });
    const ready = await container.ready;
    options.watchRequests((urls) => {
      ready.active?.postMessage({ type: 'keep', urls });
    });
    options.watchLanguage((code) => {
      ready.active?.postMessage({ type: 'language', code });
    });
    clean();
    checkQuietly();
  } catch (error) {
    console.warn('没能注册 service worker，断网时打不开游戏。', error);
  }
}
