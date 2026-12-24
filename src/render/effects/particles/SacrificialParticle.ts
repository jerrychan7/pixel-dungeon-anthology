// 对应 [SacrificialParticle.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/SacrificialParticle.java)。
// 1.9.2a 的改动见 [SacrificialParticle.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/effects/particles/SacrificialParticle.java#reset)。

import { particleFactory } from '../particle-factory';
import { ShrinkingParticle } from '@render/noosa/particles/PixelParticle';
import { renderRandom } from '@render/render-random';

export class SacrificialParticle extends ShrinkingParticle {
  static readonly FACTORY = particleFactory(
    SacrificialParticle,
    (p, x, y) => {
      p.reset(x, y);
    },
    true,
  );

  constructor() {
    super();
    this.color(0x4488ee);
    this.lifespan = 0.6;

    this.acc.set(0, -100);
  }

  reset(x: number, y: number): void {
    this.revive();

    this.x = x;
    this.y = y - 4;

    this.left = this.lifespan;

    this.initialSize = 4;
    this.speed.set(renderRandom.Float(-8, 8), 0);
  }

  override update(): void {
    super.update();
    const p = this.left / this.lifespan;
    this.am = p > 0.75 ? (1 - p) * 4 : 1;
  }
}
