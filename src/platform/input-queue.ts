// 对应 [Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#motionEvents,keysEvents,onTouch,onKeyDown,onKeyUp,update:292-299)。
// Game 里攒着触摸和按键、到更新时一起处理的部分。浏览器的事件随时会来，不能在事件里直接改场景，
// 所以先放进来，由主循环在每帧更新场景之前调用 processInput。

import { type Key, Keys } from './Keys';
import { type PointerInput, Touchscreen } from './Touchscreen';

const motionEvents: PointerInput[] = [];
const keysEvents: Key[] = [];

export function queueTouch(event: PointerInput): void {
  motionEvents.push(event);
}

/** 原版的 onKeyDown 和 onKeyUp 除了按下还是松开以外都一样，合成一个。 */
export function queueKey(event: Key): void {
  keysEvents.push(event);
}

/** 先处理全部触摸，再处理全部按键，不管它们到来的先后。 */
export function processInput(): void {
  // 先取出再处理：原版处理完才清空，中途抛错时程序就退出了；网页版的主循环可能还会继续，不能把同一批再处理一遍。
  Touchscreen.processTouchEvents(motionEvents.splice(0));
  Keys.processTouchEvents(keysEvents.splice(0));
}
