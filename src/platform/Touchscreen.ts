// 对应 [Touchscreen.java](/pd.ignore/original/PD-classes/com/watabou/input/Touchscreen.java#Touchscreen,event,pointers,processTouchEvents,Touch,start,current,down,update,up)。
// 只有手指的记录和通知，不碰浏览器：浏览器的指针事件由 browser-input.ts 接收，换成这里的 PointerInput。

import { PointF } from '@shared/PointF';
import { Signal } from '@shared/Signal';

/** 一根手指（或者鼠标）的一个动作。x、y 是画布像素，抬起和取消时用不到位置。 */
export type PointerInput =
  | { readonly kind: 'down' | 'move'; readonly id: number; readonly x: number; readonly y: number }
  | { readonly kind: 'up' | 'cancel'; readonly id: number };

export class Touch {
  /** 按下的位置。 */
  public readonly start: PointF;
  /** 现在的位置。抬起时不更新，停在最后一次移动的位置。 */
  public readonly current: PointF;
  public down = true;
  /** 是不是被浏览器取消的，例如系统手势打断了触摸。原版没有这个字段；是真时抬起不算点击。 */
  public canceled = false;

  constructor(x: number, y: number) {
    this.start = new PointF(x, y);
    this.current = new PointF(x, y);
  }

  update(x: number, y: number): void {
    this.current.set(x, y);
  }

  up(): this {
    this.down = false;
    return this;
  }
}

export class Touchscreen {
  /**
   * 按下、抬起时发出那根手指，移动时发出 null。后登记的监听者先收到。
   * 原版把同时移动的几根手指放在一个事件里，全部更新完才通知一次；浏览器每根手指各发一个事件，所以这里每根通知一次。
   */
  public static readonly event = new Signal<Touch | null>(true);

  /** 现在按着的手指。 */
  public static readonly pointers = new Map<number, Touch>();

  static processTouchEvents(events: readonly PointerInput[]): void {
    for (const event of events) {
      if (event.kind === 'down') {
        const touch = new Touch(event.x, event.y);
        Touchscreen.pointers.set(event.id, touch);
        Touchscreen.event.dispatch(touch);
        continue;
      }

      // 安卓保证先按下才有移动和抬起。浏览器不保证：鼠标没按着也会发出移动，在画布外按下、移进来再松开也会发出抬起。
      const touch = Touchscreen.pointers.get(event.id);
      if (touch === undefined) {
        continue;
      }
      if (event.kind === 'move') {
        touch.update(event.x, event.y);
        Touchscreen.event.dispatch(null);
      } else {
        // 原版不处理取消，那根手指会一直算按着。这里照抬起处理，只多一个标记。
        touch.canceled = event.kind === 'cancel';
        Touchscreen.pointers.delete(event.id);
        Touchscreen.event.dispatch(touch.up());
      }
    }
  }
}
