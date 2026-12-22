// 对应 [SnowParticle.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/SnowParticle.java)。

import { renderRandom } from '@render/render-random';
import { particleFactory } from '../particle-factory';
import { PixelParticle } from '@render/noosa/particles/PixelParticle';

export class SnowParticle extends PixelParticle {
  static readonly FACTORY = particleFactory(SnowParticle, (p, x, y) => {
    p.reset(x, y);
  });

  constructor() {
    super();
    this.speed.set(0, renderRandom.Float(5, 8));
    this.lifespan = 1.2;
  }

  reset(x: number, y: number): void {
    this.revive();

    this.x = x;
    this.y = y - this.speed.y * this.lifespan;

    this.left = this.lifespan;
  }

  override update(): void {
    super.update();
    const p = this.left / this.lifespan;
    this.am = (p < 0.5 ? p : 1 - p) * 1.5;
  }
}
