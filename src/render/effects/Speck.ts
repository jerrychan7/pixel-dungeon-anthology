// 对应 [Speck.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Speck.java)。
// 原版按类型缓存的匿名发射器工厂用 particleFactory 建。

import { Assets } from '@content/Assets';
import { Game } from '@platform/Game';
import { Image } from '@render/noosa/Image';
import type { EmitterFactory } from '@render/noosa/particles/Emitter';
import { TextureFilm } from '@render/noosa/TextureFilm';
import { renderRandom } from '@render/render-random';
import { present } from '@shared/at';
import { PointF } from '@shared/PointF';
import { particleFactory } from './particle-factory';

export class Speck extends Image {
  static readonly HEALING = 0;
  static readonly STAR = 1;
  static readonly LIGHT = 2;
  static readonly QUESTION = 3;
  static readonly UP = 4;
  static readonly SCREAM = 5;
  static readonly BONE = 6;
  static readonly WOOL = 7;
  static readonly ROCK = 8;
  static readonly NOTE = 9;
  static readonly CHANGE = 10;
  static readonly HEART = 11;
  static readonly BUBBLE = 12;
  static readonly STEAM = 13;
  static readonly COIN = 14;

  static readonly DISCOVER = 101;
  static readonly EVOKE = 102;
  static readonly MASTERY = 103;
  static readonly KIT = 104;
  static readonly RATTLE = 105;
  static readonly JET = 106;
  static readonly TOXIC = 107;
  static readonly PARALYSIS = 108;
  static readonly DUST = 109;
  static readonly FORGE = 110;
  static readonly CONFUSION = 111;

  private static readonly SIZE = 7;

  private type = 0;
  private lifespan = 0;
  private left = 0;

  private static film: TextureFilm | null = null;

  private static readonly factories = new Map<number, EmitterFactory>();

  // 每种类型 reset 时设速度、寿命和颜色，和每帧按已过比例 p 改透明度、缩放。原版是两个 switch。
  private static readonly INITS = new Map<number, (s: Speck, index: number) => void>([
    [
      Speck.HEALING,
      (s) => {
        s.speed.set(0, -20);
        s.lifespan = 1;
      },
    ],
    [
      Speck.STAR,
      (s) => {
        s.speed.polar(renderRandom.Float(2 * 3.1415926), renderRandom.Float(128));
        s.acc.set(0, 128);
        s.angle = renderRandom.Float(360);
        s.angularSpeed = renderRandom.Float(-360, 360);
        s.lifespan = 1;
      },
    ],
    [
      Speck.FORGE,
      (s) => {
        s.speed.polar(-renderRandom.Float(3.1415926), renderRandom.Float(64));
        s.acc.set(0, 128);
        s.angle = renderRandom.Float(360);
        s.angularSpeed = renderRandom.Float(-360, 360);
        s.lifespan = 0.51;
      },
    ],
    [
      Speck.EVOKE,
      (s) => {
        s.speed.polar(-renderRandom.Float(3.1415926), 50);
        s.acc.set(0, 50);
        s.angle = renderRandom.Float(360);
        s.angularSpeed = renderRandom.Float(-180, 180);
        s.lifespan = 1;
      },
    ],
    [
      Speck.KIT,
      (s, index) => {
        s.speed.polar((index * 3.1415926) / 5, 50);
        s.acc.set(-s.speed.x, -s.speed.y);
        s.angle = index * 36;
        s.angularSpeed = 360;
        s.lifespan = 1;
      },
    ],
    [
      Speck.MASTERY,
      (s) => {
        s.speed.set(
          renderRandom.Int(2) === 0 ? renderRandom.Float(-128, -64) : renderRandom.Float(64, 128),
          0,
        );
        s.angularSpeed = s.speed.x < 0 ? -180 : 180;
        s.acc.set(-s.speed.x, 0);
        s.lifespan = 0.5;
      },
    ],
    [
      Speck.LIGHT,
      (s) => {
        s.angle = renderRandom.Float(360);
        s.angularSpeed = 90;
        s.lifespan = 1;
      },
    ],
    [
      Speck.DISCOVER,
      (s) => {
        s.angle = renderRandom.Float(360);
        s.angularSpeed = 90;
        s.lifespan = 0.5;
        s.am = 0;
      },
    ],
    [
      Speck.QUESTION,
      (s) => {
        s.lifespan = 0.8;
      },
    ],
    [
      Speck.UP,
      (s) => {
        s.speed.set(0, -20);
        s.lifespan = 1;
      },
    ],
    [
      Speck.SCREAM,
      (s) => {
        s.lifespan = 0.9;
      },
    ],
    [
      Speck.BONE,
      (s) => {
        s.lifespan = 0.2;
        s.speed.polar(renderRandom.Float(2 * 3.1415926), 24 / s.lifespan);
        s.acc.set(0, 128);
        s.angle = renderRandom.Float(360);
        s.angularSpeed = 360;
      },
    ],
    [
      Speck.RATTLE,
      (s) => {
        s.lifespan = 0.5;
        s.speed.set(0, -200);
        s.acc.set(0, (-2 * s.speed.y) / s.lifespan);
        s.angle = renderRandom.Float(360);
        s.angularSpeed = 360;
      },
    ],
    [
      Speck.WOOL,
      (s) => {
        s.lifespan = 0.5;
        s.speed.set(0, -50);
        s.angle = renderRandom.Float(360);
        s.angularSpeed = renderRandom.Float(-360, 360);
      },
    ],
    [
      Speck.ROCK,
      (s) => {
        s.angle = renderRandom.Float(360);
        s.angularSpeed = renderRandom.Float(-360, 360);
        s.scale.set(renderRandom.Float(1, 2));
        s.speed.set(0, 64);
        s.lifespan = 0.2;
        s.y -= s.speed.y * s.lifespan;
      },
    ],
    [
      Speck.NOTE,
      (s) => {
        s.angularSpeed = renderRandom.Float(-30, 30);
        s.speed.polar((s.angularSpeed - 90) * PointF.G2R, 30);
        s.lifespan = 1;
      },
    ],
    [
      Speck.CHANGE,
      (s) => {
        s.angle = renderRandom.Float(360);
        s.speed.polar((s.angle - 90) * PointF.G2R, renderRandom.Float(4, 12));
        s.lifespan = 1.5;
      },
    ],
    [
      Speck.HEART,
      (s) => {
        s.speed.set(renderRandom.Int(-10, 10), -40);
        s.angularSpeed = renderRandom.Float(-45, 45);
        s.lifespan = 1;
      },
    ],
    [
      Speck.BUBBLE,
      (s) => {
        s.speed.set(0, -15);
        s.scale.set(renderRandom.Float(0.8, 1));
        s.lifespan = renderRandom.Float(0.8, 1.5);
      },
    ],
    [
      Speck.STEAM,
      (s) => {
        s.speed.y = -renderRandom.Float(20, 30);
        s.angularSpeed = renderRandom.Float(180);
        s.angle = renderRandom.Float(360);
        s.lifespan = 1;
      },
    ],
    [
      Speck.JET,
      (s) => {
        s.speed.y = 32;
        s.acc.y = -64;
        s.angularSpeed = renderRandom.Float(180, 360);
        s.angle = renderRandom.Float(360);
        s.lifespan = 0.5;
      },
    ],
    [
      Speck.TOXIC,
      (s) => {
        s.hardlight(0x50ff60);
        s.angularSpeed = 30;
        s.angle = renderRandom.Float(360);
        s.lifespan = renderRandom.Float(1, 3);
      },
    ],
    [
      Speck.PARALYSIS,
      (s) => {
        s.hardlight(0xffff66);
        s.angularSpeed = -30;
        s.angle = renderRandom.Float(360);
        s.lifespan = renderRandom.Float(1, 3);
      },
    ],
    [
      Speck.CONFUSION,
      (s) => {
        s.hardlight(renderRandom.Int(0x1000000) | 0x000080);
        s.angularSpeed = renderRandom.Float(-20, 20);
        s.angle = renderRandom.Float(360);
        s.lifespan = renderRandom.Float(1, 3);
      },
    ],
    [
      Speck.DUST,
      (s) => {
        s.hardlight(0xffff66);
        s.angle = renderRandom.Float(360);
        s.speed.polar(renderRandom.Float(2 * 3.1415926), renderRandom.Float(16, 48));
        s.lifespan = 0.5;
      },
    ],
    [
      Speck.COIN,
      (s) => {
        s.speed.polar(-PointF.PI * renderRandom.Float(0.3, 0.7), renderRandom.Float(48, 96));
        s.acc.y = 256;
        s.lifespan = (-s.speed.y / s.acc.y) * 2;
      },
    ],
  ]);

  private static readonly FADES = new Map<number, (s: Speck, p: number, half: number) => void>([
    [
      Speck.STAR,
      (s, p) => {
        s.scale.set(1 - p);
        s.am = p < 0.2 ? p * 5 : (1 - p) * 1.25;
      },
    ],
    [
      Speck.FORGE,
      (s, p) => {
        s.scale.set(1 - p);
        s.am = p < 0.2 ? p * 5 : (1 - p) * 1.25;
      },
    ],
    [
      Speck.KIT,
      (s, p) => {
        s.am = 1 - p * p;
      },
    ],
    [
      Speck.MASTERY,
      (s, p) => {
        s.am = 1 - p * p;
      },
    ],
    [
      Speck.EVOKE,
      (s, p) => {
        s.am = p < 0.5 ? 1 : 2 - p * 2;
      },
    ],
    [
      Speck.HEALING,
      (s, p) => {
        s.am = p < 0.5 ? 1 : 2 - p * 2;
      },
    ],
    [
      Speck.LIGHT,
      (s, p) => {
        s.am = p < 0.2 ? p * 5 : (1 - p) * 1.25;
        s.scale.set(s.am);
      },
    ],
    [
      Speck.DISCOVER,
      (s, p, half) => {
        s.am = 1 - p;
        s.scale.set(half * 2);
      },
    ],
    [
      Speck.QUESTION,
      (s, _p, half) => {
        s.scale.set(Math.sqrt(half) * 3);
      },
    ],
    [
      Speck.UP,
      (s, _p, half) => {
        s.scale.set(Math.sqrt(half) * 2);
      },
    ],
    [
      Speck.SCREAM,
      (s, p, half) => {
        s.am = Math.sqrt(half * 2);
        s.scale.set(p * 7);
      },
    ],
    [
      Speck.BONE,
      (s, p) => {
        s.am = p < 0.9 ? 1 : (1 - p) * 10;
      },
    ],
    [
      Speck.RATTLE,
      (s, p) => {
        s.am = p < 0.9 ? 1 : (1 - p) * 10;
      },
    ],
    [
      Speck.ROCK,
      (s, p) => {
        s.am = p < 0.2 ? p * 5 : 1;
      },
    ],
    [
      Speck.NOTE,
      (s, p) => {
        s.am = 1 - p * p;
      },
    ],
    [
      Speck.WOOL,
      (s, p) => {
        s.scale.set(1 - p);
      },
    ],
    [
      Speck.CHANGE,
      (s, p, half) => {
        s.am = Math.sqrt(half * 2);
        s.scale.y = (1 + p) * 0.5;
        s.scale.x = s.scale.y * Math.cos(s.left * 15);
      },
    ],
    [
      Speck.HEART,
      (s, p) => {
        s.scale.set(1 - p);
        s.am = 1 - p * p;
      },
    ],
    [
      Speck.BUBBLE,
      (s, p) => {
        s.am = p < 0.2 ? p * 5 : 1;
      },
    ],
    [
      Speck.STEAM,
      (s, p, half) => {
        s.am = half;
        s.scale.set(1 + p * 2);
      },
    ],
    [
      Speck.TOXIC,
      (s, p, half) => {
        s.am = half;
        s.scale.set(1 + p * 2);
      },
    ],
    [
      Speck.PARALYSIS,
      (s, p, half) => {
        s.am = half;
        s.scale.set(1 + p * 2);
      },
    ],
    [
      Speck.CONFUSION,
      (s, p, half) => {
        s.am = half;
        s.scale.set(1 + p * 2);
      },
    ],
    [
      Speck.DUST,
      (s, p, half) => {
        s.am = half;
        s.scale.set(1 + p * 2);
      },
    ],
    [
      Speck.JET,
      (s, p, half) => {
        s.am = half * 2;
        s.scale.set(p * 1.5);
      },
    ],
    [
      Speck.COIN,
      (s, p) => {
        s.scale.x = Math.cos(s.left * 5);
        s.rm = s.gm = s.bm = (Math.abs(s.scale.x) + 1) * 0.5;
        s.am = p < 0.9 ? 1 : (1 - p) * 10;
      },
    ],
  ]);

  constructor() {
    super();

    this.setTexture(Assets.SPECKS);
    Speck.film ??= new TextureFilm(this.texture, Speck.SIZE, Speck.SIZE);

    this.origin.set(Speck.SIZE / 2);
  }

  reset(index: number, x: number, y: number, type: number): void {
    this.revive();

    this.type = type;
    this.frame(present(present(Speck.film, 'Speck 的切图表').get(frameOf(type)), 'Speck 的帧'));

    this.x = x - this.origin.x;
    this.y = y - this.origin.y;

    this.resetColor();
    this.scale.set(1);
    this.speed.set(0);
    this.acc.set(0);
    this.angle = 0;
    this.angularSpeed = 0;

    Speck.INITS.get(type)?.(this, index);

    this.left = this.lifespan;
  }

  override update(): void {
    super.update();

    this.left -= Game.elapsed;
    if (this.left <= 0) {
      this.kill();
      return;
    }

    const p = 1 - this.left / this.lifespan;
    const half = p < 0.5 ? p : 1 - p;

    Speck.FADES.get(this.type)?.(this, p, half);
  }

  /** 同一种类型只建一个工厂，混合方式以第一次给的为准，和原版一样。 */
  static factory(type: number, lightMode = false): EmitterFactory {
    let factory = Speck.factories.get(type);
    if (factory === undefined) {
      factory = particleFactory(
        Speck,
        (p, x, y, index) => {
          p.reset(index, x, y, type);
        },
        lightMode,
      );
      Speck.factories.set(type, factory);
    }
    return factory;
  }
}

// 几种类型共用另一种类型的图。
function frameOf(type: number): number {
  switch (type) {
    case Speck.DISCOVER:
      return Speck.LIGHT;
    case Speck.EVOKE:
    case Speck.MASTERY:
    case Speck.KIT:
    case Speck.FORGE:
      return Speck.STAR;
    case Speck.RATTLE:
      return Speck.BONE;
    case Speck.JET:
    case Speck.TOXIC:
    case Speck.PARALYSIS:
    case Speck.CONFUSION:
    case Speck.DUST:
      return Speck.STEAM;
    default:
      return type;
  }
}
