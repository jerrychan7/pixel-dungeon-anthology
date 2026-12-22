// 对应 [MagicMissile.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/MagicMissile.java)。
// 回调是函数。原版的内部粒子类 MagicParticle、EarthParticle、WhiteParticle、SlowParticle、ForceParticle、ColdParticle 是本文件里的类，
// EarthParticle 和 effects/particles 里的同名类不同，这里叫 MissileEarthParticle。
// ForceParticle 的 reset( index, x, y ) 叫 resetForce。

import type { MagicName } from '@logic/GameEvent';
import { Game } from '@platform/Game';
import { DungeonTilemap } from '@render/DungeonTilemap';
import type { Group } from '@render/noosa/Group';
import { Emitter } from '@render/noosa/particles/Emitter';
import { PixelParticle, ShrinkingParticle } from '@render/noosa/particles/PixelParticle';
import { renderRandom } from '@render/render-random';
import { ColorMath } from '@shared/ColorMath';
import { PointF } from '@shared/PointF';
import { particleFactory } from './particle-factory';
import { FlameParticle } from './particles/FlameParticle';
import { LeafParticle } from './particles/LeafParticle';
import { PoisonParticle } from './particles/PoisonParticle';
import { PurpleParticle } from './particles/PurpleParticle';
import { ShadowParticle } from './particles/ShadowParticle';
import { WoolParticle } from './particles/WoolParticle';

export class MagicParticle extends PixelParticle {
  static readonly FACTORY = particleFactory(
    MagicParticle,
    (p, x, y) => {
      p.reset(x, y);
    },
    true,
  );

  constructor() {
    super();
    this.color(0x88ccff);
    this.lifespan = 0.5;

    this.speed.set(renderRandom.Float(-10, 10), renderRandom.Float(-10, 10));
  }

  reset(x: number, y: number): void {
    this.revive();

    this.x = x;
    this.y = y;

    this.left = this.lifespan;
  }

  override update(): void {
    super.update();
    // 透明度 1 到 0，大小 1 到 4
    this.am = this.left / this.lifespan;
    this.size(4 - this.am * 3);
  }
}

export class MissileEarthParticle extends ShrinkingParticle {
  static readonly FACTORY = particleFactory(MissileEarthParticle, (p, x, y) => {
    p.reset(x, y);
  });

  constructor() {
    super();
    this.lifespan = 0.5;

    this.color(ColorMath.random(0x555555, 0x777766, () => renderRandom.Float()));

    this.acc.set(0, 40);
  }

  reset(x: number, y: number): void {
    this.revive();

    this.x = x;
    this.y = y;

    this.left = this.lifespan;
    this.initialSize = 4;

    this.speed.set(renderRandom.Float(-10, 10), renderRandom.Float(-10, 10));
  }
}

export class WhiteParticle extends PixelParticle {
  static readonly FACTORY = particleFactory(
    WhiteParticle,
    (p, x, y) => {
      p.reset(x, y);
    },
    true,
  );

  constructor() {
    super();
    this.lifespan = 0.4;

    this.am = 0.5;
  }

  reset(x: number, y: number): void {
    this.revive();

    this.x = x;
    this.y = y;

    this.left = this.lifespan;
  }

  override update(): void {
    super.update();
    // 大小 3 到 0
    this.size((this.left / this.lifespan) * 3);
  }
}

export class SlowParticle extends PixelParticle {
  static readonly FACTORY = particleFactory(
    SlowParticle,
    (p, x, y, _index, emitter) => {
      p.reset(x, y, emitter);
    },
    true,
  );

  private emitter: Emitter | null = null;

  constructor() {
    super();
    this.lifespan = 0.6;
    this.color(0x664422);
    this.size(2);
  }

  reset(x: number, y: number, emitter: Emitter): void {
    this.revive();

    this.x = x;
    this.y = y;
    this.emitter = emitter;

    this.left = this.lifespan;

    this.acc.set(0);
    this.speed.set(renderRandom.Float(-20, 20), renderRandom.Float(-20, 20));
  }

  override update(): void {
    super.update();

    this.am = this.left / this.lifespan;
    const emitter = this.emitter;
    if (emitter !== null) {
      this.acc.set((emitter.x - this.x) * 10, (emitter.y - this.y) * 10);
    }
  }
}

export class ForceParticle extends ShrinkingParticle {
  static readonly FACTORY = particleFactory(ForceParticle, (p, x, y, index) => {
    p.resetForce(index, x, y);
  });

  resetForce(index: number, x: number, y: number): void {
    this.resetPixel(x, y, 0xffffff, 8, 0.5);

    this.speed.polar((PointF.PI2 / 8) * index, 12);
    this.x -= this.speed.x * this.lifespan;
    this.y -= this.speed.y * this.lifespan;
  }

  override update(): void {
    super.update();

    this.am = (1 - this.left / this.lifespan) / 2;
  }
}

export class ColdParticle extends ShrinkingParticle {
  static readonly FACTORY = particleFactory(
    ColdParticle,
    (p, x, y) => {
      p.reset(x, y);
    },
    true,
  );

  constructor() {
    super();
    this.lifespan = 0.6;

    this.color(0x2244ff);
  }

  reset(x: number, y: number): void {
    this.revive();

    this.x = x;
    this.y = y;

    this.left = this.lifespan;
    this.initialSize = 8;
  }

  override update(): void {
    super.update();
    this.am = 1 - this.left / this.lifespan;
  }
}

export class MagicMissile extends Emitter {
  private static readonly SPEED = 200;

  private callback: (() => void) | null = null;

  private sx = 0;
  private sy = 0;
  // 原版的字段叫 time，和父类 Emitter 的重名。
  private timeLeft = 0;

  /** 原版的 reset( from, to, callback ) 和带速度的重载。 */
  reset(from: number, to: number, callback: () => void, velocity = MagicMissile.SPEED): void {
    this.callback = callback;

    this.revive();

    const pf = DungeonTilemap.tileCenterToWorld(from);
    const pt = DungeonTilemap.tileCenterToWorld(to);

    this.x = pf.x;
    this.y = pf.y;
    this.width = 0;
    this.height = 0;

    const d = PointF.diff(pt, pf);
    const speed = d.clone().normalize().scale(velocity);
    this.sx = speed.x;
    this.sy = speed.y;
    this.timeLeft = d.length() / velocity;
  }

  size(size: number): void {
    this.x -= size / 2;
    this.y -= size / 2;
    this.width = this.height = size;
  }

  static blueLight(group: Group, from: number, to: number, callback: () => void): void {
    const missile = group.recycle(MagicMissile);
    missile.reset(from, to, callback);
    missile.pour(MagicParticle.FACTORY, 0.01);
  }

  static fire(group: Group, from: number, to: number, callback: () => void): void {
    const missile = group.recycle(MagicMissile);
    missile.reset(from, to, callback);
    missile.size(4);
    missile.pour(FlameParticle.FACTORY, 0.01);
  }

  static earth(group: Group, from: number, to: number, callback: () => void): void {
    const missile = group.recycle(MagicMissile);
    missile.reset(from, to, callback);
    missile.size(2);
    missile.pour(MissileEarthParticle.FACTORY, 0.01);
  }

  static purpleLight(group: Group, from: number, to: number, callback: () => void): void {
    const missile = group.recycle(MagicMissile);
    missile.reset(from, to, callback);
    missile.size(2);
    missile.pour(PurpleParticle.MISSILE, 0.01);
  }

  static whiteLight(group: Group, from: number, to: number, callback: () => void): void {
    const missile = group.recycle(MagicMissile);
    missile.reset(from, to, callback);
    missile.size(4);
    missile.pour(WhiteParticle.FACTORY, 0.01);
  }

  static wool(group: Group, from: number, to: number, callback: () => void): void {
    const missile = group.recycle(MagicMissile);
    missile.reset(from, to, callback);
    missile.size(3);
    missile.pour(WoolParticle.FACTORY, 0.01);
  }

  static poison(group: Group, from: number, to: number, callback: () => void): void {
    const missile = group.recycle(MagicMissile);
    missile.reset(from, to, callback);
    missile.size(3);
    missile.pour(PoisonParticle.MISSILE, 0.01);
  }

  static foliage(group: Group, from: number, to: number, callback: () => void): void {
    const missile = group.recycle(MagicMissile);
    missile.reset(from, to, callback);
    missile.size(4);
    missile.pour(LeafParticle.GENERAL, 0.01);
  }

  static slowness(group: Group, from: number, to: number, callback: () => void): void {
    const missile = group.recycle(MagicMissile);
    missile.reset(from, to, callback);
    missile.pour(SlowParticle.FACTORY, 0.01);
  }

  static force(group: Group, from: number, to: number, callback: () => void): void {
    const missile = group.recycle(MagicMissile);
    missile.reset(from, to, callback);
    missile.size(0);
    missile.pour(ForceParticle.FACTORY, 0.01);
  }

  static coldLight(group: Group, from: number, to: number, callback: () => void): void {
    const missile = group.recycle(MagicMissile);
    missile.reset(from, to, callback);
    missile.size(4);
    missile.pour(ColdParticle.FACTORY, 0.01);
  }

  static shadow(group: Group, from: number, to: number, callback: () => void): void {
    const missile = group.recycle(MagicMissile);
    missile.reset(from, to, callback);
    missile.size(4);
    missile.pour(ShadowParticle.MISSILE, 0.01);
  }

  /** 事件 magic 用。事件里的名字和方法名相同。 */
  static cast(name: MagicName, group: Group, from: number, to: number, callback: () => void): void {
    MagicMissile[name](group, from, to, callback);
  }

  override update(): void {
    super.update();
    if (this.on) {
      const d = Game.elapsed;
      this.x += this.sx * d;
      this.y += this.sy * d;
      this.timeLeft -= d;
      if (this.timeLeft <= 0) {
        this.on = false;
        this.callback?.();
      }
    }
  }
}
