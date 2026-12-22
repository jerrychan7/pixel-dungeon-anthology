// 覆盖：[CellSelector.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/CellSelector.java#CellSelector,dragThreshold,onClick,pinching,another,startZoom,startSpan,onTouchDown,onTouchUp,dragging,lastPos,onDrag)。

import { LevelGrid } from '@logic/levels/LevelGrid';
import { type PointerInput, Touchscreen } from '@platform/Touchscreen';
import { afterEach, beforeEach, expect, test } from 'vitest';
import { DungeonTilemap } from '../DungeonTilemap';
import { Camera } from '../noosa/Camera';
import { Group } from '../noosa/Group';
import { Visual } from '../noosa/Visual';
import { SmartTexture } from '../textures/SmartTexture';
import { TextureCache } from '../textures/TextureCache';
import { CellSelector } from './CellSelector';
import { PixelScene } from './PixelScene';

TextureCache.add('cells.png', new SmartTexture(64, 32, { kind: 'image', name: 'cells.png' }));

let camera: Camera;
let selector: CellSelector;
let cells: number[];
let zooms: number[];

beforeEach(() => {
  [PixelScene.defaultZoom, PixelScene.minZoom, PixelScene.maxZoom] = [2, 1, 4];
  camera = new Camera(0, 0, 320, 240, 2);
  const tiles = new DungeonTilemap({
    map: Array.from({ length: LevelGrid.LENGTH }, () => 0),
    tilesTex: () => 'cells.png',
  });
  const group = new Group();
  group.camera = camera;
  group.add(tiles);
  cells = [];
  zooms = [];
  selector = new CellSelector(tiles, {
    onCell: (cell) => cells.push(cell),
    onZoomChanged: (offset) => zooms.push(offset),
  });
});

afterEach(() => {
  selector.destroy();
  Touchscreen.pointers.clear();
  [PixelScene.defaultZoom, PixelScene.minZoom, PixelScene.maxZoom] = [0, 0, 0];
});

const down = (id: number, x: number, y = 0): PointerInput => ({ kind: 'down', id, x, y });
const move = (id: number, x: number, y = 0): PointerInput => ({ kind: 'move', id, x, y });
const up = (id: number): PointerInput => ({ kind: 'up', id });
const cancel = (id: number): PointerInput => ({ kind: 'cancel', id });

function send(...events: PointerInput[]): void {
  Touchscreen.processTouchEvents(events);
}

function scroll(): number[] {
  return [camera.scroll.x, camera.scroll.y];
}

// 一格在画布上是 32 像素，拖动的门槛是 16 像素。

test('用地图的镜头', () => {
  expect(selector.camera).toBe(camera);
});

test('点一下，报告手指最后位置的格子，不是按下的格子', () => {
  send(down(1, 31), move(1, 33.9), up(1));
  expect(cells).toEqual([1]);
});

test('点在地图外报告 -1', () => {
  camera.scroll.set(-100, 0);
  send(down(1, 0), up(1));
  expect(cells).toEqual([-1]);
});

test('手指一动就不再跟随目标，没超过门槛也一样', () => {
  camera.target = new Visual(0, 0, 0, 0);
  send(down(1, 10));
  expect(camera.target).not.toBeNull();
  send(move(1, 11));
  expect(camera.target).toBeNull();
});

test('超过门槛才拖动：超过的那一次只记位置，下一次起滚动，抬起不算点击', () => {
  send(down(1, 100, 100), move(1, 116, 100));
  send(move(1, 110, 100));
  expect(scroll()).toEqual([0, 0]);
  send(move(1, 120, 100));
  expect(scroll()).toEqual([0, 0]);
  send(move(1, 130, 106));
  expect(scroll()).toEqual([-5, -3]);
  send(up(1));
  expect(cells).toEqual([]);
  // 标记清掉了，下一次能点。
  send(down(2, 0), up(2));
  expect(cells).toHaveLength(1);
});

test('正好到门槛不算拖动，抬起算点击', () => {
  send(down(1, 100), move(1, 116), up(1));
  expect(cells).toHaveLength(1);
});

test('门槛按现在的默认倍数算', () => {
  PixelScene.defaultZoom = 4;
  send(down(1, 100), move(1, 130), up(1));
  expect(cells).toHaveLength(1);
});

test('拖动途中被浏览器取消，下一次点击照常有效', () => {
  send(down(1, 100), move(1, 150), cancel(1));
  expect(cells).toEqual([]);
  send(down(2, 0), up(2));
  expect(cells).toEqual([0]);
});

test('双指缩放：按距离之比，限制在上下限之间；抬起一根时取整并存倍数差', () => {
  send(down(1, 100), down(2, 200));
  send(move(2, 260));
  expect(camera.zoom).toBeCloseTo(3.2, 10);
  send(move(2, 900));
  expect(camera.zoom).toBe(4);
  send(move(2, 110));
  expect(camera.zoom).toBe(1);
  send(move(2, 230));
  expect(camera.zoom).toBeCloseTo(2.6, 10);
  expect(zooms).toEqual([]);
  send(up(2));
  expect(camera.zoom).toBe(3);
  expect(zooms).toEqual([1]);
});

test('第三根手指忽略', () => {
  send(down(1, 100), down(2, 200), down(3, 900), move(2, 250));
  expect(camera.zoom).toBe(3);
  send(up(3));
  expect(zooms).toEqual([]);
  send(up(2));
  expect(zooms).toEqual([1]);
});

test('抬起第一根以后，第二根接着拖动，最后抬起不算点击', () => {
  send(down(1, 100), down(2, 200));
  send(up(1));
  const [x = 0, y = 0] = scroll();
  send(move(2, 220, 10));
  expect(scroll()).toEqual([x - 10, y - 5]);
  send(up(2));
  expect(cells).toEqual([]);
  send(down(3, 0), up(3));
  expect(cells).toHaveLength(1);
});

test('抬起第二根以后，第一根接着拖动', () => {
  send(down(1, 100), down(2, 200));
  send(up(2));
  const [x = 0] = scroll();
  send(move(1, 120));
  expect(scroll()[0]).toBe(x - 10);
  send(up(1));
  expect(cells).toEqual([]);
  // 缩放结束后再来两指，重新开始缩放。
  send(down(3, 100), down(4, 200), move(4, 150));
  expect(camera.zoom).toBe(1);
});

test('双指途中两根先后被取消，下一次点击照常有效', () => {
  send(down(1, 100), down(2, 200), cancel(2), cancel(1));
  send(down(3, 0), up(3));
  expect(cells).toHaveLength(1);
});

test('第一根手指抬起时没有收到通知，下一根手指接替它，不算双指', () => {
  send(down(1, 100));
  selector.active = false;
  send(up(1));
  selector.active = true;

  send(down(2, 0), up(2));
  expect(cells).toEqual([0]);
  expect(zooms).toEqual([]);
});
