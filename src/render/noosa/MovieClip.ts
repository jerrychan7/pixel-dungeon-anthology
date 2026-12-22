// 对应 [MovieClip.java](/pd.ignore/original/PD-classes/com/watabou/noosa/MovieClip.java#MovieClip,curAnim,curFrame,frameTimer,finished,paused,listener,update,updateAnimation,play,Animation,delay,frames,looped,clone,Listener,onComplete)。
// 原版的内部类 Animation 和内部接口 Listener 在这里单独导出，Listener 叫 AnimationListener。
// Animation 的方法 frames(…) 叫 setFrames(…)：TypeScript 里字段和方法不能同名。
// Listener 的 onComplete 叫 onAnimComplete，好和 Tweener 的监听分开。

import { Game } from '@platform/Game';
import type { RectF } from '@shared/RectF';
import type { SmartTexture } from '../textures/SmartTexture';
import type { TextureKey } from '../textures/TextureCache';
import { Image } from './Image';
import { TextureFilm, type FrameKey } from './TextureFilm';

// 浏览器自带一个同名的全局类 Animation，用的地方不要漏了 import。
export class Animation {
  /** 每帧的秒数。 */
  public delay: number;
  /** 切图表里没有的格子是 null，播到它时才抛错。 */
  public frames: readonly (RectF | null)[] = [];
  public looped: boolean;

  constructor(fps: number, looped: boolean) {
    this.delay = 1 / fps;
    this.looped = looped;
  }

  /** 直接用传进来的数组，不复制。 */
  setFrames(frames: readonly (RectF | null)[]): this;
  /** 按键从切图表里取。 */
  setFrames(film: TextureFilm, ...keys: FrameKey[]): this;
  setFrames(source: readonly (RectF | null)[] | TextureFilm, ...keys: FrameKey[]): this {
    this.frames = source instanceof TextureFilm ? keys.map((key) => source.get(key)) : source;
    return this;
  }

  /** 两份共用同一个 frames 数组。delay 由取整后的帧率重新算。 */
  clone(): Animation {
    return new Animation(Math.round(1 / this.delay), this.looped).setFrames(this.frames);
  }
}

export interface AnimationListener {
  /** 动画播完。循环的动画每播完一轮都通知；一次更新里可能通知好几次。 */
  onAnimComplete(anim: Animation): void;
}

export class MovieClip extends Image {
  protected curAnim: Animation | null = null;
  protected curFrame = 0;
  /** 当前这一帧已经过了多少秒。 */
  protected frameTimer = 0;
  /** 循环的动画播完一轮以后也是真。 */
  protected finished = false;

  public paused = false;

  public listener: AnimationListener | null = null;

  constructor(tx?: TextureKey | SmartTexture) {
    if (tx === undefined) {
      super();
    } else {
      super(tx);
    }
  }

  override update(): void {
    super.update();
    if (!this.paused) {
      this.updateAnimation();
    }
  }

  protected updateAnimation(): void {
    let anim = this.curAnim;
    if (anim === null || !(anim.delay > 0) || (!anim.looped && this.finished)) {
      return;
    }

    const lastFrame = this.curFrame;

    this.frameTimer += Game.elapsed;
    while (this.frameTimer > anim.delay) {
      this.frameTimer -= anim.delay;
      if (this.curFrame === anim.frames.length - 1) {
        if (anim.looped) {
          this.curFrame = 0;
        }
        this.finished = true;
        if (this.listener !== null) {
          this.listener.onAnimComplete(anim);
          // 监听里可能换了动画，也可能停掉了。
          anim = this.curAnim;
          if (anim === null) {
            return;
          }
        }
      } else {
        this.curFrame += 1;
      }
    }

    if (this.curFrame !== lastFrame) {
      this.showFrame(anim);
    }
  }

  /**
   * 从头播放。正在播的就是它、而且它是循环的或者还没播完时，什么也不做；force 是真时总是从头播。
   * 传 null 表示停下，图停在当前这一帧。
   */
  play(anim: Animation | null, force = false): void {
    if (!force && anim !== null && this.curAnim === anim && (anim.looped || !this.finished)) {
      return;
    }

    this.curAnim = anim;
    this.curFrame = 0;
    this.finished = false;

    this.frameTimer = 0;

    if (anim !== null) {
      this.showFrame(anim);
    }
  }

  private showFrame(anim: Animation): void {
    const rect = anim.frames[this.curFrame] ?? null;
    if (rect === null) {
      throw new Error(`MovieClip：动画的第 ${this.curFrame} 帧没有图。`);
    }
    this.frame(rect);
  }
}
