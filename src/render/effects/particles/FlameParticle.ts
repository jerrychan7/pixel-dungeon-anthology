// 对应 [FlameParticle.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/FlameParticle.java)。

import { particleFactory } from '../particle-factory';
import { ShrinkingParticle } from '@render/noosa/particles/PixelParticle';

export class FlameParticle extends ShrinkingParticle {
  static readonly FACTORY = particleFactory(
    FlameParticle,
    (p, x, y) => {
      p.reset(x, y);
    },
    true,
  );

  constructor() {
    super();
    this.color(0xee7722);
    this.lifespan = 0.6;

    this.acc.set(0, -80);
  }

  reset(x: number, y: number): void {
    this.revive();

    this.x = x;
    this.y = y;

    this.left = this.lifespan;

    this.initialSize = 4;
    this.speed.set(0);
  }

  override update(): void {
    super.update();
    const p = this.left / this.lifespan;
    this.am = p > 0.8 ? (1 - p) * 5 : 1;
  }
}
