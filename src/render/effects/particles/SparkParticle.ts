// 对应 [SparkParticle.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/SparkParticle.java)。

import { renderRandom } from '@render/render-random';
import { particleFactory } from '../particle-factory';
import { PixelParticle } from '@render/noosa/particles/PixelParticle';

export class SparkParticle extends PixelParticle {
  static readonly FACTORY = particleFactory(
    SparkParticle,
    (p, x, y) => {
      p.reset(x, y);
    },
    true,
  );

  constructor() {
    super();
    this.size(2);

    this.acc.set(0, 50);
  }

  reset(x: number, y: number): void {
    this.revive();

    this.x = x;
    this.y = y;

    this.left = this.lifespan = renderRandom.Float(0.5, 1.0);

    this.speed.polar(-renderRandom.Float(3.1415926), renderRandom.Float(20, 40));
  }

  override update(): void {
    super.update();
    this.size(renderRandom.Float((5 * this.left) / this.lifespan));
  }
}
