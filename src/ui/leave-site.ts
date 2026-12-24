// 从游戏页回网站首页。新写的。

import { SITE_ROOT } from './site-root';

// 玩家刚在「存档没写成」的窗口里选了「仍然离开」。
let asked = false;

/**
 * 页面打开时调用一次。platform/leave-page.ts 在有内容没写成时监听 beforeunload，让浏览器问一句；
 * 玩家已经在游戏的窗口里选过「仍然离开」时，这里让它收不到这一次事件。
 * window 上的监听者在 Chrome 里按登记先后调用，写 capture 也不提前，所以要在打开存档以前登记。
 * 监听者一直挂着会让 Firefox 不把页面留在内存里，本站离开过的页面回来时本来就要刷新，没有影响。
 */
export function holdLeaveQuestion(page: EventTarget): void {
  page.addEventListener('beforeunload', (event) => {
    if (asked) {
      asked = false;
      event.stopImmediatePropagation();
    }
  });
}

/**
 * 换到首页，不在浏览历史里留下游戏页，首页按后退时不会回到游戏。
 * anyway 是「仍然离开」：浏览器不再问一次。页面离开时照常给没写成的内容留备份。
 */
export function goToHub(
  anyway: boolean,
  page: { readonly location: Pick<Location, 'replace'> } = window,
): void {
  asked = anyway;
  page.location.replace(SITE_ROOT);
}
