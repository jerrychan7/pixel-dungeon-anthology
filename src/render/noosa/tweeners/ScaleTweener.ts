// 对应 [ScaleTweener.java](/pd.ignore/original/PD-classes/com/watabou/noosa/tweeners/ScaleTweener.java#ScaleTweener,visual,start,end,updateValues)。

import { PointF } from '@shared/PointF';
import type { Visual } from '../Visual';
import { Tweener } from './Tweener';

export class ScaleTweener extends Tweener {
  public visual: Visual;

  /** 就是物体原来的 scale 对象，不是副本。 */
  public start: PointF;
  /** 就是传进来的对象，不是副本。 */
  public end: PointF;

  constructor(visual: Visual, scale: PointF, time: number) {
    super(visual, time);
    this.visual = visual;
    this.start = visual.scale;
    this.end = scale;
  }

  // 每次换一个新的 scale 对象。原地修改的话，start 是同一个对象，起点会跟着变。
  protected override updateValues(progress: number): void {
    this.visual.scale = PointF.inter(this.start, this.end, progress);
  }
}
