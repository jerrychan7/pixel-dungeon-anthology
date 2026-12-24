// 对应 [HeroSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/HeroSprite.java)。
// 1.9.2a 的改动见 [HeroSprite.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/sprites/HeroSprite.java#updateTexture,HeroSprite)。
// avatar 只给界面用，没有移植。原版构造里自己连到 Dungeon.hero，这里由建它的地方调用 link。

import { Assets } from '@content/Assets';
import type { WaitId } from '@logic/GameEvent';
import { Camera } from '@render/noosa/Camera';
import { Animation } from '@render/noosa/MovieClip';
import { TextureFilm } from '@render/noosa/TextureFilm';
import { TextureCache } from '@render/textures/TextureCache';
import { present } from '@shared/at';
import { CharSprite, type ViewChar } from './CharSprite';

const FRAME_WIDTH = 12;
const FRAME_HEIGHT = 15;
const RUN_FRAMERATE = 20;

/** 精灵要从英雄读的东西，逻辑里的 Hero 满足它。 */
export interface ViewHero extends ViewChar {
  readonly restoreHealth: boolean;
  tier(): number;
}

/** 按护甲等级取职业图里的一行，再切成帧。四个职业的图排法相同，原版用盗贼的图按整行切。 */
export function heroFilm(tier: number): TextureFilm {
  const rows = new TextureFilm(Assets.ROGUE, TextureCache.get(Assets.ROGUE).width, FRAME_HEIGHT);
  return new TextureFilm(rows, tier, FRAME_WIDTH, FRAME_HEIGHT);
}

export class HeroSprite extends CharSprite {
  private flyAnim: Animation | null = null;
  private readAnim: Animation | null = null;
  private viewHero: ViewHero | null = null;

  constructor(spritesheet: string) {
    super();
    this.setTexture(spritesheet);
  }

  private get hero(): ViewHero {
    return present(this.viewHero, '英雄精灵还没有连到英雄');
  }

  override link(ch: ViewHero): void {
    this.viewHero = ch;
    this.ch = ch;
    this.updateArmor(ch.tier());
    // 父类按当前帧的宽高算坐标，要先换上帧，否则用的是整张图的尺寸。
    this.idle();
    super.link(ch);
  }

  updateArmor(tier: number): void {
    const film = heroFilm(tier);

    this.idleAnim = new Animation(1, true).setFrames(film, 0, 0, 0, 1, 0, 0, 1, 1);
    this.runAnim = new Animation(RUN_FRAMERATE, true).setFrames(film, 2, 3, 4, 5, 6, 7);
    this.dieAnim = new Animation(20, false).setFrames(film, 8, 9, 10, 11, 12, 11);
    this.attackAnim = new Animation(15, false).setFrames(film, 13, 14, 15, 0);
    this.zapAnim = this.attackAnim.clone();
    this.operateAnim = new Animation(8, false).setFrames(film, 16, 17, 16, 17);
    this.flyAnim = new Animation(1, true).setFrames(film, 18);
    this.readAnim = new Animation(20, false).setFrames(
      film,
      19,
      20,
      20,
      20,
      20,
      20,
      20,
      20,
      20,
      19,
    );
  }

  // 和原版一样换完图就按现在的护甲重新切帧，不重新播放动画：下一次换动画或者换帧时才看到帧。
  updateTexture(spritesheet: string): void {
    this.setTexture(spritesheet);
    this.updateArmor(this.hero.tier());
  }

  override place(cell: number): void {
    super.place(cell);
    this.follow();
  }

  override move(from: number, to: number, wait: WaitId): void {
    super.move(from, to, wait);
    if (this.hero.flying) {
      this.play(this.flyAnim);
    }
    this.follow();
  }

  override jump(from: number, to: number, wait: WaitId): void {
    super.jump(from, to, wait);
    this.play(this.flyAnim);
  }

  read(cell: number, wait?: WaitId): void {
    this.act(this.readAnim, cell, wait);
  }

  override onAnimComplete(anim: Animation): void {
    if (anim === this.readAnim) {
      this.idle();
    }
    super.onAnimComplete(anim);
  }

  override update(): void {
    this.sleeping = this.hero.restoreHealth;
    super.update();
  }

  sprint(on: boolean): boolean {
    present(this.runAnim, '英雄的跑动动画').delay = (on ? 0.625 : 1) / RUN_FRAMERATE;
    return on;
  }

  private follow(): void {
    present(Camera.main, '主镜头').target = this;
  }
}
