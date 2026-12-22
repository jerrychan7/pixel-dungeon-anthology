// 对应 [PosTweener.java](/pd.ignore/original/PD-classes/com/watabou/noosa/tweeners/PosTweener.java#PosTweener,visual,start,end,updateValues)。

import { PointF } from '@shared/PointF';
import type { Visual } from '../Visual';
import { Tweener } from './Tweener';

export class PosTweener extends Tweener {
  public visual: Visual;

  public start: PointF;
  /** 就是传进来的对象，不是副本。 */
  public end: PointF;

  constructor(visual: Visual, pos: PointF, time: number) {
    super(visual, time);
    this.visual = visual;
    this.start = visual.point();
    this.end = pos;
  }

  protected override updateValues(progress: number): void {
    this.visual.point(PointF.inter(this.start, this.end, progress));
  }
}
