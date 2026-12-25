// 存档是新版本写的时，刷新页面以前先让 service worker 换到服务器上的最新版。新写的。
// 只刷新页面不够：打开页面时服务器应答慢，service worker 给的是缓存里的旧页面，见 service-worker.ts。

/** 查新版本、等它装好，最多这么久，过了照样刷新。 */
export const UPDATE_TIMEOUT_MS = 30_000;
/**
 * 装好以后等它启用，最多这么久。新版本刚装好时旧的 service worker 收到了事件（页面的请求、消息都算）
 * 的话，Chrome 159 要等旧的空闲大约 30 秒才启用新版本。
 */
export const ACTIVATE_TIMEOUT_MS = 40_000;

// 下面几个接口只列出 navigator.serviceWorker 里用到的部分。
type Worker = Pick<ServiceWorker, 'state' | 'addEventListener'>;

interface Registration {
  readonly installing: Worker | null;
  readonly waiting: Worker | null;
  update(): Promise<unknown>;
}

export interface Registrations {
  getRegistration(): Promise<Registration | undefined>;
}

// 新版本装的时候调用 skipWaiting，装好会自己启用；装不成时变成 redundant。
function reaches(worker: Worker, states: readonly ServiceWorkerState[]): Promise<void> {
  return new Promise((resolve) => {
    const check = (): void => {
      if (states.includes(worker.state)) {
        resolve();
      }
    };
    worker.addEventListener('statechange', check);
    check();
  });
}

// 查新版本，有的话等它装完。没有新版本时返回 undefined。
async function install(container: Registrations | undefined): Promise<Worker | undefined> {
  const registration = await container?.getRegistration();
  if (registration === undefined) {
    return undefined;
  }
  await registration.update();
  const worker = registration.installing ?? registration.waiting ?? undefined;
  if (worker !== undefined) {
    await reaches(worker, ['installed', 'activating', 'activated', 'redundant']);
  }
  return worker;
}

// 过了时限返回 undefined。
async function within<T>(work: Promise<T>, timeoutMs: number): Promise<T | undefined> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      work,
      new Promise<undefined>((resolve) => {
        timer = setTimeout(() => {
          resolve(undefined);
        }, timeoutMs);
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}

/**
 * 更新 service worker 以后调用 reload。断网、查不到、装不成或者超时也调用 reload。
 * 不删缓存、不注销：断网时还要靠它打开游戏。
 */
export async function reloadForNewVersion(
  container: Registrations | undefined,
  reload: () => void,
): Promise<void> {
  try {
    const worker = await within(install(container), UPDATE_TIMEOUT_MS);
    if (worker !== undefined) {
      await within(reaches(worker, ['activated', 'redundant']), ACTIVATE_TIMEOUT_MS);
    }
  } catch (error) {
    console.warn('查新版本失败。', error);
  }
  reload();
}
