// 结局页小窗里的画：天空、星星、云、草、英雄、宠物和外框。画布是 88×125 个原版像素。
// 对应 [SurfaceScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/SurfaceScene.java#FRAME_WIDTH,FRAME_HEIGHT,FRAME_MARGIN_TOP,FRAME_MARGIN_X,SKY_WIDTH,SKY_HEIGHT,NSTARS,NCLOUDS,viewport,create,destroy,Sky,Cloud,Avatar,Pet,GrassPatch)。
// 页面上的按钮和点天空在 [SurfaceScene.tsx](/src/ui/pages/SurfaceScene.tsx)。
// 对应 [Gradient.java](/pd.ignore/original/PD-classes/com/watabou/gltextures/Gradient.java#Gradient)、[Matrix.java](/pd.ignore/original/PD-classes/com/watabou/glwrap/Matrix.java#skewX)。
// 对应 [SurfaceScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/SurfaceScene.java#day,night,texture,lastIndex,update,WIDTH,HEIGHT,idle,jump,onComplete,tx,ty,a,angle,forward,updateMatrix)。

import { Assets } from '@content/Assets';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Game } from '@platform/Game';
import { RectF } from '@shared/RectF';
import { Camera } from '../noosa/Camera';
import { ColorBlock } from '../noosa/ColorBlock';
import { Group } from '../noosa/Group';
import { Image } from '../noosa/Image';
import { Animation, MovieClip } from '../noosa/MovieClip';
import { Scene } from '../noosa/Scene';
import { TextureFilm } from '../noosa/TextureFilm';
import { renderRandom } from '../render-random';
import { SmartTexture } from '../textures/SmartTexture';

const FRAME_WIDTH = 88;
const FRAME_HEIGHT = 125;
const FRAME_MARGIN_TOP = 9;
const FRAME_MARGIN_X = 4;
const SKY_WIDTH = 80;
const SKY_HEIGHT = 112;
const NSTARS = 100;
const NCLOUDS = 5;

// 每个颜色依次是红、绿、蓝：上边的和下边的。
const SKY_COLORS = {
  day: [0x4488ff, 0xcceeff],
  night: [0x001155, 0x335980],
} as const;

function skyTexture(night: boolean): SmartTexture {
  const colors = night ? SKY_COLORS.night : SKY_COLORS.day;
  const data = new Uint8ClampedArray(
    colors.flatMap((c) => [(c >> 16) & 0xff, (c >> 8) & 0xff, c & 0xff, 0xff]),
  );
  return new SmartTexture(1, 2, { kind: 'pixels', data, version: 0 }, 'linear');
}

// 原版把横向两个像素的渐变转过来贴；这里直接做竖着的两个像素，取两个像素中心之间的部分。
class Sky extends Image {
  constructor(night: boolean) {
    super(skyTexture(night));
    this.frame(new RectF(0, 0.25, 1, 0.75));
    this.scale.set(SKY_WIDTH, SKY_HEIGHT);
  }
}

const CLOUDS = [
  [88, 0, 49, 20],
  [88, 20, 49, 22],
  [88, 42, 50, 18],
] as const;

let lastCloud = -1;

class Cloud extends Image {
  constructor(y: number, day: boolean) {
    super(Assets.SURFACE);
    let index: number;
    do {
      index = renderRandom.Int(3);
    } while (index === lastCloud);
    const [left, top, width, height] = CLOUDS[index] ?? CLOUDS[0];
    this.framePixels(left, top, width, height);
    lastCloud = index;

    this.y = y;
    this.scale.set(1 - y / SKY_HEIGHT);
    this.x = renderRandom.Float(SKY_WIDTH + this.scaledWidth()) - this.scaledWidth();
    this.speed.x = this.scale.x * (day ? 8 : -8);

    if (day) {
      this.tint(0xcceeff, 1 - this.scale.y);
    } else {
      this.rm = this.gm = this.bm = 3;
      this.ra = this.ga = this.ba = -2.1;
    }
  }

  override update(): void {
    super.update();
    if (this.speed.x > 0 && this.x > SKY_WIDTH) {
      this.x = -this.scaledWidth();
    } else if (this.speed.x < 0 && this.x < -this.scaledWidth()) {
      this.x = SKY_WIDTH;
    }
  }
}

const AVATAR_WIDTH = 24;
const AVATAR_HEIGHT = 28;

class Avatar extends Image {
  constructor(heroClass: HeroClass) {
    super(Assets.AVATARS);
    const index = HeroClass.values.indexOf(heroClass);
    const rect = new TextureFilm(this.texture, AVATAR_WIDTH, AVATAR_HEIGHT).get(index);
    if (rect === null) {
      throw new Error(`SurfacePicture：没有 ${heroClass} 的头像。`);
    }
    this.frame(rect);
  }
}

class Pet extends MovieClip {
  private readonly idle: Animation;
  private readonly leap: Animation;

  constructor() {
    super(Assets.PET);
    const frames = new TextureFilm(this.texture, 16, 16);
    this.idle = new Animation(2, true).setFrames(frames, 0, 0, 0, 0, 0, 0, 1);
    this.leap = new Animation(10, false).setFrames(frames, 2, 3, 4, 5, 6);
    this.listener = {
      onAnimComplete: (anim) => {
        if (anim === this.leap) {
          this.play(this.idle);
        }
      },
    };
    this.play(this.idle);
  }

  jump(): void {
    this.play(this.leap);
  }
}

const PATCH_WIDTH = 16;
const PATCH_HEIGHT = 14;

class GrassPatch extends Image {
  private a = renderRandom.Float(5);
  // 原版叫 angle，盖住了父类的 angle；父类的不变，所以这里另起名字。单位是弧度。
  private lean = 0;

  constructor(
    private readonly tx: number,
    private readonly ty: number,
    private readonly forward: boolean,
  ) {
    super(Assets.SURFACE);
    this.framePixels(88 + renderRandom.Int(4) * PATCH_WIDTH, 60, PATCH_WIDTH, PATCH_HEIGHT);
  }

  override update(): void {
    super.update();
    this.a += renderRandom.Float(Game.elapsed * 5);
    this.lean = (2 + Math.cos(this.a)) * (this.forward ? 0.2 : -0.2);

    this.scale.y = Math.cos(this.lean);
    this.x = this.tx + Math.tan(this.lean) * this.width;
    this.y = this.ty - this.scale.y * this.height;
  }

  protected override updateMatrix(): void {
    super.updateMatrix();
    // 原版的 skewX 收度数，传进去的是弧度除以 G2RAD，算出来就是 tan(lean)。
    const t = Math.tan(this.lean);
    this.matrix[2] += -this.matrix[0] * t;
    this.matrix[3] += -this.matrix[1] * t;
  }
}

export class SurfacePicture extends Scene {
  private readonly viewport = new Camera(0, 0, SKY_WIDTH, SKY_HEIGHT, 1);
  private pet: Pet | null = null;

  constructor(
    private readonly heroClass: HeroClass,
    private readonly night: boolean,
  ) {
    super();
  }

  override create(): void {
    Camera.reset(new Camera(0, 0, FRAME_WIDTH, FRAME_HEIGHT, 1));
    Camera.add(this.viewport);
    this.fitCanvas();

    const day = !this.night;
    const window = this.add(new Group());
    window.camera = this.viewport;
    window.add(new Sky(this.night));

    if (!day) {
      for (let i = 0; i < NSTARS; i += 1) {
        const size = renderRandom.Float();
        const star = new ColorBlock(size, size, 0xffffffff);
        star.x = renderRandom.Float(SKY_WIDTH) - size / 2;
        star.y = renderRandom.Float(SKY_HEIGHT) - size / 2;
        star.am = size * (1 - star.y / SKY_HEIGHT);
        window.add(star);
      }
    }

    // 原版是整数除法。
    const range = Math.trunc((SKY_HEIGHT * 2) / 3);
    for (let i = 0; i < NCLOUDS; i += 1) {
      const y = (NCLOUDS - 1 - i) * (range / NCLOUDS) + renderRandom.Float(range / NCLOUDS);
      window.add(new Cloud(y, day));
    }

    const patches = Math.trunc(SKY_WIDTH / PATCH_WIDTH + 1);
    for (let i = 0; i < patches * 4; i += 1) {
      const patch = new GrassPatch(((i - 0.75) * PATCH_WIDTH) / 4, SKY_HEIGHT + 1, day);
      patch.brightness(day ? 0.7 : 0.4);
      window.add(patch);
    }

    const avatar = new Avatar(this.heroClass);
    // 原版按默认倍数取整，这里的数本来就是整数。
    avatar.x = Math.trunc((SKY_WIDTH - avatar.width) / 2);
    avatar.y = SKY_HEIGHT - avatar.height;
    window.add(avatar);

    const pet = new Pet();
    pet.rm = pet.gm = pet.bm = 1.2;
    pet.x = SKY_WIDTH / 2 + 2;
    pet.y = SKY_HEIGHT - pet.height;
    window.add(pet);
    this.pet = pet;

    for (let i = 0; i < patches; i += 1) {
      const patch = new GrassPatch((i - 0.5) * PATCH_WIDTH, SKY_HEIGHT, day);
      patch.brightness(day ? 1 : 0.8);
      window.add(patch);
    }

    const frame = new Image(Assets.SURFACE);
    frame.framePixels(0, 0, FRAME_WIDTH, FRAME_HEIGHT);
    this.add(frame);

    if (day) {
      avatar.brightness(1.2);
      pet.brightness(1.2);
    } else {
      frame.hardlight(0xddeeff);
    }
  }

  // 画布的宽是 88 个原版像素，两个镜头的倍数跟着画布走。
  override fitCanvas(): void {
    const zoom = Game.width / FRAME_WIDTH;
    const main = Camera.orMain(null);
    main.zoom = zoom;
    main.resize(FRAME_WIDTH, FRAME_HEIGHT);
    this.viewport.zoom = zoom;
    this.viewport.x = Math.round(FRAME_MARGIN_X * zoom);
    this.viewport.y = Math.round(FRAME_MARGIN_TOP * zoom);
    this.viewport.resize(SKY_WIDTH, SKY_HEIGHT);
  }

  jump(): void {
    this.pet?.jump();
  }

  override destroy(): void {
    Camera.remove(this.viewport);
    super.destroy();
  }
}

/** SceneLoop 要一个不带参数的类。 */
export function surfacePicture(heroClass: HeroClass, night: boolean): new () => SurfacePicture {
  return class extends SurfacePicture {
    constructor() {
      super(heroClass, night);
    }
  };
}
