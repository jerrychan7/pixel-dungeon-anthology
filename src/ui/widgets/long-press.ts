// 对应 [Button.java](/pd.ignore/original/PD-classes/com/watabou/noosa/ui/Button.java#longClick,pressed,pressTime,processed,update,onTouchDown:81-81,onTouchUp:82-82,onClick:83-83,onLongClick,Button)。
// HTML 没有长按事件，这里用指针按下、抬起和定时器做。处理了长按就不再算点击；没处理的松开时仍算点击。
// 原版处理了长按时震动 50 毫秒。这里只在定时器到时且处理了长按时震动，浏览器没有
// navigator.vibrate 时不震动；鼠标右键和键盘的长按（longPress()）不震动。
// 对应 [Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#vibrate)。
// 按多久算长按见 content/interface-values.ts。

import { LONG_PRESS_MS } from '@content/interface-values';

export { LONG_PRESS_MS };
const VIBRATE_MS = 50;

export interface LongPressOptions {
  readonly onClick: () => void;
  /** 返回有没有处理 */
  readonly onLongPress?: (() => boolean) | undefined;
  /** 按下时能不能点。返回假时这一次按下整个不算，松手时就算能点了也不算。 */
  readonly enabled?: (() => boolean) | undefined;
  /** 定时器，测试时换掉。返回取消它的函数。 */
  readonly schedule?: (run: () => void, ms: number) => () => void;
}

export interface LongPress {
  press(): void;
  /** 抬起、移出、取消都调用它 */
  release(): void;
  /** byKeyboard：键盘触发的点击，前面没有按下过 */
  click(byKeyboard?: boolean): void;
  /** 鼠标右键和键盘用它直接长按，没有处理就什么也不做 */
  longPress(): void;
  readonly pressing: boolean;
}

function timer(run: () => void, ms: number): () => void {
  const id = setTimeout(run, ms);
  return () => {
    clearTimeout(id);
  };
}

export function createLongPress(options: LongPressOptions): LongPress {
  const schedule = options.schedule ?? timer;
  let cancel: (() => void) | null = null;
  let pressing = false;
  let handled = false;
  let ignored = false;

  const release = (): void => {
    pressing = false;
    cancel?.();
    cancel = null;
  };

  return {
    press() {
      release();
      handled = false;
      ignored = options.enabled?.() === false;
      pressing = true;
      if (!ignored && options.onLongPress !== undefined) {
        cancel = schedule(() => {
          cancel = null;
          handled = options.onLongPress?.() ?? false;
          if (handled && 'vibrate' in navigator) {
            navigator.vibrate(VIBRATE_MS);
          }
        }, LONG_PRESS_MS);
      }
    },
    release,
    click(byKeyboard = false) {
      // 浏览器在抬起以后才发 click。长按处理后移出按钮再松开不会有 click，
      // handled 留到了下一次，键盘的点击不能看它。
      const skip = (handled || ignored) && !byKeyboard;
      handled = false;
      ignored = false;
      if (!skip) {
        options.onClick();
      }
    },
    longPress() {
      release();
      options.onLongPress?.();
    },
    get pressing() {
      return pressing;
    },
  };
}
