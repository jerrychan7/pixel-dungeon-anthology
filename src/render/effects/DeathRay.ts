// 对应 [DeathRay.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/DeathRay.java)。

import { Assets } from '@content/Assets';
import { Game } from '@platform/Game';
import { Image } from '@render/noosa/Image';
import type { Renderer } from '@render/Renderer';
import { playSound } from '@render/sound';
import type { PointF } from '@shared/PointF';
import { Effects } from './Effects';

export class DeathRay extends Image {
  private static readonly A = 180 / Math.PI;

  private static readonly DURATION = 0.5;

  private timeLeft = DeathRay.DURATION;

  constructor(s: PointF, e: PointF) {
    super(Effects.get('ray'));

    this.origin.set(0, this.height / 2);

    this.x = s.x - this.origin.x;
    this.y = s.y - this.origin.y;

    const dx = e.x - s.x;
    const dy = e.y - s.y;
    this.angle = Math.atan2(dy, dx) * DeathRay.A;
    this.scale.x = Math.sqrt(dx * dx + dy * dy) / this.width;

    playSound(Assets.SND_RAY);
  }

  override update(): void {
    super.update();

    const p = this.timeLeft / DeathRay.DURATION;
    this.alpha(p);
    this.scale.set(this.scale.x, p);

    this.timeLeft -= Game.elapsed;
    if (this.timeLeft <= 0) {
      this.killAndErase();
    }
  }

  override draw(renderer: Renderer): void {
    renderer.setBlend('add');
    super.draw(renderer);
    renderer.setBlend('normal');
  }
}
