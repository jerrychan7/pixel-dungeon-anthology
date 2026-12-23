// 把长按接到一个 <button> 上。键盘用 Shift 加 Enter，鼠标也可以用右键。

import { getOwner, onCleanup } from 'solid-js';
import { pressSound } from './click';
import { keyAction } from './key-action';
import { createLongPress } from './long-press';

/**
 * onPress 放点击声：在按下的那一刻调用，键盘触发的点击在点击时调用。
 * 返回 false 表示没有放出来，点击时再调用一次。
 */
export function pressHandlers(
  onClick: () => void,
  onLongPress?: () => boolean,
  onPress?: () => boolean | void,
  /** 见 LongPressOptions.enabled */
  enabled?: () => boolean,
) {
  const sound = pressSound(() => onPress?.());
  const press = createLongPress({ onClick, onLongPress, enabled });
  // 按钮在长按中途被拿掉时收不到抬起事件，定时器要在这里取消。
  if (getOwner() !== null) {
    onCleanup(() => {
      press.release();
    });
  }
  return {
    onPointerDown: (event: PointerEvent) => {
      if (event.button === 0) {
        sound.press();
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
      sound.click(event.detail === 0);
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
