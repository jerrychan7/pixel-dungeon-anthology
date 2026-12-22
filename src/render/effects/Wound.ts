// 对应 [Wound.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Wound.java)。
// 原版的几个 hit 重载合成 hit(层, 格子, 角度)：调用方自己给出角色所在的层和格子。

import { LevelGrid } from '@logic/levels/LevelGrid';
import { Game } from '@platform/Game';
import { DungeonTilemap } from '@render/DungeonTilemap';
import { Image } from '@render/noosa/Image';
import type { Group } from '@render/noosa/Group';
import { Effects } from './Effects';

export class Wound extends Image {
  private static readonly TIME_TO_FADE = 0.8;

  private time = 0;

  constructor() {
    super(Effects.get('wound'));
    this.origin.set(this.width / 2, this.height / 2);
  }

  reset(p: number): void {
    this.revive();

    this.x = (p % LevelGrid.WIDTH) * DungeonTilemap.SIZE + (DungeonTilemap.SIZE - this.width) / 2;
    this.y =
      Math.trunc(p / LevelGrid.WIDTH) * DungeonTilemap.SIZE +
      (DungeonTilemap.SIZE - this.height) / 2;

    this.time = Wound.TIME_TO_FADE;
  }

  override update(): void {
    super.update();

    this.time -= Game.elapsed;
    if (this.time <= 0) {
      this.kill();
    } else {
      const p = this.time / Wound.TIME_TO_FADE;
      this.alpha(p);
      this.scale.x = 1 + p;
    }
  }

  static hit(parent: Group, pos: number, angle = 0): void {
    const w = parent.recycle(Wound);
    parent.bringToFront(w);
    w.reset(pos);
    w.angle = angle;
  }
}
