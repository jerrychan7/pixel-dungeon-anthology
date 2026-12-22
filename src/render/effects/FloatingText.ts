// 对应 [FloatingText.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/FloatingText.java)。
// 两个静态的 show 重载合成一个，最后一个参数 key 不写时不参加同格堆叠。

import { Game } from '@platform/Game';
import { DungeonTilemap } from '@render/DungeonTilemap';
import { BitmapText } from '@render/noosa/BitmapText';
import { Camera } from '@render/noosa/Camera';
import { chooseFont } from '@render/scenes/fonts';
import { GameScene } from '@render/scenes/GameScene';
import { PixelScene } from '@render/scenes/PixelScene';

export class FloatingText extends BitmapText {
  private static readonly LIFESPAN = 1;
  private static readonly DISTANCE = DungeonTilemap.SIZE;

  private timeLeft = 0;

  private key = -1;

  private cameraZoom = -1;

  private static readonly stacks = new Map<number, FloatingText[]>();

  constructor() {
    super();
    this.speed.y = -FloatingText.DISTANCE / FloatingText.LIFESPAN;
  }

  override update(): void {
    super.update();

    if (this.timeLeft > 0) {
      this.timeLeft -= Game.elapsed;
      if (this.timeLeft <= 0) {
        this.kill();
      } else {
        const p = this.timeLeft / FloatingText.LIFESPAN;
        this.alpha(p > 0.5 ? 1 : p * 2);
      }
    }
  }

  override kill(): void {
    if (this.key !== -1) {
      const stack = FloatingText.stacks.get(this.key);
      const index = stack?.indexOf(this) ?? -1;
      if (index !== -1) {
        stack?.splice(index, 1);
      }
      this.key = -1;
    }
    super.kill();
  }

  override destroy(): void {
    this.kill();
    super.destroy();
  }

  reset(x: number, y: number, text: string, color: number): void {
    this.revive();

    const zoom = Camera.orMain(null).zoom;
    if (this.cameraZoom !== zoom) {
      this.cameraZoom = zoom;

      const chosen = chooseFont(9, zoom);
      this.font(chosen.font);
      this.scale.set(chosen.scale);
    }

    this.text(text);
    this.hardlight(color);

    this.measure();
    this.x = PixelScene.align(x - this.scaledWidth() / 2);
    this.y = y - this.scaledHeight();

    this.timeLeft = FloatingText.LIFESPAN;
  }

  static show(x: number, y: number, text: string, color: number, key?: number): void {
    const txt = GameScene.status();
    txt.reset(x, y, text, color);
    if (key !== undefined) {
      FloatingText.push(txt, key);
    }
  }

  private static push(txt: FloatingText, key: number): void {
    txt.key = key;

    let stack = FloatingText.stacks.get(key);
    if (stack === undefined) {
      stack = [];
      FloatingText.stacks.set(key, stack);
    }

    let below = txt;
    for (let i = stack.length - 1; i >= 0; i -= 1) {
      const above = stack[i];
      if (above === undefined || above.y + above.scaledHeight() <= below.y) {
        break;
      }
      above.y = below.y - above.scaledHeight();
      below = above;
    }

    stack.push(txt);
  }
}
