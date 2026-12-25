// 存档是新版本写的时，刷新页面以前先让 service worker 换到服务器上的最新版。新写的。
// 只刷新页面不够：打开页面时服务器应答慢，service worker 给的是缓存里的旧页面，见 service-worker.ts。

/** 查新版本、等它装好，最多这么久，过了照样刷新。 */
export const UPDATE_TIMEOUT_MS = 30_000;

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
function settled(worker: Worker): Promise<void> {
  return new Promise((resolve) => {
    const check = (): void => {
      if (worker.state === 'activated' || worker.state === 'redundant') {
        resolve();
      }
    };
    worker.addEventListener('statechange', check);
    check();
  });
}

async function update(container: Registrations | undefined): Promise<void> {
  const registration = await container?.getRegistration();
  if (registration === undefined) {
    return;
  }
  await registration.update();
  const worker = registration.installing ?? registration.waiting;
  if (worker !== null) {
    await settled(worker);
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
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    await Promise.race([
      update(container),
      new Promise<void>((resolve) => {
        timer = setTimeout(resolve, UPDATE_TIMEOUT_MS);
      }),
    ]);
  } catch (error) {
    console.warn('查新版本失败。', error);
  } finally {
    clearTimeout(timer);
  }
  reload();
}
