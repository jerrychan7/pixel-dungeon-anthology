// 覆盖：[PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#PixelCamera,updateMatrix,align:236-238)。

import { Game } from '@platform/Game';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { Camera } from '../noosa/Camera';
import { alignToCamera, fitCamera, PixelCamera } from './PixelCamera';

beforeEach(() => {
  [Game.width, Game.height, Game.elapsed] = [1081, 1927, 0];
});

afterEach(() => {
  vi.restoreAllMocks();
  [Game.width, Game.height, Game.elapsed] = [0, 0, 0];
});

function shape(c: Camera): number[] {
  return [c.x, c.y, c.width, c.height, c.screenWidth, c.screenHeight, c.zoom];
}

test('盖满画布：宽高向上取整，多出来的左右、上下各分一半，向零截断', () => {
  // 217 × 5 = 1085，多 4；386 × 5 = 1930，多 3。
  expect(shape(new PixelCamera(5))).toEqual([-2, -1, 217, 386, 1085, 1930, 5]);
});

test('alignToCamera 向零截断到画布像素，负数也是', () => {
  const camera = new PixelCamera(4);
  expect(alignToCamera(camera, 1.7)).toBe(1.5);
  expect(alignToCamera(camera, 1.5)).toBe(1.5);
  expect(alignToCamera(camera, -1.7)).toBe(-1.5);
  expect(alignToCamera(camera, -0.1)).toBe(0);
});

test('矩阵里的滚动对齐到画布像素，scroll 本身不变', () => {
  const camera = new PixelCamera(5);
  camera.scroll.set(10.3, -0.3);
  camera.update();
  // 10.3 × 5 = 51.5，截成 51；−0.3 × 5 = −1.5，截成 −1。
  expect(camera.matrix.slice(0, 4)).toEqual([5, 0, 0, 5]);
  expect(camera.matrix[4]).toBeCloseTo(-2 - 51, 10);
  expect(camera.matrix[5]).toBeCloseTo(-1 + 1, 10);
  expect([camera.scroll.x, camera.scroll.y]).toEqual([10.3, -0.3]);
});

test('滚动和震动先加起来再对齐', () => {
  vi.spyOn(Math, 'random').mockReturnValue(0);
  const camera = new PixelCamera(5);
  camera.scroll.set(1.125, -0.125);
  camera.shake(0.75, 1);
  camera.update();
  // 随机数是 0 时偏移是 −0.75，这几个数在浮点数里都没有误差。
  // 横向：(1.125 − 0.75) × 5 = 1.875，截成 1；两项分开截断再相加是 5 − 3 = 2。
  // 纵向：(−0.125 − 0.75) × 5 = −4.375，截成 −4；分开截断是 0 − 3 = −3。
  expect(camera.matrix[4]).toBeCloseTo(-2 - 1, 10);
  expect(camera.matrix[5]).toBeCloseTo(-1 + 4, 10);
});

test('fitCamera 原地改成和新建的一样，不动 scroll', () => {
  const camera = new PixelCamera(5);
  camera.scroll.set(7, 8);
  [Game.width, Game.height] = [500, 702];
  fitCamera(camera, 3);
  expect(shape(camera)).toEqual(shape(new PixelCamera(3)));
  expect(shape(camera)).toEqual([0, 0, 167, 234, 501, 702, 3]);
  expect([camera.scroll.x, camera.scroll.y]).toEqual([7, 8]);
});
