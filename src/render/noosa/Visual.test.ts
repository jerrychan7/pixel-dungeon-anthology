// 覆盖：[Visual.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Visual.java#Visual,x,y,width,height,scale,origin,matrix,rm,gm,bm,am,ra,ga,ba,aa,speed,acc,angle,angularSpeed,update,draw,updateMatrix,point,center,updateMotion,alpha,invert,lightness,brightness,tint,color,hardlight,resetColor,overlapsPoint,overlapsScreenPoint,isVisible)。

import { Game } from '@platform/Game';
import { Point } from '@shared/Point';
import { PointF } from '@shared/PointF';
import { afterEach, expect, test } from 'vitest';
import { RecordingRenderer } from '../recording-renderer';
import { Camera } from './Camera';
import { Group } from './Group';
import { Visual } from './Visual';

afterEach(() => {
  Game.elapsed = 0;
});

class OpenVisual extends Visual {
  get m(): readonly number[] {
    return this.matrix;
  }

  /** 物体自己的坐标换算以后在哪里。 */
  map(x: number, y: number): [number, number] {
    const [a, b, c, d, e, f] = this.matrix;
    return [a * x + c * y + e, b * x + d * y + f];
  }
}

function visual(x = 0, y = 0, width = 10, height = 20): OpenVisual {
  return new OpenVisual(x, y, width, height);
}

function colors(v: Visual): number[] {
  return [v.rm, v.gm, v.bm, v.am, v.ra, v.ga, v.ba, v.aa];
}

// 八个数各不相同，好看出哪几个被改了。
function dirty(): OpenVisual {
  const v = visual();
  [v.rm, v.gm, v.bm, v.am, v.ra, v.ga, v.ba, v.aa] = [11, 12, 13, 14, 15, 16, 17, 18];
  return v;
}

test('新建时的默认值', () => {
  const v = visual(1, 2, 3, 4);
  expect([v.x, v.y, v.width, v.height]).toEqual([1, 2, 3, 4]);
  expect([v.scale, v.origin, v.speed, v.acc]).toEqual([
    new PointF(1, 1),
    new PointF(0, 0),
    new PointF(0, 0),
    new PointF(0, 0),
  ]);
  expect([v.angle, v.angularSpeed]).toEqual([0, 0]);
  expect(colors(v)).toEqual([1, 1, 1, 1, 0, 0, 0, 0]);
});

test('矩阵在画的时候才算，更新时不算', () => {
  const v = visual(3, 4);
  v.update();
  expect(v.m).toEqual([0, 0, 0, 0, 0, 0]);
  v.draw(new RecordingRenderer());
  expect(v.m).toEqual([1, 0, 0, 1, 3, 4]);
  v.x = 30;
  v.draw(new RecordingRenderer());
  expect(v.m).toEqual([1, 0, 0, 1, 30, 4]);
});

test('先缩放再旋转，都绕 origin', () => {
  const v = visual(100, 200);
  v.origin.set(5, 10);
  v.scale.set(2, 3);
  v.angle = 90;
  v.draw(new RecordingRenderer());
  // origin 这一点不动。
  let [x, y] = v.map(5, 10);
  expect(x).toBeCloseTo(105, 10);
  expect(y).toBeCloseTo(210, 10);
  // 右边 1 个像素先放大成 2，再转到下方。
  [x, y] = v.map(6, 10);
  expect(x).toBeCloseTo(105, 10);
  expect(y).toBeCloseTo(212, 10);
  // 下边 1 个像素先放大成 3，再转到左边。
  [x, y] = v.map(5, 11);
  expect(x).toBeCloseTo(102, 10);
  expect(y).toBeCloseTo(210, 10);
});

test('只有一个方向缩放时也生效', () => {
  const v = visual();
  v.scale.set(2, 1);
  v.draw(new RecordingRenderer());
  expect(v.map(1, 1)).toEqual([2, 1]);
  v.scale.set(1, 3);
  v.draw(new RecordingRenderer());
  expect(v.map(1, 1)).toEqual([1, 3]);
});

test('point 读出来是副本；写的时候原样返回参数，PointF 和 Point 都可以', () => {
  const v = visual(1, 2);
  const read = v.point();
  expect(read).toEqual(new PointF(1, 2));
  read.x = 9;
  expect(v.x).toBe(1);
  const pf = new PointF(3.5, 4.5);
  expect(v.point(pf)).toBe(pf);
  expect([v.x, v.y]).toEqual([3.5, 4.5]);
  const p = new Point(7, 8);
  expect(v.point(p)).toBe(p);
  expect([v.x, v.y]).toEqual([7, 8]);
});

test('center 用没有乘缩放的宽高，scaledWidth 和 scaledHeight 乘缩放', () => {
  const v = visual(100, 200, 10, 21);
  v.scale.set(2, 3);
  expect(v.center()).toEqual(new PointF(105, 210.5));
  expect([v.scaledWidth(), v.scaledHeight()]).toEqual([20, 63]);
  const p = new PointF(50, 60);
  expect(v.center(p)).toBe(p);
  expect([v.x, v.y]).toEqual([45, 49.5]);
  expect(p).toEqual(new PointF(50, 60));
});

test('移动用这一帧的平均速度', () => {
  const v = visual(100, 200);
  v.speed.set(10, 20);
  v.acc.set(4, -8);
  v.angle = 5;
  v.angularSpeed = 90;
  Game.elapsed = 0.5;
  v.update();
  // 速度从 10 变成 12，平均 11；从 20 变成 16，平均 18。
  expect([v.speed.x, v.speed.y]).toEqual([12, 16]);
  expect([v.x, v.y]).toEqual([105.5, 209]);
  expect(v.angle).toBe(50);
});

test('alpha 只动透明度：写的时候 aa 清零，读的时候是两者之和', () => {
  const v = dirty();
  expect(v.alpha()).toBe(32);
  v.alpha(0.5);
  expect(colors(v)).toEqual([11, 12, 13, 0.5, 15, 16, 17, 0]);
  v.alpha(0);
  expect(v.am).toBe(0);
});

test('只动颜色、不动透明度的方法', () => {
  let v = dirty();
  v.invert();
  expect(colors(v)).toEqual([-1, -1, -1, 14, 1, 1, 1, 18]);
  v = dirty();
  v.brightness(3);
  expect(colors(v)).toEqual([3, 3, 3, 14, 15, 16, 17, 18]);
  v = dirty();
  v.tint(1, 0.5, 0.25, 0.5);
  expect(colors(v)).toEqual([0.5, 0.5, 0.5, 14, 0.5, 0.25, 0.125, 18]);
  v = dirty();
  v.color(0.1, 0.2, 0.3);
  expect(colors(v)).toEqual([0, 0, 0, 14, 0.1, 0.2, 0.3, 18]);
  v = dirty();
  v.hardlight(0.1, 0.2, 0.3);
  expect(colors(v)).toEqual([0.1, 0.2, 0.3, 14, 0, 0, 0, 18]);
});

test('lightness 小于 0.5 变暗，否则变白，正好 0.5 是原样', () => {
  let v = dirty();
  v.lightness(0.25);
  expect(colors(v)).toEqual([0.5, 0.5, 0.5, 14, 0, 0, 0, 18]);
  v = dirty();
  v.lightness(0.5);
  expect(colors(v)).toEqual([1, 1, 1, 14, 0, 0, 0, 18]);
  v = dirty();
  v.lightness(0.4375);
  expect(colors(v)).toEqual([0.875, 0.875, 0.875, 14, 0, 0, 0, 18]);
  v = dirty();
  v.lightness(0.5625);
  expect(colors(v)).toEqual([0.875, 0.875, 0.875, 14, 0.125, 0.125, 0.125, 18]);
  v = dirty();
  v.lightness(0.75);
  expect(colors(v)).toEqual([0.5, 0.5, 0.5, 14, 0.5, 0.5, 0.5, 18]);
});

test('颜色写成一个整数时按红绿蓝拆开；tint 和 color 去掉高 8 位', () => {
  let v = dirty();
  v.tint(0xff336699, 0.5);
  expect(colors(v)).toEqual([0.5, 0.5, 0.5, 14, 0.1, 0.2, 0.3, 18]);
  v = dirty();
  v.color(0xff336699);
  expect(colors(v)).toEqual([0, 0, 0, 14, 0.2, 0.4, 0.6, 18]);
});

test('hardlight 收整数时红色不去掉高 8 位，和原版一样', () => {
  const v = dirty();
  v.hardlight(0x336699);
  expect(colors(v)).toEqual([0.2, 0.4, 0.6, 14, 0, 0, 0, 18]);
  v.hardlight(0x01336699);
  expect([v.rm, v.gm, v.bm]).toEqual([0x133 / 255, 0.4, 0.6]);
  // 0xff336699 在 Java 里是负数。
  v.hardlight(0xff336699);
  expect([v.rm, v.gm, v.bm]).toEqual([-205 / 255, 0.4, 0.6]);
});

test('resetColor 八个数全部还原', () => {
  const v = dirty();
  v.resetColor();
  expect(colors(v)).toEqual([1, 1, 1, 1, 0, 0, 0, 0]);
});

test('overlapsPoint 左闭右开，用乘过缩放的宽高', () => {
  const v = visual(10, 20, 5, 6);
  v.scale.set(2, 3);
  expect(v.overlapsPoint(10, 20)).toBe(true);
  expect(v.overlapsPoint(19.9, 37.9)).toBe(true);
  expect(v.overlapsPoint(9.9, 20)).toBe(false);
  expect(v.overlapsPoint(10, 19.9)).toBe(false);
  expect(v.overlapsPoint(20, 20)).toBe(false);
  expect(v.overlapsPoint(10, 38)).toBe(false);
});

test('overlapsScreenPoint 先用镜头换算，没有镜头时是假', () => {
  const v = visual(10, 20, 5, 6);
  expect(v.overlapsScreenPoint(10, 20)).toBe(false);
  const camera = new Camera(0, 0, 100, 100, 2);
  camera.scroll.set(8, 16);
  new Group().add(v);
  if (v.parent !== null) {
    v.parent.camera = camera;
  }
  expect(v.overlapsScreenPoint(4, 8)).toBe(true);
  expect(v.overlapsScreenPoint(3, 8)).toBe(false);
  expect(v.overlapsScreenPoint(4, 7)).toBe(false);
  expect(() => v.overlapsScreenPoint(4.5, 8)).toThrow(TypeError);
});

test('isVisible 看外框和镜头范围：左边和上边碰到就算，右边和下边碰到不算', () => {
  const v = visual(0, 0, 5, 6);
  v.scale.set(2, 3);
  v.camera = new Camera(0, 0, 100, 50, 1);
  v.camera.scroll.set(10, 18);
  expect(v.isVisible()).toBe(true);
  v.x = -0.1;
  expect(v.isVisible()).toBe(false);
  v.point(new PointF(0, -0.1));
  expect(v.isVisible()).toBe(false);
  v.point(new PointF(109.9, 67.9));
  expect(v.isVisible()).toBe(true);
  v.point(new PointF(110, 67.9));
  expect(v.isVisible()).toBe(false);
  v.point(new PointF(109.9, 68));
  expect(v.isVisible()).toBe(false);
});

test('isVisible 不看 visible 字段和父节点；没有镜头时抛错', () => {
  const v = visual();
  expect(() => v.isVisible()).toThrow('没有镜头');
  v.camera = new Camera(0, 0, 100, 100, 1);
  new Group().add(v).visible = false;
  if (v.parent !== null) {
    v.parent.visible = false;
  }
  expect(v.isVisible()).toBe(true);
});
