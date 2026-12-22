// 对应 [ShadowParticle.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/ShadowParticle.java)。

import { ColorMath } from '@shared/ColorMath';
import { renderRandom } from '@render/render-random';
import { PointF } from '@shared/PointF';
import { particleFactory } from '../particle-factory';
import { ShrinkingParticle } from '@render/noosa/particles/PixelParticle';

export class ShadowParticle extends ShrinkingParticle {
  static readonly MISSILE = particleFactory(ShadowParticle, (p, x, y) => {
    p.reset(x, y);
  });
  static readonly CURSE = particleFactory(ShadowParticle, (p, x, y) => {
    p.resetCurse(x, y);
  });
  static readonly UP = particleFactory(ShadowParticle, (p, x, y) => {
    p.resetUp(x, y);
  });

  constructor() {
    super();
  }

  reset(x: number, y: number): void {
    this.revive();

    this.x = x;
    this.y = y;

    this.speed.set(renderRandom.Float(-5, 5), renderRandom.Float(-5, 5));

    this.initialSize = 6;
    this.left = this.lifespan = 0.5;
  }

  resetCurse(x: number, y: number): void {
    this.revive();

    this.initialSize = 8;
    this.left = this.lifespan = 0.5;

    this.speed.polar(renderRandom.Float(PointF.PI2), renderRandom.Float(16, 32));
    this.x = x - this.speed.x * this.lifespan;
    this.y = y - this.speed.y * this.lifespan;
  }

  resetUp(x: number, y: number): void {
    this.revive();

    this.speed.set(renderRandom.Float(-8, 8), renderRandom.Float(-32, -48));
    this.x = x;
    this.y = y;

    this.initialSize = 6;
    this.left = this.lifespan = 1;
  }

  override update(): void {
    super.update();
    const p = this.left / this.lifespan;
    this.color(ColorMath.interpolate(0x000000, 0x440044, p));
    this.am = p < 0.5 ? p * p * 4 : (1 - p) * 2;
  }
}
