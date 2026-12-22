// 把长按接到一个 <button> 上。键盘用 Shift 加 Enter，鼠标也可以用右键。

import { keyAction } from './key-action';
import { createLongPress } from './long-press';

export function pressHandlers(onClick: () => void, onLongPress?: () => boolean) {
  const press = createLongPress({ onClick, onLongPress });
  return {
    onPointerDown: (event: PointerEvent) => {
      if (event.button === 0) {
        press.press();
      }
    },
    onPointerUp: () => {
      press.release();
    },
    onPointerLeave: () => {
      press.release();
    },
    onPointerCancel: () => {
      press.release();
    },
    onClick: (event: MouseEvent) => {
      // 键盘触发的 click，detail 是 0。
      press.click(event.detail === 0);
    },
    onContextMenu: (event: Event) => {
      event.preventDefault();
      // 触摸屏按久了也发这个事件，那时手指还按着，交给定时器。
      if (!press.pressing) {
        press.longPress();
      }
    },
    onKeyDown: (event: KeyboardEvent) => {
      const action = keyAction(event, onLongPress !== undefined);
      if (action !== 'default') {
        event.preventDefault();
      }
      if (action === 'long') {
        press.longPress();
      }
    },
  };
}
