// 对应 [Splash.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Splash.java)。
// 原版的 at(int cell, …) 重载在这里叫 atCell，带方向和角度的重载叫 atCone。内部类 SplashFactory 是本文件里的工厂类。

import { DungeonTilemap } from '@render/DungeonTilemap';
import { Emitter, EmitterFactory } from '@render/noosa/particles/Emitter';
import { ShrinkingParticle } from '@render/noosa/particles/PixelParticle';
import { renderRandom } from '@render/render-random';
import { GameScene } from '@render/scenes/GameScene';
import type { PointF } from '@shared/PointF';

class SplashFactory extends EmitterFactory {
  color = 0;
  dir = 0;
  cone = 0;

  emit(emitter: Emitter, _index: number, x: number, y: number): void {
    const p = emitter.recycle(ShrinkingParticle);

    p.resetPixel(x, y, this.color, 4, renderRandom.Float(0.5, 1.0));
    p.speed.polar(
      renderRandom.Float(this.dir - this.cone / 2, this.dir + this.cone / 2),
      renderRandom.Float(40, 80),
    );
    p.acc.set(0, 100);
  }
}

const FACTORY = new SplashFactory();

export class Splash {
  static atCell(cell: number, color: number, n: number): void {
    Splash.at(DungeonTilemap.tileCenterToWorld(cell), color, n);
  }

  static at(p: PointF, color: number, n: number): void {
    Splash.atCone(p, -3.1415926 / 2, 3.1415926, color, n);
  }

  // 工厂是共用的一个对象，发射器里的粒子在 burst 之后的更新里才读它，
  // 同一帧里后一次调用会改掉前一次的颜色和方向，原版如此。
  static atCone(p: PointF, dir: number, cone: number, color: number, n: number): void {
    if (n <= 0) {
      return;
    }

    const emitter = GameScene.emitter();
    emitter.pos(p);

    FACTORY.color = color;
    FACTORY.dir = dir;
    FACTORY.cone = cone;
    emitter.burst(FACTORY, n);
  }
}
