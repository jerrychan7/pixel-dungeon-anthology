// 对应 [Pushing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Pushing.java#Effect,end,delay) 和 [Swap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Swap.java#Effect,sprite,end,passed,update) 里的内部类 Effect：
// 两个类做同一件事，只是时长不同，这里合成一个。规则部分在 src/logic/effects/。
// 1.9.2a 的改动见 [ScrollOfMirrorImage.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMirrorImage.java#Effect,update)。

import { Game } from '@platform/Game';
import { Visual } from '@render/noosa/Visual';
import type { PointF } from '@shared/PointF';

/** 把 sprite 在 seconds 秒里从 from 匀减速滑到 end。 */
export class Slide extends Visual {
  private readonly sprite: Visual;
  private readonly end: PointF;
  private readonly seconds: number;
  private readonly done: () => void;
  /** 真时滑动的同时从透明渐渐显出来。 */
  fadesIn = false;
  private passed = 0;

  constructor(sprite: Visual, from: PointF, end: PointF, seconds: number, done: () => void) {
    super(0, 0, 0, 0);
    this.sprite = sprite;
    this.end = end;
    this.seconds = seconds;
    this.done = done;

    this.point(from);
    this.speed.set((2 * (end.x - this.x)) / seconds, (2 * (end.y - this.y)) / seconds);
    this.acc.set(-this.speed.x / seconds, -this.speed.y / seconds);
  }

  override update(): void {
    super.update();
    this.passed += Game.elapsed;
    if (this.passed < this.seconds) {
      this.sprite.x = this.x;
      this.sprite.y = this.y;
    } else {
      this.sprite.point(this.end);
      this.killAndErase();
      this.done();
    }
    // 镜像卷轴的渐显。和原版一样放在收尾以后，最后一帧会设成略大于 1 的值。
    if (this.fadesIn) {
      this.sprite.am = this.passed / this.seconds;
    }
  }
}
