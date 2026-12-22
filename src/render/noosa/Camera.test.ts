// 覆盖：[Camera.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Camera.java#Camera,all,main,zoom,x,y,width,height,screenWidth,screenHeight,matrix,scroll,target,shakeMagX,shakeMagY,shakeTime,shakeDuration,shakeX,shakeY,reset,add,remove,updateAll,createFullscreen,destroy,resize,update,center,hitTest,focusOn,screenToCamera,cameraToScreen,updateMatrix,shake)。

import { Game } from '@platform/Game';
import { Point } from '@shared/Point';
import { PointF } from '@shared/PointF';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { Camera } from './Camera';
import { Visual } from './Visual';

beforeEach(() => {
  Game.width = 100;
  Game.height = 60;
  Game.elapsed = 0;
  Camera.reset();
});

afterEach(() => {
  vi.restoreAllMocks();
});

class Counter extends Camera {
  public updates = 0;
  public onUpdate = (): void => {};

  constructor() {
    super(0, 0, 10, 10, 1);
  }

  override update(): void {
    this.updates += 1;
    this.onUpdate();
  }
}

test('构造时在画布上占的大小按倍数算并截断，矩阵是单位矩阵', () => {
  const c = new Camera(1, 2, 5, 7, 1.5);
  expect([c.x, c.y, c.width, c.height, c.zoom]).toEqual([1, 2, 5, 7, 1.5]);
  expect([c.screenWidth, c.screenHeight]).toEqual([7, 10]);
  expect([c.scaledWidth(), c.scaledHeight()]).toEqual([7.5, 10.5]);
  expect(c.matrix).toEqual([1, 0, 0, 1, 0, 0]);
  expect(c.scroll).toEqual(new PointF(0, 0));
  expect(c.target).toBeNull();
});

test('原版是 int 的参数收到小数时抛错', () => {
  expect(() => new Camera(0.5, 0, 1, 1, 1)).toThrow(TypeError);
  expect(() => new Camera(0, 0, 1, 1.5, 1)).toThrow(TypeError);
  expect(() => {
    new Camera(0, 0, 1, 1, 1).resize(1, 2.5);
  }).toThrow(TypeError);
  expect(() => new Camera(0, 0, 1, 1, 1).screenToCamera(0.5, 0)).toThrow(TypeError);
  expect(() => new Camera(0, 0, 1, 1, 1).screenToCamera(0, 0.5)).toThrow(TypeError);
});

test('createFullscreen 宽高向上取整，左上角两次向零截断', () => {
  const c = Camera.createFullscreen(3);
  // 100 / 3 向上取整是 34，34 × 3 比 100 多 2；60 正好除尽。
  expect([c.width, c.height, c.x, c.y, c.zoom]).toEqual([34, 20, -1, 0, 3]);
  // 100 - 15 × 7 = -5，一半向零截断是 -2；60 - 9 × 7 = -3，一半是 -1。
  const d = Camera.createFullscreen(7);
  expect([d.width, d.height, d.x, d.y]).toEqual([15, 9, -2, -1]);
});

test('createFullscreen 的左上角差不到一个像素时是 0，不是负 0', () => {
  Game.width = 10;
  Game.height = 11;
  // 10 - 3 × 3.75 = -1.25，11 - 3 × 3.75 = -0.25，一半都截断成 0。
  const c = Camera.createFullscreen(3.75);
  expect(c.x).toBe(0);
  expect(c.y).toBe(0);
});

test('reset 不带参数时用倍数 1 的全屏镜头，设成主镜头', () => {
  const c = Camera.reset();
  expect(Camera.main).toBe(c);
  expect([c.width, c.height, c.zoom, c.x, c.y]).toEqual([100, 60, 1, 0, 0]);
});

test('reset 销毁并清空原来的全部镜头，新的要更新', () => {
  const [a, b, next] = [Camera.add(new Counter()), Camera.add(new Counter()), new Counter()];
  a.target = new Visual(0, 0, 1, 1);
  b.target = new Visual(0, 0, 1, 1);
  expect(Camera.reset(next)).toBe(next);
  expect(Camera.main).toBe(next);
  expect([a.target, b.target]).toEqual([null, null]);
  Camera.updateAll();
  expect([a.updates, b.updates, next.updates]).toEqual([0, 0, 1]);
});

test('add 和 remove 只动列表，不动主镜头', () => {
  const main = Camera.main;
  const [a, b] = [new Counter(), new Counter()];
  expect(Camera.add(a)).toBe(a);
  Camera.add(b);
  Camera.updateAll();
  expect([a.updates, b.updates]).toEqual([1, 1]);
  expect(Camera.remove(a)).toBe(a);
  Camera.updateAll();
  expect([a.updates, b.updates]).toEqual([1, 2]);
  // 不在列表里的再移一次，别的镜头不受影响。
  Camera.remove(a);
  Camera.updateAll();
  expect(b.updates).toBe(3);
  expect(Camera.main).toBe(main);
});

test('updateAll 跳过不存在或者停用的镜头', () => {
  const [a, b, c] = [new Counter(), new Counter(), new Counter()].map((x) => Camera.add(x));
  if (a === undefined || b === undefined || c === undefined) {
    throw new Error('缺少镜头');
  }
  a.exists = false;
  b.active = false;
  c.visible = false;
  Camera.updateAll();
  expect([a.updates, b.updates, c.updates]).toEqual([0, 0, 1]);
});

test('updateAll 途中加的镜头下一帧才更新，途中移走就抛错', () => {
  const [a, late] = [Camera.add(new Counter()), new Counter()];
  a.onUpdate = () => {
    Camera.add(late);
  };
  Camera.updateAll();
  expect(late.updates).toBe(0);
  a.onUpdate = () => {
    Camera.remove(a);
  };
  expect(() => {
    Camera.updateAll();
  }).toThrow(RangeError);
});

test('orMain 优先用给的镜头，没有就用主镜头，都没有时抛错', () => {
  const c = new Camera(0, 0, 1, 1, 1);
  expect(Camera.orMain(c)).toBe(c);
  expect(Camera.orMain(null)).toBe(Camera.main);
  Camera.main = null;
  expect(() => Camera.orMain(null)).toThrow('没有主镜头');
});

test('destroy 清空 target，矩阵保留原来的值', () => {
  const c = new Camera(5, 6, 20, 10, 2);
  c.target = new Visual(100, 200, 4, 6);
  c.update();
  c.destroy();
  expect(c.target).toBeNull();
  expect(c.matrix).toEqual([2, 0, 0, 2, 5 - 184, 6 - 396]);
});

test('setZoom 保持画面中心，重算宽高并截断，在画布上占的大小不变', () => {
  const c = new Camera(0, 0, 101, 61, 2);
  c.scroll.set(10, 20);
  c.setZoom(3);
  expect(c.zoom).toBe(3);
  // 202 / 3 = 67.3，122 / 3 = 40.7。
  expect([c.width, c.height]).toEqual([67, 40]);
  expect([c.screenWidth, c.screenHeight]).toEqual([202, 122]);
  // 中心是 10 + 50 和 20 + 30，新的一半是 33 和 20。
  expect(c.scroll).toEqual(new PointF(27, 30));
});

test('setZoom 给了中心就对准它', () => {
  const c = new Camera(0, 0, 100, 60, 1);
  c.setZoom(2, 7, 8);
  expect([c.width, c.height]).toEqual([50, 30]);
  expect(c.scroll).toEqual(new PointF(-18, -7));
});

test('resize 改宽高，并按倍数重算在画布上占的大小', () => {
  const c = new Camera(0, 0, 1, 1, 1.5);
  c.resize(5, 7);
  expect([c.width, c.height, c.screenWidth, c.screenHeight]).toEqual([5, 7, 7, 10]);
});

test('focusOn 和 center 里宽高的一半是整数', () => {
  const c = new Camera(0, 0, 11, 7, 1);
  expect(c.center()).toEqual(new PointF(5, 3));
  c.focusOn(20.5, 30.5);
  expect(c.scroll).toEqual(new PointF(15.5, 27.5));
  c.focusOn(new PointF(5, 3));
  expect(c.scroll).toEqual(new PointF(0, 0));
  const v = new Visual(100, 200, 4, 6);
  v.scale.set(3, 3);
  c.focusOn(v);
  expect(c.scroll).toEqual(new PointF(97, 200));
});

test('更新时对准 target，再按滚动和倍数算矩阵', () => {
  const c = new Camera(5, 6, 20, 10, 2);
  c.update();
  expect(c.matrix).toEqual([2, 0, 0, 2, 5, 6]);
  c.target = new Visual(100, 200, 4, 6);
  c.update();
  expect(c.scroll).toEqual(new PointF(92, 198));
  expect(c.matrix).toEqual([2, 0, 0, 2, 5 - 184, 6 - 396]);
  c.target = null;
  c.scroll.set(0, 0);
  expect(c.matrix[4]).toBe(5 - 184);
  c.update();
  expect(c.matrix[4]).toBe(5);
});

test('震动按剩余时间的比例减弱，先取横向再取纵向，时间到了归零', () => {
  const random = vi.spyOn(Math, 'random');
  const c = new Camera(0, 0, 20, 10, 2);
  c.shake(8, 1);
  Game.elapsed = 0.25;
  random.mockReturnValueOnce(1).mockReturnValueOnce(0.25);
  c.update();
  // 幅度 8 和 -4，剩余 0.75，乘倍数 2。
  expect(c.matrix).toEqual([2, 0, 0, 2, -12, 6]);
  expect(c.scroll).toEqual(new PointF(0, 0));
  random.mockReturnValueOnce(0).mockReturnValueOnce(1);
  c.update();
  expect(c.matrix).toEqual([2, 0, 0, 2, 8, -8]);
  random.mockClear();
  Game.elapsed = 0.5;
  c.update();
  expect(c.matrix.map(Math.abs)).toEqual([2, 0, 0, 2, 0, 0]);
  expect(random).not.toHaveBeenCalled();
});

test('比例用的是总时长', () => {
  vi.spyOn(Math, 'random').mockReturnValue(1);
  const c = new Camera(0, 0, 20, 10, 1);
  c.shake(8, 2);
  Game.elapsed = 1;
  c.update();
  expect(c.matrix[4]).toBe(-4);
});

test('没有调用过 shake 时不震动，也不取随机数', () => {
  const random = vi.spyOn(Math, 'random');
  const c = new Camera(0, 0, 20, 10, 1);
  c.update();
  expect(random).not.toHaveBeenCalled();
});

test('画布坐标和地牢坐标互相换算；换到画布时向零截断', () => {
  const c = new Camera(5, 6, 20, 10, 2);
  c.scroll.set(100, 200);
  expect(c.screenToCamera(8, 10)).toEqual(new PointF(101.5, 202));
  expect(c.cameraToScreen(101.7, 203.3)).toEqual(new Point(8, 12));
  expect(c.cameraToScreen(97.2, 196.8)).toEqual(new Point(0, 0));
  expect(c.cameraToScreen(96, 195)).toEqual(new Point(-3, -4));
  expect(c.cameraToScreen(96.2, 195.2)).toEqual(new Point(-2, -3));
});

test('hitTest 左闭右开，用在画布上占的大小', () => {
  const c = new Camera(5, 6, 20, 10, 2);
  expect(c.hitTest(5, 6)).toBe(true);
  expect(c.hitTest(44.9, 25.9)).toBe(true);
  expect(c.hitTest(4.9, 6)).toBe(false);
  expect(c.hitTest(5, 5.9)).toBe(false);
  expect(c.hitTest(45, 6)).toBe(false);
  expect(c.hitTest(5, 26)).toBe(false);
});
