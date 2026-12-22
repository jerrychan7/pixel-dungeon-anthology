// 对应 [Lightning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Lightning.java)。回调是函数。

import { Assets } from '@content/Assets';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Game } from '@platform/Game';
import { DungeonTilemap } from '@render/DungeonTilemap';
import { Group } from '@render/noosa/Group';
import { Image } from '@render/noosa/Image';
import type { Renderer } from '@render/Renderer';
import { renderRandom } from '@render/render-random';
import { playSound } from '@render/sound';
import { at } from '@shared/at';
import { PointF } from '@shared/PointF';
import { Effects } from './Effects';

const A = 180 / Math.PI;

export class Lightning extends Group {
  private static readonly DURATION = 0.3;

  private life = Lightning.DURATION;

  private readonly points: readonly PointF[];
  private readonly arcs: readonly (readonly [Image, Image])[];

  private readonly callback: (() => void) | null;

  constructor(cells: readonly number[], length: number, callback: (() => void) | null) {
    super();

    this.callback = callback;

    const proto = Effects.get('lightning');
    const ox = 0;
    const oy = proto.height / 2;

    this.points = cells
      .slice(0, length)
      .map(
        (c) =>
          new PointF(
            ((c % LevelGrid.WIDTH) + 0.5) * DungeonTilemap.SIZE,
            (Math.trunc(c / LevelGrid.WIDTH) + 0.5) * DungeonTilemap.SIZE,
          ),
      );

    this.arcs = this.points.slice(0, -1).map((start) => {
      const first = new Image(proto);
      first.x = start.x - first.origin.x;
      first.y = start.y - first.origin.y;
      first.origin.set(ox, oy);
      this.add(first);

      const second = new Image(proto);
      second.origin.set(ox, oy);
      this.add(second);

      return [first, second] as const;
    });

    playSound(Assets.SND_LIGHTNING);
  }

  override update(): void {
    super.update();

    this.life -= Game.elapsed;
    if (this.life < 0) {
      this.killAndErase();
      this.callback?.();
      return;
    }

    const alpha = this.life / Lightning.DURATION;

    for (let i = 0; i < this.arcs.length; i += 1) {
      const [first, second] = at(this.arcs, i);
      const s = at(this.points, i);
      const e = at(this.points, i + 1);

      const x2 = (s.x + e.x) / 2 + renderRandom.Float(-4, 4);
      const y2 = (s.y + e.y) / 2 + renderRandom.Float(-4, 4);

      let dx = x2 - s.x;
      let dy = y2 - s.y;
      first.am = alpha;
      first.angle = Math.atan2(dy, dx) * A;
      first.scale.x = Math.sqrt(dx * dx + dy * dy) / first.width;

      dx = e.x - x2;
      dy = e.y - y2;
      second.am = alpha;
      second.angle = Math.atan2(dy, dx) * A;
      second.scale.x = Math.sqrt(dx * dx + dy * dy) / second.width;
      second.x = x2 - second.origin.x;
      // 原版这里减的是 origin.x（是 0），两段弧因此都低 4 像素，照抄。
      second.y = y2 - second.origin.x;
    }
  }

  override draw(renderer: Renderer): void {
    renderer.setBlend('add');
    super.draw(renderer);
    renderer.setBlend('normal');
  }
}
