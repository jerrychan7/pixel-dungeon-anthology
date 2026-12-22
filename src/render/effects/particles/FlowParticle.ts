// 对应 [FlowParticle.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/FlowParticle.java)。

import { Dungeon } from '@logic/Dungeon';
import { Game } from '@platform/Game';
import { DungeonTilemap } from '@render/DungeonTilemap';
import { Group } from '@render/noosa/Group';
import { PixelParticle } from '@render/noosa/particles/PixelParticle';
import { renderRandom } from '@render/render-random';
import { at } from '@shared/at';
import { particleFactory } from '../particle-factory';

export class FlowParticle extends PixelParticle {
  static readonly FACTORY = particleFactory(FlowParticle, (p, x, y) => {
    p.reset(x, y);
  });

  constructor() {
    super();
    this.lifespan = 0.6;
    this.acc.set(0, 32);
    this.angularSpeed = renderRandom.Float(-360, 360);
  }

  reset(x: number, y: number): void {
    this.revive();

    this.left = this.lifespan;

    this.x = x;
    this.y = y;

    this.am = 0;
    this.size(0);
    this.speed.set(0);
  }

  override update(): void {
    super.update();

    const p = this.left / this.lifespan;
    this.am = (p < 0.5 ? p : 1 - p) * 0.6;
    this.size((1 - p) * 4);
  }
}

/** 原版的内部类 FlowParticle.Flow：深坑上方的水往下流。 */
export class Flow extends Group {
  private static readonly DELAY = 0.1;

  private readonly pos: number;
  private readonly x: number;
  private readonly y: number;
  private delay: number;

  constructor(pos: number) {
    super();

    this.pos = pos;

    const p = DungeonTilemap.tileToWorld(pos);
    this.x = p.x;
    this.y = p.y + DungeonTilemap.SIZE - 1;

    this.delay = renderRandom.Float(Flow.DELAY);
  }

  override update(): void {
    this.visible = at(Dungeon.visible, this.pos);
    if (!this.visible) {
      return;
    }
    super.update();

    this.delay -= Game.elapsed;
    if (this.delay <= 0) {
      this.delay = renderRandom.Float(Flow.DELAY);

      this.recycle(FlowParticle).reset(this.x + renderRandom.Float(DungeonTilemap.SIZE), this.y);
    }
  }
}
