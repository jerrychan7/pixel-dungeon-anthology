// 对应 [ItemSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ItemSprite.java#ItemSprite,SIZE,DROP_INTERVAL,film,originToCenter,link,revive,worldToCamera,place,drop,view,update,pick,heap,phase,glowUp,dropInterval,red,green,blue)。
// 原版的 drop( int from ) 重载在这里叫 dropFrom。内部类 Glowing 是逻辑里的接口，红绿蓝在这里拆。
// 原版的 pick 自己从贴图缓存取像素，这里由调用方传物品图的 Bitmap（ImageStore.bitmap）。

import { Assets } from '@content/Assets';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Dungeon } from '@logic/Dungeon';
import type { ItemLook } from '@logic/GameEvent';
import { Gold } from '@logic/items/Gold';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { Game } from '@platform/Game';
import { DungeonTilemap } from '@render/DungeonTilemap';
import { CellEmitter } from '@render/effects/CellEmitter';
import { Speck } from '@render/effects/Speck';
import { MovieClip } from '@render/noosa/MovieClip';
import { TextureFilm } from '@render/noosa/TextureFilm';
import { renderRandom } from '@render/render-random';
import { GameScene } from '@render/scenes/GameScene';
import { playSound } from '@render/sound';
import { at, present } from '@shared/at';
import { PointF } from '@shared/PointF';
import type { Bitmap } from '@render/textures/Bitmap';

/** 精灵要从物品堆读的东西，逻辑里的 Heap 满足它。 */
export interface ViewHeap {
  readonly pos: number;
  image(): number;
  glowing(): ItemLook['glowing'];
  isEmpty(): boolean;
  peek(): object | null;
}

export class ItemSprite extends MovieClip {
  static readonly SIZE = 16;

  private static readonly DROP_INTERVAL = 0.4;

  protected static film: TextureFilm | null = null;

  heap: ViewHeap | null = null;

  private glow: ItemLook['glowing'] = null;
  private phase = 0;
  private glowUp = false;

  private dropInterval = 0;

  // 原版的三个构造：不带参数、给物品、给图和光。给物品时传 item.image()、item.glowing()。
  constructor(image: number = ItemSpriteSheet.SMTH, glowing: ItemLook['glowing'] = null) {
    super(Assets.ITEMS);

    ItemSprite.film ??= new TextureFilm(this.texture, ItemSprite.SIZE, ItemSprite.SIZE);

    this.view(image, glowing);
  }

  originToCenter(): void {
    this.origin.set(ItemSprite.SIZE / 2);
  }

  link(heap: ViewHeap | null = this.heap): void {
    const linked = present(heap, 'ItemSprite 的物品堆');
    this.heap = linked;
    this.view(linked.image(), linked.glowing());
    this.place(linked.pos);
  }

  override revive(): void {
    super.revive();

    this.speed.set(0);
    this.acc.set(0);
    this.dropInterval = 0;

    this.heap = null;
  }

  worldToCamera(cell: number): PointF {
    const csize = DungeonTilemap.SIZE;

    return new PointF(
      (cell % LevelGrid.WIDTH) * csize + (csize - ItemSprite.SIZE) * 0.5,
      Math.trunc(cell / LevelGrid.WIDTH) * csize + (csize - ItemSprite.SIZE) * 0.5,
    );
  }

  place(p: number): void {
    this.point(this.worldToCamera(p));
  }

  drop(): void {
    const heap = present(this.heap, 'ItemSprite 的物品堆');
    if (heap.isEmpty()) {
      return;
    }

    this.dropInterval = ItemSprite.DROP_INTERVAL;

    this.speed.set(0, -100);
    this.acc.set(0, (-this.speed.y / ItemSprite.DROP_INTERVAL) * 2);

    if (this.visible && heap.peek() instanceof Gold) {
      CellEmitter.center(heap.pos).burst(Speck.factory(Speck.COIN), 5);
      playSound(Assets.SND_GOLD, 1, 1, renderRandom.Float(0.9, 1.1));
    }
  }

  dropFrom(from: number): void {
    if (present(this.heap, 'ItemSprite 的物品堆').pos === from) {
      this.drop();
    } else {
      const px = this.x;
      const py = this.y;
      this.drop();

      this.place(from);

      this.speed.offset(
        (px - this.x) / ItemSprite.DROP_INTERVAL,
        (py - this.y) / ItemSprite.DROP_INTERVAL,
      );
    }
  }

  view(image: number, glowing: ItemLook['glowing']): this {
    this.frame(present(present(ItemSprite.film, '物品切图表').get(image), `物品图 ${image}`));
    this.glow = glowing;
    if (glowing === null) {
      this.resetColor();
    }
    return this;
  }

  override update(): void {
    super.update();
    this.visible = this.heap === null || at(Dungeon.visible, this.heap.pos);

    if (this.dropInterval > 0) {
      this.dropInterval -= Game.elapsed;
      if (this.dropInterval <= 0) {
        this.land();
      }
    }

    const glow = this.glow;
    if (this.visible && glow !== null) {
      if (this.glowUp && (this.phase += Game.elapsed) > glow.period) {
        this.glowUp = false;
        this.phase = glow.period;
      } else if (!this.glowUp && (this.phase -= Game.elapsed) < 0) {
        this.glowUp = true;
        this.phase = 0;
      }

      const value = (this.phase / glow.period) * 0.6;

      this.rm = this.gm = this.bm = 1 - value;
      this.ra = ((glow.color >> 16) / 255) * value;
      this.ga = (((glow.color >> 8) & 0xff) / 255) * value;
      this.ba = ((glow.color & 0xff) / 255) * value;
    }
  }

  private land(): void {
    const heap = present(this.heap, 'ItemSprite 的物品堆');

    this.speed.set(0);
    this.acc.set(0);
    this.place(heap.pos);

    if (this.visible) {
      let water = LevelGrid.water[heap.pos] === true;

      if (water) {
        GameScene.ripple(heap.pos);
      } else {
        const cell = at(present(Dungeon.level, 'Dungeon.level').map, heap.pos);
        water = cell === Terrain.WELL || cell === Terrain.ALCHEMY;
      }

      if (!(heap.peek() instanceof Gold)) {
        playSound(water ? Assets.SND_WATER : Assets.SND_STEP, 0.8, 0.8, 1.2);
      }
    }
  }

  /** 第 index 个物品图里 (x, y) 处的颜色，0xAARRGGBB。 */
  static pick(items: Bitmap, index: number, x: number, y: number): number {
    // 原版用图宽的格数当除数，名字叫 rows。
    const rows = Math.trunc(items.width / ItemSprite.SIZE);
    const row = Math.trunc(index / rows);
    const col = index % rows;
    return items.getPixel(col * ItemSprite.SIZE + x, row * ItemSprite.SIZE + y);
  }
}
