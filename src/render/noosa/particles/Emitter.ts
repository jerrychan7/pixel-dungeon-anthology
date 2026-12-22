// 对应 [Emitter.java](/pd.ignore/original/PD-classes/com/watabou/noosa/particles/Emitter.java#Emitter,lightMode:32-32,x,y,width,height,target,interval,quantity,on,autoKill,count,time,factory,pos,burst,pour,start,update,emit:116-130,draw,Factory,emit:145-145,lightMode:147-149)。
// 原版的内部类 Emitter.Factory 在这里是并列的类 EmitterFactory。

import { Game } from '@platform/Game';
import type { PointF } from '@shared/PointF';
import type { Renderer } from '../../Renderer';
import { renderRandom } from '../../render-random';
import { Group } from '../Group';
import { Visual } from '../Visual';

// 原版的数量是 int，整数除法由编译器保证。TypeScript 里漏写 Math.trunc 时，不检查就会悄悄多发一个。
function checkInteger(name: string, value: number): void {
  if (!Number.isInteger(value)) {
    throw new TypeError(`Emitter：${name} 要是整数，收到的是 ${value}。`);
  }
}

/** 决定发射出来的是什么粒子。 */
export abstract class EmitterFactory {
  /** 在 (x, y) 放出第 index 个粒子，加进 emitter 里。index 从 0 开始。 */
  abstract emit(emitter: Emitter, index: number, x: number, y: number): void;

  /** 粒子是不是用加法混合画。 */
  lightMode(): boolean {
    return false;
  }
}

export class Emitter extends Group {
  protected lightMode = false;

  /** 发射的范围。target 不是空时不用它。 */
  public x = 0;
  public y = 0;
  public width = 0;
  public height = 0;

  /** 以这个物体为发射范围，每次发射都读它当时的位置和没有乘缩放的宽高。 */
  protected target: Visual | null = null;

  /** 隔几秒发一个。 */
  protected interval = 0;
  /** 一共发几个，0 表示一直发。 */
  protected quantity = 0;

  public on = false;

  /** 停止发射并且没有活着的粒子以后，自己 kill。 */
  public autoKill = true;

  protected count = 0;
  protected time = 0;

  // start 之前没有值。没有 start 就把 on 设成真，发射时会抛错，原版也是。
  protected factory!: EmitterFactory;

  /** 给坐标时清掉 target；给物体时不动坐标。 */
  pos(x: number, y: number): void;
  pos(x: number, y: number, width: number, height: number): void;
  pos(p: PointF): void;
  pos(target: Visual): void;
  pos(a: number | PointF | Visual, y = 0, width = 0, height = 0): void {
    if (a instanceof Visual) {
      this.target = a;
      return;
    }
    if (typeof a !== 'number') {
      this.pos(a.x, a.y, 0, 0);
      return;
    }
    this.x = a;
    this.y = y;
    this.width = width;
    this.height = height;
    this.target = null;
  }

  burst(factory: EmitterFactory, quantity: number): void {
    this.start(factory, 0, quantity);
  }

  pour(factory: EmitterFactory, interval: number): void {
    this.start(factory, interval, 0);
  }

  /** interval 是 0 时 quantity 要大于 0，否则死循环，和原版一样。 */
  start(factory: EmitterFactory, interval: number, quantity: number): void {
    checkInteger('quantity', quantity);
    this.factory = factory;
    this.lightMode = factory.lightMode();

    this.interval = interval;
    this.quantity = quantity;

    this.count = 0;
    this.time = renderRandom.Float(interval);

    this.on = true;
  }

  // 先发射再更新子节点，所以新粒子当帧就更新一次。
  override update(): void {
    if (this.on) {
      this.time += Game.elapsed;
      while (this.time > this.interval) {
        this.time -= this.interval;
        const index = this.count;
        this.count += 1;
        this.emit(index);
        if (this.quantity > 0 && this.count >= this.quantity) {
          this.on = false;
          break;
        }
      }
    } else if (this.autoKill && this.countLiving() === 0) {
      this.kill();
    }

    super.update();
  }

  protected emit(index: number): void {
    const area = this.target ?? this;
    this.factory.emit(
      this,
      index,
      area.x + renderRandom.Float(area.width),
      area.y + renderRandom.Float(area.height),
    );
  }

  // 画完一律改回普通混合，不是恢复成之前的，和原版一样。
  override draw(renderer: Renderer): void {
    if (this.lightMode) {
      renderer.setBlend('add');
      super.draw(renderer);
      renderer.setBlend('normal');
    } else {
      super.draw(renderer);
    }
  }
}
