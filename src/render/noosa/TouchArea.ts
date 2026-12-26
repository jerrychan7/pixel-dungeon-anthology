// 对应 [TouchArea.java](/pd.ignore/original/PD-classes/com/watabou/noosa/TouchArea.java#TouchArea,target,touch,onSignal,onTouchDown,onTouchUp,onClick,onDrag,reset,destroy)。
// 和原版不同的只有一处：浏览器取消的触摸照抬起处理，但不调用 onClick。原版不处理取消，见 [触摸和按键调研](/docs/research/original/input.md#浏览器取消触摸)。

import { type Touch, Touchscreen } from '@platform/Touchscreen';
import type { Listener } from '@shared/Signal';
import { Visual } from './Visual';

export class TouchArea extends Visual implements Listener<Touch | null> {
  /** 点中它才算点中，可以就是自己。 */
  public target: Visual;

  /** 第一根按下的手指，只有它抬起才算点击。子类可以在 onTouchUp 里换成另一根。 */
  protected touch: Touch | null = null;

  constructor(target: Visual);
  constructor(x: number, y: number, width: number, height: number);
  constructor(a: Visual | number, y = 0, width = 0, height = 0) {
    if (typeof a === 'number') {
      super(a, y, width, height);
      this.target = this;
      this.visible = false;
    } else {
      super(0, 0, 0, 0);
      this.target = a;
    }
    Touchscreen.event.add(this);
  }

  /** touch 是按下或抬起的手指；是 null 表示有手指移动了。 */
  onSignal(touch: Touch | null): void {
    if (!this.isActive()) {
      return;
    }

    if (touch === null) {
      if (this.touch !== null) {
        this.onDrag(this.touch);
      }
      return;
    }

    // 看的是按下的位置，所以在范围里按下、拖到外面抬起，也算点中。
    const hit = this.target.overlapsScreenPoint(
      Math.trunc(touch.start.x),
      Math.trunc(touch.start.y),
    );
    if (hit) {
      Touchscreen.event.cancel();
      this.onHit(touch);
    } else if (this.touch !== null && !touch.down) {
      // 和原版一样，不检查抬起的是不是 this.touch 那一根。
      this.onTouchUp(touch);
      this.touch = null;
    }
  }

  private onHit(touch: Touch): void {
    if (touch.down) {
      this.touch ??= touch;
      this.onTouchDown(touch);
      return;
    }

    this.onTouchUp(touch);
    // onTouchUp 可能换掉了 this.touch，所以在它之后才比较。
    if (this.touch === touch) {
      this.touch = null;
      if (!touch.canceled) {
        this.onClick(touch);
      }
    }
  }

  protected onTouchDown(_touch: Touch): void {}

  protected onTouchUp(_touch: Touch): void {}

  protected onClick(_touch: Touch): void {}

  protected onDrag(_touch: Touch): void {}

  /** 忘掉按着的手指。 */
  reset(): void {
    this.touch = null;
  }

  override destroy(): void {
    Touchscreen.event.remove(this);
    super.destroy();
  }
}
