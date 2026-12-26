// 界面和地牢画面之间的约定，只有类型，见 [给 HTML 界面用的入口](/docs/research/original/game-scene.md#给-html-界面用的入口)。
// 由同目录的 GameScene 实现。

import type { CharRef, GameEvent } from '@logic/GameEvent';
import type { PointF } from '@shared/PointF';
import type { Bitmap } from '../textures/Bitmap';

/** 建地牢画面时由界面传进来。 */
export interface DungeonViewOptions {
  /** 点了一格；-1 表示点在地图外。用来查看、回答问题还是平时的点击，由界面决定。 */
  readonly onCell: (cell: number) => void;
  /** 双指缩放停下以后调用，offset 是和默认倍数的差，用来存设置。 */
  readonly onZoomChanged: (offset: number) => void;
  /** 设置里存着的倍数差。 */
  readonly zoomOffset: number;
  /** 设置里的「放大」。 */
  readonly scaleUp: boolean;
  /** 设置里的高亮模式。 */
  readonly brightness: boolean;
  /** 按名字取已经载入的图的像素，打碎药水时从物品图里取颜色。 */
  readonly bitmap: (name: string) => Bitmap;
}

export interface DungeonView {
  /** 逻辑的 notify 收到的每条事件先交给这里，再交给界面。 */
  handleEvent(event: GameEvent): void;

  /** 主镜头现在的倍数。双指缩放途中可能是小数。 */
  readonly zoom: number;
  readonly minZoom: number;
  readonly maxZoom: number;
  readonly defaultZoom: number;
  /** 改倍数，不调用 onZoomChanged，设置由界面自己存。 */
  setZoom(value: number): void;
  setBrightness(on: boolean): void;

  /** 镜头中心对着的地牢坐标，不算震动。 */
  cameraCenter(): PointF;
  /** 一格中心的位置，和 cameraCenter 用同一套坐标。 */
  cellCenter(cell: number): PointF;
  /** 英雄不在画面里时对准他一次，不改变是不是在跟随。 */
  focusHeroIfHidden(): void;
  /** 对准一个角色一次，并且不再跟随英雄。 */
  focusOnChar(char: CharRef): void;

  /** 血条的目标，null 表示没有。 */
  readonly targetChar: CharRef | null;
  /** 已经死了的角色当作没有目标。 */
  setTargetChar(char: CharRef | null): void;
}
