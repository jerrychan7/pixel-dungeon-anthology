// 对应 [EnergyParticle.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/EnergyParticle.java)。

import { renderRandom } from '@render/render-random';
import { PointF } from '@shared/PointF';
import { particleFactory } from '../particle-factory';
import { PixelParticle } from '@render/noosa/particles/PixelParticle';

export class EnergyParticle extends PixelParticle {
  static readonly FACTORY = particleFactory(
    EnergyParticle,
    (p, x, y) => {
      p.reset(x, y);
    },
    true,
  );

  constructor() {
    super();
    this.lifespan = 1;
    this.color(0xffffaa);

    this.speed.polar(renderRandom.Float(PointF.PI2), renderRandom.Float(24, 32));
  }

  reset(x: number, y: number): void {
    this.revive();

    this.left = this.lifespan;

    this.x = x - this.speed.x * this.lifespan;
    this.y = y - this.speed.y * this.lifespan;
  }

  override update(): void {
    super.update();
    const p = this.left / this.lifespan;
    this.am = p < 0.5 ? p * p * 4 : (1 - p) * 2;
    this.size(renderRandom.Float((5 * this.left) / this.lifespan));
  }
}
