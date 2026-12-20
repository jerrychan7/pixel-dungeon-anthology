// 覆盖： [PointF.java](/pd.ignore/original/PD-classes/com/watabou/utils/PointF.java#PointF,PI,PI2,G2R,x,y,clone,scale,invScale,set,polar,offset,negate,normalize,floor,length,sum,diff,inter,distance,angle,toString)。

import { expect, test } from 'vitest';
import { Point } from './Point';
import { PointF } from './PointF';

test('无参构造得到原点', () => {
  const point = new PointF();
  expect(point.x).toBe(0);
  expect(point.y).toBe(0);
});

test('双参数构造写入坐标', () => {
  const point = new PointF(1.5, -2.5);
  expect(point.x).toBe(1.5);
  expect(point.y).toBe(-2.5);
});

test('复制构造复制坐标且互相独立', () => {
  const source = new PointF(3.25, 4.75);
  const copy = new PointF(source);
  source.x = 99;
  expect(copy.x).toBe(3.25);
  expect(copy.y).toBe(4.75);
  expect(copy).not.toBe(source);
});

test('从 Point 构造并复制坐标', () => {
  const point = new PointF(new Point(2, -5));
  expect(point.x).toBe(2);
  expect(point.y).toBe(-5);
});

test('常量 PI、PI2、G2R 保持原有关系', () => {
  expect(PointF.PI).toBeCloseTo(3.1415926, 6);
  expect(PointF.PI2).toBe(PointF.PI * 2);
  expect(PointF.G2R).toBe(PointF.PI / 180);
});

test('clone 返回新的相等点', () => {
  const point = new PointF(1.25, 2.5);
  const copy = point.clone();
  expect(copy).not.toBe(point);
  expect(copy.x).toBe(1.25);
  expect(copy.y).toBe(2.5);
  copy.x = 10;
  expect(point.x).toBe(1.25);
});

test('scale 原地缩放并返回自身', () => {
  const point = new PointF(2, -4);
  const returned = point.scale(0.5);
  expect(returned).toBe(point);
  expect(point.x).toBe(1);
  expect(point.y).toBe(-2);
});

test('invScale 原地除以因子并返回自身', () => {
  const point = new PointF(2, -4);
  const returned = point.invScale(2);
  expect(returned).toBe(point);
  expect(point.x).toBe(1);
  expect(point.y).toBe(-2);
});

test('set 双参数重载原地修改并返回自身', () => {
  const point = new PointF(1, 2);
  const returned = point.set(7, 8);
  expect(returned).toBe(point);
  expect(point.x).toBe(7);
  expect(point.y).toBe(8);
});

test('set 从另一个 PointF 复制并返回自身', () => {
  const point = new PointF(1, 2);
  const returned = point.set(new PointF(-3, 4));
  expect(returned).toBe(point);
  expect(point.x).toBe(-3);
  expect(point.y).toBe(4);
});

test('set 单值重载同时写入两个坐标', () => {
  const point = new PointF(1, 2);
  const returned = point.set(6);
  expect(returned).toBe(point);
  expect(point.x).toBe(6);
  expect(point.y).toBe(6);
});

test('polar 按角度和长度设置坐标并返回自身', () => {
  const point = new PointF(9, 9);
  const returned = point.polar(0, 2);
  expect(returned).toBe(point);
  expect(point.x).toBeCloseTo(2, 10);
  expect(point.y).toBeCloseTo(0, 10);

  point.polar(Math.PI / 2, 2);
  expect(point.x).toBeCloseTo(0, 10);
  expect(point.y).toBeCloseTo(2, 10);
});

test('offset 双参数重载原地偏移并返回自身', () => {
  const point = new PointF(1, 2);
  const returned = point.offset(0.5, -1.5);
  expect(returned).toBe(point);
  expect(point.x).toBe(1.5);
  expect(point.y).toBe(0.5);
});

test('offset 按另一个 PointF 偏移并返回自身', () => {
  const point = new PointF(1, 2);
  const returned = point.offset(new PointF(-0.5, 3.5));
  expect(returned).toBe(point);
  expect(point.x).toBe(0.5);
  expect(point.y).toBe(5.5);
});

test('negate 原地取反并返回自身', () => {
  const point = new PointF(3, -4);
  const returned = point.negate();
  expect(returned).toBe(point);
  expect(point.x).toBe(-3);
  expect(point.y).toBe(4);
});

test('normalize 把非零向量归一化并返回自身', () => {
  const point = new PointF(3, 4);
  const returned = point.normalize();
  expect(returned).toBe(point);
  expect(point.x).toBeCloseTo(0.6, 10);
  expect(point.y).toBeCloseTo(0.8, 10);
  expect(point.length()).toBeCloseTo(1, 10);
});

test('floor 截断到零方向并返回新的 Point', () => {
  const point = new PointF(2.9, -2.9);
  const floored = point.floor();
  expect(floored).toBeInstanceOf(Point);
  expect(floored.x).toBe(2);
  expect(floored.y).toBe(-2);
  expect(point.x).toBe(2.9);
  expect(point.y).toBe(-2.9);
});

test('length 计算到原点的距离', () => {
  expect(new PointF(3, 4).length()).toBe(5);
  expect(new PointF(-3, -4).length()).toBe(5);
  expect(new PointF(0, 0).length()).toBe(0);
});

test('sum 返回两个点相加的新点', () => {
  const result = PointF.sum(new PointF(1, 2), new PointF(3, 4));
  expect(result.x).toBe(4);
  expect(result.y).toBe(6);
});

test('diff 返回两个点相减的新点', () => {
  const result = PointF.diff(new PointF(1, 2), new PointF(3, 4));
  expect(result.x).toBe(-2);
  expect(result.y).toBe(-2);
});

test('inter 按参数在两点之间线性插值', () => {
  const a = new PointF(0, 0);
  const b = new PointF(4, 8);
  const quarter = PointF.inter(a, b, 0.25);
  expect(quarter.x).toBeCloseTo(1, 10);
  expect(quarter.y).toBeCloseTo(2, 10);

  const start = PointF.inter(a, b, 0);
  expect(start.x).toBe(0);
  expect(start.y).toBe(0);

  const end = PointF.inter(a, b, 1);
  expect(end.x).toBe(4);
  expect(end.y).toBe(8);
});

test('distance 计算两点间的欧几里得距离', () => {
  expect(PointF.distance(new PointF(0, 0), new PointF(3, 4))).toBe(5);
  expect(PointF.distance(new PointF(3, 4), new PointF(0, 0))).toBe(5);
});

test('angle 计算从起点指向终点的角度', () => {
  const start = new PointF(0, 0);
  expect(PointF.angle(start, new PointF(1, 1))).toBeCloseTo(Math.PI / 4, 10);
  expect(PointF.angle(start, new PointF(-1, 0))).toBeCloseTo(Math.PI, 10);
  expect(PointF.angle(start, new PointF(0, -1))).toBeCloseTo(-Math.PI / 2, 10);
});

test('toString 用逗号空格拼接两个坐标', () => {
  expect(new PointF(1.5, -2.25).toString()).toBe('1.5, -2.25');
  expect(new PointF(0.5, 3.75).toString()).toBe('0.5, 3.75');
});
