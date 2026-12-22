// 对应 [LeafParticle.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/LeafParticle.java)。原版的静态字段 color1、color2 没有使用处，不移植。

import { Dungeon } from '@logic/Dungeon';
import { ShrinkingParticle } from '@render/noosa/particles/PixelParticle';
import { renderRandom } from '@render/render-random';
import { present } from '@shared/at';
import { ColorMath } from '@shared/ColorMath';
import { particleFactory } from '../particle-factory';

export class LeafParticle extends ShrinkingParticle {
  static readonly GENERAL = particleFactory(LeafParticle, (p, x, y) => {
    p.color(ColorMath.random(0x004400, 0x88cc44, () => renderRandom.Float()));
    p.reset(x, y);
  });

  static readonly LEVEL_SPECIFIC = particleFactory(LeafParticle, (p, x, y) => {
    const level = present(Dungeon.level, 'Dungeon.level');
    p.color(ColorMath.random(level.color1, level.color2, () => renderRandom.Float()));
    p.reset(x, y);
  });

  constructor() {
    super();
    this.lifespan = 1.2;
    this.acc.set(0, 25);
  }

  reset(x: number, y: number): void {
    this.revive();

    this.x = x;
    this.y = y;

    this.speed.set(renderRandom.Float(-8, 8), -20);

    this.left = this.lifespan;
    this.initialSize = renderRandom.Float(2, 3);
  }
}
