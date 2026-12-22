// 对应 [PurpleParticle.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/PurpleParticle.java)。

import { ColorMath } from '@shared/ColorMath';
import { renderRandom } from '@render/render-random';
import { PointF } from '@shared/PointF';
import { particleFactory } from '../particle-factory';
import { PixelParticle } from '@render/noosa/particles/PixelParticle';

export class PurpleParticle extends PixelParticle {
  static readonly MISSILE = particleFactory(PurpleParticle, (p, x, y) => {
    p.reset(x, y);
  });
  static readonly BURST = particleFactory(
    PurpleParticle,
    (p, x, y) => {
      p.resetBurst(x, y);
    },
    true,
  );

  constructor() {
    super();
    this.lifespan = 0.5;
  }

  reset(x: number, y: number): void {
    this.revive();

    this.x = x;
    this.y = y;

    this.speed.set(renderRandom.Float(-5, 5), renderRandom.Float(-5, 5));

    this.left = this.lifespan;
  }

  resetBurst(x: number, y: number): void {
    this.revive();

    this.x = x;
    this.y = y;

    this.speed.polar(renderRandom.Float(PointF.PI2), renderRandom.Float(16, 32));

    this.left = this.lifespan;
  }

  override update(): void {
    super.update();
    // 透明度 1 到 0，大小 1 到 5，颜色 0xff0044 到 0x220066
    this.am = this.left / this.lifespan;
    this.size(5 - this.am * 4);
    this.color(ColorMath.interpolate(0x220066, 0xff0044, this.am));
  }
}
