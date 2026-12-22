// 对应 [ShaftParticle.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/ShaftParticle.java)。

import { renderRandom } from '@render/render-random';
import { particleFactory } from '../particle-factory';
import { PixelParticle } from '@render/noosa/particles/PixelParticle';

export class ShaftParticle extends PixelParticle {
  static readonly FACTORY = particleFactory(
    ShaftParticle,
    (p, x, y) => {
      p.reset(x, y);
    },
    true,
  );

  private offs = 0;

  constructor() {
    super();
    this.lifespan = 1.2;
    this.speed.set(0, -6);
  }

  reset(x: number, y: number): void {
    this.revive();

    this.x = x;
    this.y = y;

    this.offs = -renderRandom.Float(this.lifespan);
    this.left = this.lifespan - this.offs;
  }

  override update(): void {
    super.update();
    const p = this.left / this.lifespan;
    this.am = p < 0.5 ? p : 1 - p;
    this.scale.x = (1 - p) * 4;
    this.scale.y = 16 + (1 - p) * 16;
  }
}
