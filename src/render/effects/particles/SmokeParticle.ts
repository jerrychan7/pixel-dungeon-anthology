// 对应 [SmokeParticle.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/SmokeParticle.java)。

import { renderRandom } from '@render/render-random';
import { particleFactory } from '../particle-factory';
import { PixelParticle } from '@render/noosa/particles/PixelParticle';

export class SmokeParticle extends PixelParticle {
  static readonly FACTORY = particleFactory(SmokeParticle, (p, x, y) => {
    p.reset(x, y);
  });

  constructor() {
    super();
    this.color(0x222222);

    this.acc.set(0, -40);
  }

  reset(x: number, y: number): void {
    this.revive();

    this.x = x;
    this.y = y;

    this.left = this.lifespan = renderRandom.Float(0.6, 1);
    this.speed.set(renderRandom.Float(-4, 4), renderRandom.Float(-8, 8));
  }

  override update(): void {
    super.update();
    const p = this.left / this.lifespan;
    this.am = p > 0.8 ? 2 - 2 * p : p * 0.5;
    this.size(16 - p * 8);
  }
}
