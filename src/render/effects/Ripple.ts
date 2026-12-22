// 对应 [Ripple.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Ripple.java)。

import { LevelGrid } from '@logic/levels/LevelGrid';
import { Game } from '@platform/Game';
import { DungeonTilemap } from '@render/DungeonTilemap';
import { Image } from '@render/noosa/Image';
import { Effects } from './Effects';

export class Ripple extends Image {
  private static readonly TIME_TO_FADE = 0.5;

  private time = 0;

  constructor() {
    super(Effects.get('ripple'));
  }

  reset(p: number): void {
    this.revive();

    this.x = (p % LevelGrid.WIDTH) * DungeonTilemap.SIZE;
    this.y = Math.trunc(p / LevelGrid.WIDTH) * DungeonTilemap.SIZE;

    this.origin.set(this.width / 2, this.height / 2);
    this.scale.set(0);

    this.time = Ripple.TIME_TO_FADE;
  }

  override update(): void {
    super.update();

    this.time -= Game.elapsed;
    if (this.time <= 0) {
      this.kill();
    } else {
      const p = this.time / Ripple.TIME_TO_FADE;
      this.scale.set(1 - p);
      this.alpha(p);
    }
  }
}
