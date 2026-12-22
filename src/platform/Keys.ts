// 对应 [Keys.java](/pd.ignore/original/PD-classes/com/watabou/input/Keys.java#Keys,BACK,MENU,event,processTouchEvents,Key,code,pressed)。
// 只有按键的通知，不碰浏览器：浏览器的键盘事件由 browser-input.ts 接收。键的编号换成名字，不用安卓的数字。

import { Signal } from '@shared/Signal';

export type KeyCode = 'back' | 'menu';

export class Key {
  public readonly code: KeyCode;
  public readonly pressed: boolean;

  constructor(code: KeyCode, pressed: boolean) {
    this.code = code;
    this.pressed = pressed;
  }
}

export class Keys {
  public static readonly BACK = 'back';
  public static readonly MENU = 'menu';

  /** 按下和松开都发出。后登记的监听者先收到，所以最上面的窗口先处理，并拦住后面的。 */
  public static readonly event = new Signal<Key>(true);

  // 名字照原版，处理的是按键。
  static processTouchEvents(events: readonly Key[]): void {
    for (const event of events) {
      Keys.event.dispatch(event);
    }
  }
}
