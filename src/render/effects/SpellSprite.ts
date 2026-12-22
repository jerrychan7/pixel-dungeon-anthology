// 对应 [SpellSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/SpellSprite.java)。
// 原版按角色记下正在显示的图标，这里按角色的精灵记，一个角色只有一个精灵。

import { Assets } from '@content/Assets';
import { Game } from '@platform/Game';
import { Image } from '@render/noosa/Image';
import { TextureFilm } from '@render/noosa/TextureFilm';
import { GameScene } from '@render/scenes/GameScene';
import { present } from '@shared/at';
import type { PointF } from '@shared/PointF';

export interface SpellTarget {
  readonly visible: boolean;
  readonly y: number;
  center(): PointF;
}

type Phase = 'fadeIn' | 'static' | 'fadeOut';

export class SpellSprite extends Image {
  static readonly FOOD = 0;
  static readonly MAP = 1;
  static readonly CHARGE = 2;
  static readonly MASTERY = 3;

  private static readonly SIZE = 16;

  private static readonly FADE_IN_TIME = 0.2;
  private static readonly STATIC_TIME = 0.8;
  private static readonly FADE_OUT_TIME = 0.4;

  private static film: TextureFilm | null = null;

  private target: SpellTarget | null = null;

  private phase: Phase = 'fadeIn';
  private duration = 0;
  private passed = 0;

  private static readonly all = new Map<SpellTarget, SpellSprite>();

  constructor() {
    super(Assets.SPELL_ICONS);
  }

  reset(index: number): void {
    SpellSprite.film ??= new TextureFilm(this.texture, SpellSprite.SIZE);
    this.frame(present(SpellSprite.film.get(index), '法术图标'));

    this.origin.set(this.width / 2, this.height / 2);

    this.phase = 'fadeIn';

    this.duration = SpellSprite.FADE_IN_TIME;
    this.passed = 0;
  }

  override update(): void {
    super.update();

    const target = present(this.target, 'SpellSprite 的目标');
    this.x = target.center().x - SpellSprite.SIZE / 2;
    this.y = target.y - SpellSprite.SIZE;

    switch (this.phase) {
      case 'fadeIn':
        this.alpha(this.passed / this.duration);
        this.scale.set(this.passed / this.duration);
        break;
      case 'static':
        break;
      case 'fadeOut':
        this.alpha(1 - this.passed / this.duration);
        break;
    }

    this.passed += Game.elapsed;
    if (this.passed > this.duration) {
      switch (this.phase) {
        case 'fadeIn':
          this.phase = 'static';
          this.duration = SpellSprite.STATIC_TIME;
          break;
        case 'static':
          this.phase = 'fadeOut';
          this.duration = SpellSprite.FADE_OUT_TIME;
          break;
        case 'fadeOut':
          this.kill();
          break;
      }

      this.passed = 0;
    }
  }

  override kill(): void {
    super.kill();
    if (this.target !== null) {
      SpellSprite.all.delete(this.target);
    }
  }

  // 静态表比场景活得久，销毁时要把自己从表里去掉。
  override destroy(): void {
    this.kill();
    super.destroy();
  }

  static show(ch: SpellTarget, index: number): void {
    if (!ch.visible) {
      return;
    }

    SpellSprite.all.get(ch)?.kill();

    const sprite = GameScene.spellSprite();
    sprite.revive();
    sprite.reset(index);
    sprite.target = ch;
    SpellSprite.all.set(ch, sprite);
  }
}
