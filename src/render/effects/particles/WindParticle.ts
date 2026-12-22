// 对应 [WindParticle.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/WindParticle.java)。

import { Dungeon } from '@logic/Dungeon';
import { Game } from '@platform/Game';
import { DungeonTilemap } from '@render/DungeonTilemap';
import { Group } from '@render/noosa/Group';
import { PixelParticle } from '@render/noosa/particles/PixelParticle';
import { renderRandom } from '@render/render-random';
import { at } from '@shared/at';
import { PointF } from '@shared/PointF';
import { particleFactory } from '../particle-factory';

// 全部风共用一个慢慢变化的风向。原版在类加载时取第一个方向，这里也是。
let windAngle = renderRandom.Float(PointF.PI2);
let windSpeed = new PointF().polar(windAngle, 5);

export class WindParticle extends PixelParticle {
  static readonly FACTORY = particleFactory(WindParticle, (p, x, y) => {
    p.reset(x, y);
  });

  // 原版的字段叫 size，这里同名的是方法。
  private strength = 0;

  constructor() {
    super();
    this.lifespan = renderRandom.Float(1, 2);
    this.strength = renderRandom.Float(3);
    this.scale.set(this.strength);
  }

  reset(x: number, y: number): void {
    this.revive();

    this.left = this.lifespan;

    this.speed.set(windSpeed);
    this.speed.scale(this.strength);

    this.x = x - (this.speed.x * this.lifespan) / 2;
    this.y = y - (this.speed.y * this.lifespan) / 2;

    windAngle += renderRandom.Float(-0.1, 0.1);
    windSpeed = new PointF().polar(windAngle, 5);

    this.am = 0;
  }

  override update(): void {
    super.update();

    const p = this.left / this.lifespan;
    this.am = (p < 0.5 ? p : 1 - p) * this.strength * 0.2;
  }
}

/** 原版的内部类 WindParticle.Wind：一个深坑格子上的风。 */
export class Wind extends Group {
  private readonly pos: number;
  private readonly x: number;
  private readonly y: number;
  private delay: number;

  constructor(pos: number) {
    super();

    this.pos = pos;
    const p = DungeonTilemap.tileToWorld(pos);
    this.x = p.x;
    this.y = p.y;

    this.delay = renderRandom.Float(5);
  }

  override update(): void {
    this.visible = at(Dungeon.visible, this.pos);
    if (!this.visible) {
      return;
    }
    super.update();

    this.delay -= Game.elapsed;
    if (this.delay <= 0) {
      this.delay = renderRandom.Float(5);

      this.recycle(WindParticle).reset(
        this.x + renderRandom.Float(DungeonTilemap.SIZE),
        this.y + renderRandom.Float(DungeonTilemap.SIZE),
      );
    }
  }
}
