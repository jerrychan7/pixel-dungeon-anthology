// 盖在模态窗口上面的内容，横幅用它。模态 <dialog> 在浏览器的最上层，普通元素的 z-index 盖不过它；
// popover 也在最上层，后显示的在上。这里只在出现时显示一次：之后打开的窗口盖住它，和原版
// 后加进场景的画在上面一样。里面的东西不能点。新写的，原版没有。

import type { JSX } from '@solidjs/web';
import { onSettled } from 'solid-js';

export function TopLayer(props: { children: JSX.Element }) {
  let layer: HTMLDivElement | undefined;

  onSettled(() => {
    layer?.showPopover();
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
