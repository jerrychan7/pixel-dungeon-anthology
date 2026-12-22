// 对应 [WebParticle.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/WebParticle.java)。

import { renderRandom } from '@render/render-random';
import { particleFactory } from '../particle-factory';
import { PixelParticle } from '@render/noosa/particles/PixelParticle';

export class WebParticle extends PixelParticle {
  static readonly FACTORY = particleFactory(WebParticle, (p, x, y, _index, emitter) => {
    p.reset(x, y);
    for (let i = 1; i < 3; i += 1) {
      emitter.recycle(WebParticle).reset(x, y);
    }
  });

  constructor() {
    super();
    this.color(0xcccccc);
    this.lifespan = 2;
  }

  reset(x: number, y: number): void {
    this.revive();

    this.x = x;
    this.y = y;

    this.left = this.lifespan;
    this.angle = renderRandom.Float(360);
  }

  override update(): void {
    super.update();
    const p = this.left / this.lifespan;
    this.am = p < 0.5 ? p : 1 - p;
    this.scale.y = 16 + p * 8;
  }
}
