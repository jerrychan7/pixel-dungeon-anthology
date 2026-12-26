// 对应 [CellSelector.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/CellSelector.java#CellSelector,dragThreshold,onClick,pinching,another,startZoom,startSpan,onTouchDown,onTouchUp,dragging,lastPos,onDrag)。
// 原版的 listener、enabled、select、cancel 和 Listener 接口是规则，在逻辑那边。这里只算出点了哪一格。
// 原版把倍数差直接写进设置；这里交给传进来的回调。
// 浏览器取消触摸时多清一次 dragging，原版没有，见 [触摸和按键调研](/docs/research/original/input.md#浏览器取消触摸)。

import type { Touch } from '@platform/Touchscreen';
import { present } from '@shared/at';
import { GameMath } from '@shared/GameMath';
import { PointF } from '@shared/PointF';
import { DungeonTilemap } from '../DungeonTilemap';
import type { Camera } from '../noosa/Camera';
import { TouchArea } from '../noosa/TouchArea';
import { PixelScene } from './PixelScene';
import type { DungeonViewOptions } from './DungeonView';

/** 盖住整个画布的点击区域：点格子、拖动、双指缩放。 */
export class CellSelector extends TouchArea {
  private readonly map: DungeonTilemap;
  private readonly callbacks: Pick<DungeonViewOptions, 'onCell' | 'onZoomChanged'>;
  private readonly mapCamera: Camera;

  private pinching = false;
  private another: Touch | null = null;
  private startZoom = 0;
  private startSpan = 0;

  private dragging = false;
  private readonly lastPos = new PointF();

  /** map 这时要已经能找到镜头，记下的是这一个镜头对象。 */
  constructor(
    map: DungeonTilemap,
    callbacks: Pick<DungeonViewOptions, 'onCell' | 'onZoomChanged'>,
  ) {
    super(map);
    this.map = map;
    this.callbacks = callbacks;
    this.mapCamera = present(map.getCamera(), 'CellSelector：地图的镜头');
    this.camera = this.mapCamera;
  }

  protected override onClick(touch: Touch): void {
    if (this.dragging) {
      this.dragging = false;
    } else {
      this.callbacks.onCell(
        this.map.screenToTile(Math.trunc(touch.current.x), Math.trunc(touch.current.y)),
      );
    }
  }

  protected override onTouchDown(t: Touch): void {
    if (t !== this.touch && this.another === null) {
      const first = present(this.touch, 'CellSelector：第一根手指');
      if (!first.down) {
        this.touch = t;
        this.onTouchDown(t);
        return;
      }

      this.pinching = true;

      this.another = t;
      this.startSpan = PointF.distance(first.current, t.current);
      this.startZoom = this.mapCamera.zoom;

      this.dragging = false;
    }
  }

  protected override onTouchUp(t: Touch): void {
    if (this.pinching && (t === this.touch || t === this.another)) {
      this.pinching = false;

      const zoom = Math.round(this.mapCamera.zoom);
      this.mapCamera.setZoom(zoom);
      this.callbacks.onZoomChanged(Math.trunc(zoom - PixelScene.defaultZoom));

      this.dragging = true;
      if (t === this.touch) {
        this.touch = this.another;
      }
      this.another = null;
      this.lastPos.set(present(this.touch, 'CellSelector：剩下的手指').current);
    } else if (!this.pinching && t === this.touch && t.canceled) {
      // 取消的触摸不会调用 onClick，在这里清掉。
      this.dragging = false;
    }
  }

  protected override onDrag(t: Touch): void {
    // 手指只要动一下就不再跟随，不用超过拖动的门槛。
    this.mapCamera.target = null;

    if (this.pinching) {
      const first = present(this.touch, 'CellSelector：第一根手指');
      const second = present(this.another, 'CellSelector：第二根手指');
      const curSpan = PointF.distance(first.current, second.current);
      this.mapCamera.setZoom(
        GameMath.gate(
          PixelScene.minZoom,
          (this.startZoom * curSpan) / this.startSpan,
          PixelScene.maxZoom,
        ),
      );
    } else {
      // 默认倍数会跟着画布大小变，所以门槛用的时候现算。
      const dragThreshold = (PixelScene.defaultZoom * DungeonTilemap.SIZE) / 2;
      if (!this.dragging && PointF.distance(t.current, t.start) > dragThreshold) {
        this.dragging = true;
        this.lastPos.set(t.current);
      } else if (this.dragging) {
        this.mapCamera.scroll.offset(
          PointF.diff(this.lastPos, t.current).invScale(this.mapCamera.zoom),
        );
        this.lastPos.set(t.current);
      }
    }
  }
}
