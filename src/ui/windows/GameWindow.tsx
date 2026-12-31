// 对应 [Window.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Window.java#Window,width,height,blocker,shadow,chrome,resize)。
// 模态 <dialog>：焦点留在窗口里、下面的内容不能点、后开的在上面，都由浏览器做。
// Esc 不由浏览器关窗口，统一走 Keys.event 的返回键，见 window-stack.ts。
// 对应 [Window.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Window.java#TITLE_COLOR)。

import type { JSX } from '@solidjs/web';
import { onSettled } from 'solid-js';
import type { ChromeType } from '../widgets/chrome';
import { createOutsideClick } from './outside-click';

export function GameWindow(props: {
  label: string;
  describedBy?: string | undefined;
  frame?: ChromeType | undefined;
  /** 外框的宽度，单位是原版像素，不写是 130 */
  width?: number | undefined;
  /** 点在外框外面 */
  onOutside: () => void;
  /** 画在 <dialog> 里、外框外面。模态窗口开着时只有这里面的东西点得到。 */
  overlay?: JSX.Element;
  children: JSX.Element;
}) {
  let dialog: HTMLDialogElement | undefined;
  const outside = createOutsideClick();

  onSettled(() => {
    const element = dialog;
    element?.showModal();
    // 窗口里没有能接焦点的东西时，浏览器会把焦点给 overlay 里的按钮，按回车就按下了它。改给窗口
    // 本身，overlay 里的东西仍然能用 Tab 走到。
    const active = document.activeElement;
    if (
      element !== undefined &&
      element !== active &&
      element.contains(active) &&
      element.firstElementChild?.contains(active) !== true
    ) {
      element.tabIndex = -1;
      element.focus();
    }
    // close() 让浏览器把焦点还给打开窗口前的元素。
    return () => {
      element?.close();
    };
  });

  return (
    <dialog
      class="pd-window"
      aria-label={props.label}
      aria-describedby={props.describedBy}
      closedby="none"
      ref={(element) => {
        dialog = element;
      }}
      onCancel={(event) => {
        event.preventDefault();
      }}
      onPointerDown={(event) => {
        outside.down(event.target === event.currentTarget);
      }}
      onPointerUp={(event) => {
        outside.up(event.target === event.currentTarget);
      }}
      onClick={(event) => {
        if (outside.click(event.target === event.currentTarget)) {
          props.onOutside();
        }
      }}
    >
      <div
        class={['pd-window-frame', `frame--${props.frame ?? 'window'}`]}
        style={props.width === undefined ? undefined : { '--window-width': String(props.width) }}
      >
        {props.children}
      </div>
      {props.overlay}
    </dialog>
  );
}
