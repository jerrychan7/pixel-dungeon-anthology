// 对应 [Flare.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Flare.java)。
// 原版自己拼三角形顶点和渐变贴图，这里交给画图接口的 drawRays。原版的两个 show 重载分别叫 show 和 showAt。

import { Game } from '@platform/Game';
import type { Renderer } from '@render/Renderer';
import { Camera } from '@render/noosa/Camera';
import type { Group } from '@render/noosa/Group';
import { Visual } from '@render/noosa/Visual';
import { present } from '@shared/at';
import type { PointF } from '@shared/PointF';

export class Flare extends Visual {
  private duration = 0;
  private lifespan = 0;

  private lightMode = true;

  private readonly nRays: number;
  private readonly rayRadius: number;

  constructor(nRays: number, radius: number) {
    super(0, 0, 0, 0);

    this.nRays = nRays;
    this.rayRadius = radius;

    this.angle = 45;
    this.angularSpeed = 180;
  }

  tinted(color: number, lightMode: boolean): this {
    this.lightMode = lightMode;
    this.hardlight(color);
    return this;
  }

  /** 放在 visual 所在层的最底。 */
  show(visual: Visual, duration: number): this {
    this.point(visual.center());
    present(visual.parent, 'Flare 目标所在的层').addToBack(this);
    this.lifespan = this.duration = duration;
    return this;
  }

  showAt(parent: Group, pos: PointF, duration: number): this {
    this.point(pos);
    parent.add(this);
    this.lifespan = this.duration = duration;
    return this;
  }

  override update(): void {
    super.update();

    if (this.duration > 0) {
      this.lifespan -= Game.elapsed;
      if (this.lifespan > 0) {
        let p = 1 - this.lifespan / this.duration;
        p = p < 0.25 ? p * 4 : (1 - p) * 1.333;
        this.scale.set(p);
        this.alpha(p);
      } else {
        this.killAndErase();
      }
    }
  }

  override draw(renderer: Renderer): void {
    super.draw(renderer);

    if (this.lightMode) {
      renderer.setBlend('add');
    }
    renderer.setCamera(Camera.orMain(this.getCamera()));
    renderer.drawRays({
      count: this.nRays,
      radius: this.rayRadius,
      matrix: this.matrix,
      color: this,
    });
    if (this.lightMode) {
      renderer.setBlend('normal');
    }
  }
}
