// 1.9.2a 的改动见 [WrathParticle.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/effects/particles/WrathParticle.java#WrathParticle,FACTORY,reset,update)。

import { particleFactory } from '../particle-factory';
import { PixelParticle } from '@render/noosa/particles/PixelParticle';
import { renderRandom } from '@render/render-random';
import { PointF } from '@shared/PointF';

export class WrathParticle extends PixelParticle {
  static readonly FACTORY = particleFactory(
    WrathParticle,
    (p, x, y) => {
      p.reset(x, y);
    },
    true,
  );

  constructor() {
    super();
    this.color(0x4488ee);
    this.lifespan = 0.5;
  }

  reset(x: number, y: number): void {
    this.revive();

    this.x = x;
    this.y = y;

    this.left = this.lifespan;

    const a = renderRandom.Float(PointF.PI2);
    this.angle = a / PointF.G2R;
    this.speed.set(Math.cos(a) * 64, Math.sin(a) * 64);
    this.acc.set(this.speed.x, this.speed.y);
    this.scale.set(16, 1);
  }

  override update(): void {
    super.update();
    this.am = this.left / this.lifespan;
    this.scale.x = 16 / (this.am + 0.1);
    this.scale.y = 3 - this.am * 2;
  }
}
