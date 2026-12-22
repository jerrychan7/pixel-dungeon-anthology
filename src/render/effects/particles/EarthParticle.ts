// 对应 [EarthParticle.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/EarthParticle.java)。

import { ColorMath } from '@shared/ColorMath';
import { renderRandom } from '@render/render-random';
import { particleFactory } from '../particle-factory';
import { PixelParticle } from '@render/noosa/particles/PixelParticle';

export class EarthParticle extends PixelParticle {
  static readonly FACTORY = particleFactory(EarthParticle, (p, x, y) => {
    p.reset(x, y);
  });

  constructor() {
    super();
    this.color(ColorMath.random(0x444444, 0x777766, () => renderRandom.Float()));
    this.angle = renderRandom.Float(-30, 30);

    this.lifespan = 0.5;
  }

  reset(x: number, y: number): void {
    this.revive();

    this.x = x;
    this.y = y;
    this.left = this.lifespan;
  }

  override update(): void {
    super.update();
    const p = this.left / this.lifespan;
    this.size((p < 0.5 ? p : 1 - p) * 16);
  }
}
