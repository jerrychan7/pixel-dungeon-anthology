// 对应 [BloodParticle.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/BloodParticle.java)。

import { particleFactory } from '../particle-factory';
import { ShrinkingParticle } from '@render/noosa/particles/PixelParticle';

export class BloodParticle extends ShrinkingParticle {
  static readonly FACTORY = particleFactory(BloodParticle, (p, x, y) => {
    p.reset(x, y);
  });

  constructor() {
    super();
    this.color(0xcc0000);
    this.lifespan = 0.8;

    this.acc.set(0, 40);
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
    this.am = p > 0.6 ? (1 - p) * 2.5 : 1;
  }
}
