// 对应 [Degradation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Degradation.java#Speck,COLOR,SIZE,update,draw) 和 [Identification.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Identification.java#Speck,COLOR,SIZE,update,draw) 。
// 两个原版文件里，两个内部类 Speck 和外层类的 update、draw 只有颜色不同，这里合成一份。

import type { Renderer } from '@render/Renderer';
import { Group } from '@render/noosa/Group';
import { PixelParticle } from '@render/noosa/particles/PixelParticle';
import { renderRandom } from '@render/render-random';
import { PointF } from '@shared/PointF';
import { at } from '@shared/at';

const SIZE = 3;

export class DotSpeck extends PixelParticle {
  constructor(color: number, x0: number, y0: number, mx: number, my: number) {
    super();
    this.color(color);

    const x1 = x0 + mx * SIZE;
    const y1 = y0 + my * SIZE;

    const p = new PointF().polar(renderRandom.Float(2 * PointF.PI), 8);
    this.x = x0 + p.x;
    this.y = y0 + p.y;

    const dx = x1 - this.x;
    const dy = y1 - this.y;

    this.speed.set(dx, dy);
    this.acc.set(-dx / 4, -dy / 4);

    this.left = this.lifespan = 2;
  }

  override update(): void {
    super.update();

    const wave = 1 - Math.abs(this.left / this.lifespan - 0.5) * 2;
    this.am = wave * wave;
    this.size(this.am * SIZE);
  }
}

export class DotCloud extends Group {
  /** matrix 里每两个数是一个点的横、纵偏移。 */
  constructor(color: number, p: PointF, matrix: readonly number[]) {
    super();
    for (let i = 0; i < matrix.length; i += 2) {
      const mx = at(matrix, i);
      const my = at(matrix, i + 1);
      this.add(new DotSpeck(color, p.x, p.y, mx, my));
      this.add(new DotSpeck(color, p.x, p.y, mx, my));
    }
  }

  override update(): void {
    super.update();
    if (this.countLiving() === 0) {
      this.killAndErase();
    }
  }

  override draw(renderer: Renderer): void {
    renderer.setBlend('add');
    super.draw(renderer);
    renderer.setBlend('normal');
  }
}
