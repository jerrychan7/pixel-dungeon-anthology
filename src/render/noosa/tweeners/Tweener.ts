// 对应 [Tweener.java](/pd.ignore/original/PD-classes/com/watabou/noosa/tweeners/Tweener.java#Tweener,target,interval,elapsed,listener,update,updateValues,onComplete:53-57,Listener,onComplete:62-62)。
// 原版 Listener 的 onComplete( tweener ) 在这里叫 onTweenComplete：角色精灵同时监听补间动画和帧动画，两种通知要分开。

import { Game } from '@platform/Game';
import { Gizmo } from '../Gizmo';

export interface TweenerListener {
  onTweenComplete(tweener: Tweener): void;
}

/** 在一段时间里逐帧改变 target 的某个值。要加进组里才会走。 */
export abstract class Tweener extends Gizmo {
  public target: Gizmo;

  /** 总时间和已经过去的时间，单位是秒。 */
  public interval: number;
  public elapsed = 0;

  public listener: TweenerListener | null = null;

  constructor(target: Gizmo, interval: number) {
    super();
    this.target = target;
    this.interval = interval;
  }

  // 通知在 kill 之前，收到通知时 alive 和 exists 还是真。kill 以后仍然留在组里，要移走的由收到通知的一方移。
  override update(): void {
    this.elapsed += Game.elapsed;
    if (this.elapsed >= this.interval) {
      this.updateValues(1);
      this.onComplete();
      this.kill();
    } else {
      this.updateValues(this.elapsed / this.interval);
    }
  }

  protected onComplete(): void {
    this.listener?.onTweenComplete(this);
  }

  /** progress 从 0 到 1，结束时正好是 1。 */
  protected abstract updateValues(progress: number): void;
}
