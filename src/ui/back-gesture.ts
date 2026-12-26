// 让安卓的返回手势和返回键等同于 Esc。新写的。
//
// 安卓上按返回不发按键事件，只有浏览器的 CloseWatcher 能收到。收到以后在 window 上发出 Esc 的
// keydown 和 keyup，之后走的就是键盘 Esc 的代码，关哪个窗口、回哪一页都不用在这里再写。
// 为什么不用浏览器的历史记录见 docs/research/original/input.md。
//
// 浏览器没有 CloseWatcher、或者不认 <dialog> 的 closedby 时什么也不做。Chrome 和 Edge 126 到 133
// 有前者没有后者：那里对话框自己的 CloseWatcher 不会因为 closedby="none" 停用，网页建的这个可能和它
// 分在一组，一次返回两个一起触发，浏览器把不许关的窗口关掉，窗口栈却以为它还开着。
//
// 页面上没有下面这些东西时不建 CloseWatcher，返回照常离开网页：开着的 <dialog>、标题页以外的页面、
// 地牢的画布。启动进度和启动失败的页面、没开窗口的标题页都是这样。

const WANTS_ESCAPE = '.pd-page:not(.pd-title-page), dialog[open], canvas.game-canvas';

/** 开始接收返回手势，整个页面只接一次。返回的函数停止接收。 */
export function listenToBackGesture(window: Window & typeof globalThis): () => void {
  if (!('CloseWatcher' in window) || !('closedBy' in window.HTMLDialogElement.prototype)) {
    return () => {};
  }
  const { document } = window;
  let watcher: CloseWatcher | null = null;
  let dialogs: readonly Element[] = [];

  const pressEscape = () => {
    for (const type of ['keydown', 'keyup']) {
      window.dispatchEvent(new window.KeyboardEvent(type, { key: 'Escape', cancelable: true }));
    }
  };

  // CloseWatcher 收到一次返回就失效，要重新建。
  const renew = () => {
    watcher?.destroy();
    watcher = null;
    if (document.querySelector(WANTS_ESCAPE) === null) {
      return;
    }
    watcher = new window.CloseWatcher();
    watcher.addEventListener('close', () => {
      watcher = null;
      pressEscape();
      renew();
    });
  };

  // 浏览器给每个打开的 <dialog> 也建一个 CloseWatcher，写了 closedby="none" 的那个什么也不做。
  // 返回只交给最后一组（用户操作过页面以后新建的会另起一组），所以开着的对话框变了就要重建，
  // 让这里的这个总是排在最后。否则在窗口打开以后按返回，什么也不会发生。
  const check = () => {
    const open = [...document.querySelectorAll('dialog[open]')];
    const changed =
      open.length !== dialogs.length || open.some((dialog, index) => dialog !== dialogs[index]);
    dialogs = open;
    if (changed || (document.querySelector(WANTS_ESCAPE) !== null) !== (watcher !== null)) {
      renew();
    }
  };
  const observer = new window.MutationObserver(check);
  observer.observe(document.documentElement, {
    subtree: true,
    childList: true,
    attributeFilter: ['open'],
  });
  check();

  return () => {
    observer.disconnect();
    watcher?.destroy();
    watcher = null;
  };
}
