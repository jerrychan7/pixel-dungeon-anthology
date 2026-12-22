// 对应 [DiscardedItemSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/DiscardedItemSprite.java)。

import { Game } from '@platform/Game';
import { ItemSprite } from './ItemSprite';

export class DiscardedItemSprite extends ItemSprite {
  constructor() {
    super();

    this.originToCenter();
    this.angularSpeed = 720;
  }

  override drop(): void {
    this.scale.set(1);
    this.am = 1;
  }

  override update(): void {
    super.update();

    // 缩小的速度和帧率有关，原版如此。
    this.scale.set(this.scale.x * 0.9);
    if ((this.am -= Game.elapsed) <= 0) {
      this.removeSelf();
    }
  }
}
