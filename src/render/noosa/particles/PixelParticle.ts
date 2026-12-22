// 对应 [PixelParticle.java](/pd.ignore/original/PD-classes/com/watabou/noosa/particles/PixelParticle.java#PixelParticle,size,lifespan,left,reset,update:48-55,Shrinking,update:58-62)。
// 原版的字段 size 在这里叫 initialSize：TypeScript 里字段和方法不能同名。
// 原版的 reset( x, y, color, size, lifespan ) 在这里叫 resetPixel：粒子的子类各有参数不同的 reset，同名会变成改写。
// 原版的内部类 PixelParticle.Shrinking 在这里是并列的类 ShrinkingParticle。

import { Game } from '@platform/Game';
import { PseudoPixel } from '../PseudoPixel';

export class PixelParticle extends PseudoPixel {
  protected initialSize = 0;

  /** 寿命和剩余的时间，单位是秒。 */
  protected lifespan = 0;
  protected left = 0;

  constructor() {
    super();
    this.origin.set(0.5);
  }

  /** 复活并重设位置、颜色、大小和寿命。速度、加速度、角度和透明度都是上一次留下的，要重设的由调用方重设。 */
  resetPixel(x: number, y: number, color: number, size: number, lifespan: number): void {
    this.revive();

    this.x = x;
    this.y = y;

    this.color(color);
    this.initialSize = size;
    this.size(size);

    this.lifespan = lifespan;
    this.left = lifespan;
  }

  // 时间到了只 kill，不从发射器里移除，等着再用。
  override update(): void {
    super.update();

    this.left -= Game.elapsed;
    if (this.left <= 0) {
      this.kill();
    }
  }
}

/** 随剩余时间变小的粒子。 */
export class ShrinkingParticle extends PixelParticle {
  override update(): void {
    super.update();
    this.size((this.initialSize * this.left) / this.lifespan);
  }
}
