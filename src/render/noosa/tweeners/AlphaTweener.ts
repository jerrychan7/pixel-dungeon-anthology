// 对应 [AlphaTweener.java](/pd.ignore/original/PD-classes/com/watabou/noosa/tweeners/AlphaTweener.java#AlphaTweener,image,start,delta,updateValues)。

import type { Visual } from '../Visual';
import { Tweener } from './Tweener';

export class AlphaTweener extends Tweener {
  public image: Visual;

  public start: number;
  public delta: number;

  constructor(image: Visual, alpha: number, time: number) {
    super(image, time);
    this.image = image;
    this.start = image.alpha();
    this.delta = alpha - this.start;
  }

  protected override updateValues(progress: number): void {
    this.image.alpha(this.start + this.delta * progress);
  }
}
