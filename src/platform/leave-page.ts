// 页面离开和回来时对存档做的事，以及还有没写成的存档时让浏览器在关页面以前问一句。新写的。
// 页面对象由调用方传入，这里不直接用 window。

import type { SaveStorage } from './SaveStorage';

export interface PageLeave {
  /** 页面要离开时：存档，写最后一次、不许再写、放锁。 */
  leave(): void;
  /** 离开过的页面又回来时。 */
  reload(): void;
  /** 页面现在是不是可见。 */
  visible(): boolean;
}

// 离开时在 pagehide 里做，不看 persisted；也不能等 visibilitychange：Chrome 里它在 pagehide 之后。
// 离开过的页面又回来时整个刷新：它内存里的内容可能比别的页面后来写的旧，也已经不能写存档。
// 从内存里恢复时 visibilitychange 在 pageshow 之前，两个都听。页面没有真的离开时靠它们刷新回正常。
export function watchPage(page: EventTarget, handlers: PageLeave): void {
  let left = false;
  let reloading = false;
  const back = (): void => {
    if (!reloading) {
      reloading = true;
      handlers.reload();
    }
  };
  page.addEventListener('pagehide', () => {
    left = true;
    // 刷新本身也会发 pagehide，之后再回到内存里时还要能刷新。
    reloading = false;
    handlers.leave();
  });
  page.addEventListener('pageshow', (event) => {
    if (left || ('persisted' in event && event.persisted === true)) {
      back();
    }
  });
  page.addEventListener('visibilitychange', () => {
    if (left && handlers.visible()) {
      back();
    }
  });
}

// 只在有内容没写成时监听 beforeunload。
export function guardUnload(page: EventTarget, saves: Pick<SaveStorage, 'unwritten'>): void {
  const ask = (event: Event): void => {
    event.preventDefault();
  };
  saves.unwritten.add({
    onSignal: (unwritten) => {
      if (unwritten) {
        page.addEventListener('beforeunload', ask);
      } else {
        page.removeEventListener('beforeunload', ask);
      }
    },
  });
}
