// 对应 [PoisonParticle.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/PoisonParticle.java)。

import { ColorMath } from '@shared/ColorMath';
import { renderRandom } from '@render/render-random';
import { particleFactory } from '../particle-factory';
import { PixelParticle } from '@render/noosa/particles/PixelParticle';

export class PoisonParticle extends PixelParticle {
  static readonly MISSILE = particleFactory(
    PoisonParticle,
    (p, x, y) => {
      p.resetMissile(x, y);
    },
    true,
  );
  static readonly SPLASH = particleFactory(
    PoisonParticle,
    (p, x, y) => {
      p.resetSplash(x, y);
    },
    true,
  );

  constructor() {
    super();
    this.lifespan = 0.6;

    this.acc.set(0, 30);
  }

  resetMissile(x: number, y: number): void {
    this.revive();

    this.x = x;
    this.y = y;

    this.left = this.lifespan;

    this.speed.polar(-renderRandom.Float(3.1415926), renderRandom.Float(6));
  }

  resetSplash(x: number, y: number): void {
    this.revive();

    this.x = x;
    this.y = y;

    this.left = this.lifespan;

    this.speed.polar(renderRandom.Float(3.1415926), renderRandom.Float(10, 20));
  }

  override update(): void {
    super.update();
    // 透明度 1 到 0，大小 1 到 4，颜色 0x8844ff 到 0x00ff00
    this.am = this.left / this.lifespan;
    this.size(4 - this.am * 3);
    this.color(ColorMath.interpolate(0x00ff00, 0x8844ff, this.am));
  }
}
