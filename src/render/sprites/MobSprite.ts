// 对应 [MobSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/MobSprite.java)。

import { DungeonTilemap } from '@render/DungeonTilemap';
import type { Animation } from '@render/noosa/MovieClip';
import { AlphaTweener } from '@render/noosa/tweeners/AlphaTweener';
import { ScaleTweener } from '@render/noosa/tweeners/ScaleTweener';
import { renderRandom } from '@render/render-random';
import { present } from '@shared/at';
import { PointF } from '@shared/PointF';
import { CharSprite } from './CharSprite';

const FADE_TIME = 3;
const FALL_TIME = 1;

export class MobSprite extends CharSprite {
  override update(): void {
    const ch = this.ch;
    this.sleeping = ch?.SLEEPEING !== undefined && ch.state === ch.SLEEPEING;
    super.update();
  }

  override onAnimComplete(anim: Animation): void {
    super.onAnimComplete(anim);

    if (anim === this.dieAnim) {
      present(this.parent, '精灵所在的层').add(new FadeAway(this));
    }
  }

  fall(): void {
    this.origin.set(this.width / 2, this.height - DungeonTilemap.SIZE / 2);
    this.angularSpeed = renderRandom.Int(2) === 0 ? -720 : 720;

    present(this.parent, '精灵所在的层').add(new FallAway(this));
  }
}

class FadeAway extends AlphaTweener {
  constructor(private readonly sprite: MobSprite) {
    super(sprite, 0, FADE_TIME);
  }

  protected override onComplete(): void {
    this.sprite.killAndErase();
    this.parent?.erase(this);
  }
}

class FallAway extends ScaleTweener {
  constructor(private readonly sprite: MobSprite) {
    super(sprite, new PointF(0, 0), FALL_TIME);
  }

  protected override onComplete(): void {
    this.sprite.killAndErase();
    this.parent?.erase(this);
  }

  protected override updateValues(progress: number): void {
    super.updateValues(progress);
    this.sprite.am = 1 - progress;
  }
}
