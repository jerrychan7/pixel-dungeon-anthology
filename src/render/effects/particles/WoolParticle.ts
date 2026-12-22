// 对应 [WoolParticle.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/WoolParticle.java)。

import { ColorMath } from '@shared/ColorMath';
import { renderRandom } from '@render/render-random';
import { particleFactory } from '../particle-factory';
import { ShrinkingParticle } from '@render/noosa/particles/PixelParticle';

export class WoolParticle extends ShrinkingParticle {
  static readonly FACTORY = particleFactory(WoolParticle, (p, x, y) => {
    p.reset(x, y);
  });

  constructor() {
    super();
    this.color(ColorMath.random(0x999999, 0xeeeee0, () => renderRandom.Float()));

    this.acc.set(0, -40);
  }

  reset(x: number, y: number): void {
    this.revive();

    this.x = x;
    this.y = y;

    this.left = this.lifespan = renderRandom.Float(0.6, 1);
    this.initialSize = 5;

    this.speed.set(renderRandom.Float(-10, 10), renderRandom.Float(-10, 10));
  }
}
