// 标题页的火把：两层反向旋转的光晕、不断往上冒的火焰、偶尔蹦出的火星，全部用加法混合画。
// 对应 [Fireball.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Fireball.java#Fireball,BLIGHT,FLIGHT,FLAME1,FLAME2,COLOR,bLight,fLight,emitter,sparks,createChildren,layout,update,draw,Flame,LIFESPAN,SPEED,ACC,timeLeft,reset)。
// 原版是界面部件，位置用 setPos 给；这里位置在构造时给，之后不变。原版的内部类 Flame 在这里是并列的类。

import { Assets } from '@content/Assets';
import { Game } from '@platform/Game';
import { ColorMath } from '@shared/ColorMath';
import { RectF } from '@shared/RectF';
import { Group } from '../noosa/Group';
import { Image } from '../noosa/Image';
import { Emitter, EmitterFactory } from '../noosa/particles/Emitter';
import { ShrinkingParticle } from '../noosa/particles/PixelParticle';
import type { Renderer } from '../Renderer';
import { renderRandom } from '../render-random';

const BLIGHT = new RectF(0, 0, 0.25, 1);
const FLIGHT = new RectF(0.25, 0, 0.5, 1);
const FLAME1 = new RectF(0.5, 0, 0.75, 1);
const FLAME2 = new RectF(0.75, 0, 1, 1);

const COLOR = 0xff66ff;

const LIFESPAN = 1;
const SPEED = -40;
const ACC = -20;

export class Flame extends Image {
  private timeLeft = 0;

  constructor() {
    super(Assets.FIREBALL);
    this.frame(renderRandom.Int(2) === 0 ? FLAME1 : FLAME2);
    this.origin.set(this.width / 2, this.height / 2);
    this.acc.set(0, ACC);
  }

  reset(): void {
    this.revive();
    this.timeLeft = LIFESPAN;
    this.speed.set(0, SPEED);
  }

  override update(): void {
    super.update();

    this.timeLeft -= Game.elapsed;
    if (this.timeLeft <= 0) {
      this.kill();
    } else {
      const p = this.timeLeft / LIFESPAN;
      this.scale.set(p);
      this.alpha(p > 0.8 ? (1 - p) * 5 : p * 1.25);
    }
  }
}

class FlameFactory extends EmitterFactory {
  override emit(emitter: Emitter, _index: number, x: number, y: number): void {
    const p = emitter.recycle(Flame);
    p.reset();
    p.x = x - p.width / 2;
    p.y = y - p.height / 2;
  }
}

export class Fireball extends Group {
  private readonly sparks = new Group();
  private readonly bLight = new Image(Assets.FIREBALL);
  private readonly emitter = new Emitter();
  private readonly fLight = new Image(Assets.FIREBALL);

  /** (x, y) 是火把的中心。 */
  constructor(
    private readonly x: number,
    private readonly y: number,
  ) {
    super();
    this.createChildren();
    this.layout();
  }

  private createChildren(): void {
    this.add(this.sparks);

    this.bLight.frame(BLIGHT);
    this.bLight.origin.set(this.bLight.width / 2);
    this.bLight.angularSpeed = -90;
    this.add(this.bLight);

    this.emitter.pour(new FlameFactory(), 0.1);
    this.add(this.emitter);

    this.fLight.frame(FLIGHT);
    this.fLight.origin.set(this.fLight.width / 2);
    this.fLight.angularSpeed = 360;
    this.add(this.fLight);

    // 这张贴图是按文件名共用的，改了以后四块图都按线性插值放大，和原版一样。
    this.bLight.texture.filter = 'linear';
  }

  private layout(): void {
    const { x, y, bLight, fLight } = this;
    bLight.x = x - bLight.width / 2;
    bLight.y = y - bLight.height / 2;

    this.emitter.pos(
      x - bLight.width / 4,
      y - bLight.height / 4,
      bLight.width / 2,
      bLight.height / 2,
    );

    fLight.x = x - fLight.width / 2;
    fLight.y = y - fLight.height / 2;
  }

  override update(): void {
    super.update();

    if (renderRandom.Float() < Game.elapsed) {
      const spark = this.sparks.recycle(ShrinkingParticle);
      spark.resetPixel(
        this.x,
        this.y,
        ColorMath.random(COLOR, 0x66ff66, () => renderRandom.Float()),
        2,
        renderRandom.Float(0.5, 1),
      );
      spark.speed.set(renderRandom.Float(-40, 40), renderRandom.Float(-60, 20));
      spark.acc.set(0, 80);
      this.sparks.add(spark);
    }
  }

  // 画完改回普通混合。
  override draw(renderer: Renderer): void {
    renderer.setBlend('add');
    super.draw(renderer);
    renderer.setBlend('normal');
  }
}
