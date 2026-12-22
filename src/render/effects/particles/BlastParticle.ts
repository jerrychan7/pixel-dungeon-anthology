// 对应 [BlastParticle.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/BlastParticle.java)。

import { renderRandom } from '@render/render-random';
import { particleFactory } from '../particle-factory';
import { ShrinkingParticle } from '@render/noosa/particles/PixelParticle';

export class BlastParticle extends ShrinkingParticle {
  static readonly FACTORY = particleFactory(
    BlastParticle,
    (p, x, y) => {
      p.reset(x, y);
    },
    true,
  );

  constructor() {
    super();
    this.color(0xee7722);
    this.acc.set(0, 50);
  }

  reset(x: number, y: number): void {
    this.revive();

    this.x = x;
    this.y = y;

    this.left = this.lifespan = renderRandom.Float();

    this.initialSize = 8;
    this.speed.polar(-renderRandom.Float(3.1415926), renderRandom.Float(32, 64));
  }

  override update(): void {
    super.update();
    this.am = this.left > 0.8 ? (1 - this.left) * 5 : 1;
  }
}
