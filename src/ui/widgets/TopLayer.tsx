// 盖在模态窗口上面的内容，横幅用它。模态 <dialog> 在浏览器的最上层，普通元素的 z-index 盖不过它；
// popover 也在最上层，后显示的在上，所以每次开关窗口以后重新显示一次。里面的东西不能点。
// 新写的，原版没有。

import type { JSX } from '@solidjs/web';
import { onSettled } from 'solid-js';

export function TopLayer(props: {
  /** 一般是窗口栈 */
  windows: { subscribe(listener: () => void): () => void };
  children: JSX.Element;
}) {
  let layer: HTMLDivElement | undefined;

  onSettled(() => {
    const element = layer;
    element?.showPopover();
    // 订阅者在窗口的 <dialog> 画出来以前就被调用，所以晚一步再显示。
    let pending = 0;
    const stop = props.windows.subscribe(() => {
      cancelAnimationFrame(pending);
      pending = requestAnimationFrame(() => {
        element?.hidePopover();
        element?.showPopover();
      });
    });
    return () => {
      stop();
      cancelAnimationFrame(pending);
    };
  });

  return (
    <div
      class="pd-top-layer"
      popover="manual"
      ref={(element) => {
        layer = element;
      }}
    >
      {props.children}
    </div>
  );
}
