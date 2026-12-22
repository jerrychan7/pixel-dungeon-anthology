// 对应 [TorchHalo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/TorchHalo.java)。

import { Game } from '@platform/Game';
import type { Renderer } from '@render/Renderer';
import { Halo } from './Halo';

export interface HaloTarget {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

export class TorchHalo extends Halo {
  private readonly target: HaloTarget;

  private phase = 0;

  constructor(sprite: HaloTarget) {
    super(24, 0xffddcc, 0.15);
    this.target = sprite;
    this.am = 0;
  }

  override update(): void {
    super.update();

    if (this.phase < 0) {
      this.phase += Game.elapsed;
      if (this.phase >= 0) {
        this.killAndErase();
      } else {
        this.scale.set(((2 + this.phase) * this.haloRadius) / Halo.RADIUS);
        this.am = -this.phase * this.strength;
      }
    } else if (this.phase < 1) {
      this.phase += Game.elapsed;
      if (this.phase >= 1) {
        this.phase = 1;
      }
      this.scale.set((this.phase * this.haloRadius) / Halo.RADIUS);
      this.am = this.phase * this.strength;
    }

    this.pointAt(this.target.x + this.target.width / 2, this.target.y + this.target.height / 2);
  }

  override draw(renderer: Renderer): void {
    renderer.setBlend('add');
    super.draw(renderer);
    renderer.setBlend('normal');
  }

  putOut(): void {
    this.phase = -1;
  }
}
