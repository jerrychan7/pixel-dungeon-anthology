// 断网也能玩这件事在界面上接的地方：等画面出来以后注册 service worker，记着有没有新版本。新写的。

import { startOffline, watchResources } from '@platform/offline';
import { OFFLINE_ENABLED } from '@shared/offline';
import { createSignal } from 'solid-js';
import { onLanguageSwitched, wantedLanguage } from './language-session';
import { SITE_ROOT } from './site-root';

const [updateReady, setUpdateReady] = createSignal(false);

/** 新版本已经存好，刷新页面就换过去。 */
export { updateReady };

let shown: () => void = () => {};
const screen = new Promise<void>((resolve) => {
  shown = resolve;
});

/** 图片和字体都载完、要画出页面时调用。 */
export function screenShown(): void {
  shown();
}

function entryScript(): string {
  return document.querySelector<HTMLScriptElement>('script[type="module"][src]')?.src ?? '';
}

/** 页面启动时调用一次。 */
export function keepForOffline(): void {
  void screen.then(() => {
    // 再让出两帧和一小段时间，先把页面画出来。
    setTimeout(() => {
      const root = new URL(SITE_ROOT, window.location.href).href;
      void startOffline({
        container: navigator.serviceWorker,
        disabled: import.meta.env.DEV || !OFFLINE_ENABLED,
        root,
        page: new URL('index.html', window.location.href).href,
        // 页面上的入口脚本。这段代码不一定打在那个文件里：几个页面共用的代码会分出去。
        entry: entryScript().slice(root.length),
        watchRequests: watchResources,
        watchLanguage: (tell) => {
          tell(wantedLanguage());
          onLanguageSwitched(() => {
            tell(wantedLanguage());
          });
        },
        document,
        fetch: (url, init) => fetch(url, init),
        onUpdate: () => {
          setUpdateReady(true);
        },
      });
    }, 200);
  });
}
