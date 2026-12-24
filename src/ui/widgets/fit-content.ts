// 按钮里的字放不下时让版面跟着内容走：先加宽，加到屏幕那么宽还放不下再换行。原来放得下的版面
// 不加任何属性，样子不变。新写的。
// 样式按元素上的 data-fit 写：'wide' 是加宽，'narrow' 是加宽以后还放不下。
// 语言列表和标签页用它。这两处要在放不下时换成另一种排法（列数、按内容分宽度、换行），而放得下时
// 要和原来一模一样。CSS 没有按「内容放不放得下」挑排法的写法，只能排出来以后量。在元素的大小和
// 窗口大小变了以后量一遍。

// 量字用的同一个 Range。每个 Range 在页面改动时都要跟着更新，量一次新建一个的话，界面测试的
// 引擎里会越积越多、越跑越慢。
let shared: Range | undefined;

/** 元素横向没有东西伸出去，每个按钮左右都在元素里面，按钮里的字左右都在按钮里面。 */
function fits(root: HTMLElement): boolean {
  if (root.scrollWidth > root.clientWidth + 1) return false;
  const range = (shared ??= document.createRange());
  const bounds = root.getBoundingClientRect();
  return [...root.querySelectorAll('button')].every((button) => {
    const outer = button.getBoundingClientRect();
    // 从右往左排时伸出去的部分在左边，有的排版引擎不把它算进 scrollWidth。
    if (outer.left < bounds.left - 1 || outer.right > bounds.right + 1) return false;
    const walker = document.createTreeWalker(button, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node !== null; node = walker.nextNode()) {
      // 只量字：文字对齐给元素加的内边距不算。
      range.selectNodeContents(node);
      for (const { left, right, width } of range.getClientRects()) {
        if (width > 0 && (left < outer.left - 1 || right > outer.right + 1)) return false;
      }
    }
    return true;
  });
}

/** 换行以后伸到元素下面的高度记在窗口外框上，外框在下面留出这么多，见 widgets.css。 */
function reserve(root: HTMLElement): void {
  const frame = root.closest<HTMLElement>('.pd-window-frame');
  if (frame === null) return;
  const { bottom } = root.getBoundingClientRect();
  const below = Math.max(
    0,
    ...[...root.children].map((child) => child.getBoundingClientRect().bottom - bottom),
  );
  if (below > 0) frame.style.setProperty('--fit-below', `${below}px`);
  else frame.style.removeProperty('--fit-below');
}

/** 返回撤掉监听的办法。 */
export function fitContent(root: HTMLElement): () => void {
  const measure = (): void => {
    delete root.dataset['fit'];
    if (fits(root)) return;
    root.dataset['fit'] = 'wide';
    if (!fits(root)) root.dataset['fit'] = 'narrow';
  };
  const run = (): void => {
    measure();
    reserve(root);
  };
  // 量完会改自己的大小，推到下一帧做：在回调里直接改，浏览器会报 ResizeObserver 的循环错误。
  let frame = 0;
  const later = (): void => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(run);
  };
  // 刚挂上时等这一轮的 onSettled 都跑完（窗口这时才打开，量得到大小）马上量，画出来以前就排好。
  queueMicrotask(run);
  const observer = new ResizeObserver(later);
  observer.observe(root);
  window.addEventListener('resize', later);
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    window.removeEventListener('resize', later);
  };
}
