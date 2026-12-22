// 对应 [EmoIcon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/EmoIcon.java) 和 [Icons.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Icons.java#get) 里的 SLEEP、ALERT 两张图。
// 内部类 EmoIcon.Sleep、EmoIcon.Alert 在这里叫 SleepIcon、AlertIcon。

import { Assets } from '@content/Assets';
import { Game } from '@platform/Game';
import { Image } from '@render/noosa/Image';
import { renderRandom } from '@render/render-random';
import { GameScene } from '@render/scenes/GameScene';

/** 标记跟着的物体，角色精灵满足它。 */
export interface EmoOwner {
  readonly x: number;
  readonly y: number;
  readonly width: number;
}

export class EmoIcon extends Image {
  protected maxSize = 2;
  protected timeScale = 1;
  protected growing = true;

  protected owner: EmoOwner;

  constructor(owner: EmoOwner) {
    super();

    this.owner = owner;
    GameScene.addEmoIcon(this);
  }

  override update(): void {
    super.update();

    if (this.visible) {
      if (this.growing) {
        this.scale.set(this.scale.x + Game.elapsed * this.timeScale);
        if (this.scale.x > this.maxSize) {
          this.growing = false;
        }
      } else {
        this.scale.set(this.scale.x - Game.elapsed * this.timeScale);
        if (this.scale.x < 1) {
          this.growing = true;
        }
      }

      this.x = this.owner.x + this.owner.width - this.width / 2;
      this.y = this.owner.y - this.height;
    }
  }
}

export class SleepIcon extends EmoIcon {
  constructor(owner: EmoOwner) {
    super(owner);

    this.setTexture(Assets.ICONS);
    this.framePixels(13, 45, 9, 8);

    this.maxSize = 1.2;
    this.timeScale = 0.5;

    this.origin.set(this.width / 2, this.height / 2);
    this.scale.set(renderRandom.Float(1, this.maxSize));
  }
}

export class AlertIcon extends EmoIcon {
  constructor(owner: EmoOwner) {
    super(owner);

    this.setTexture(Assets.ICONS);
    this.framePixels(22, 45, 8, 8);

    this.maxSize = 1.3;
    this.timeScale = 2;

    this.origin.set(2.5, this.height - 2.5);
    this.scale.set(renderRandom.Float(1, this.maxSize));
  }
}
