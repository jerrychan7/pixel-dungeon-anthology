// 覆盖： [Point.java](/pd.ignore/original/PD-classes/com/watabou/utils/Point.java#Point,x,y,set,clone,scale,offset,equals)。

import { expect, test } from 'vitest';
import { Point } from './Point';

class SubPoint extends Point {}

test('无参构造得到原点', () => {
  const point = new Point();
  expect(point.x).toBe(0);
  expect(point.y).toBe(0);
});

test('双参数构造写入坐标', () => {
  const point = new Point(3, -4);
  expect(point.x).toBe(3);
  expect(point.y).toBe(-4);
});

test('复制构造复制坐标且互相独立', () => {
  const source = new Point(5, 6);
  const copy = new Point(source);
  source.x = 99;
  expect(copy.x).toBe(5);
  expect(copy.y).toBe(6);
  expect(copy).not.toBe(source);
});

test('set 两个坐标原地修改并返回自身', () => {
  const point = new Point(1, 2);
  const returned = point.set(8, 9);
  expect(returned).toBe(point);
  expect(point.x).toBe(8);
  expect(point.y).toBe(9);
});

test('set 从另一个点复制并返回自身', () => {
  const point = new Point(1, 2);
  const returned = point.set(new Point(-3, 4));
  expect(returned).toBe(point);
  expect(point.x).toBe(-3);
  expect(point.y).toBe(4);
});

test('clone 返回新的相等点', () => {
  const point = new Point(7, 8);
  const copy = point.clone();
  expect(copy).not.toBe(point);
  expect(copy.x).toBe(7);
  expect(copy.y).toBe(8);
  copy.x = 10;
  expect(point.x).toBe(7);
});

test('scale 按浮点因子缩放并把结果截断到零方向', () => {
  const point = new Point(3, -3);
  const returned = point.scale(0.5);
  expect(returned).toBe(point);
  expect(point.x).toBe(1);
  expect(point.y).toBe(-1);
});

test('scale 返回自身且继续参与链式调用', () => {
  const point = new Point(4, -2);
  expect(point.scale(1.5)).toBe(point);
  expect(point.x).toBe(6);
  expect(point.y).toBe(-3);
});

test('offset 按两个整数偏移并返回自身', () => {
  const point = new Point(1, 2);
  const returned = point.offset(4, -5);
  expect(returned).toBe(point);
  expect(point.x).toBe(5);
  expect(point.y).toBe(-3);
});

test('offset 按另一个点偏移并返回自身', () => {
  const point = new Point(1, 2);
  const returned = point.offset(new Point(-3, 7));
  expect(returned).toBe(point);
  expect(point.x).toBe(-2);
  expect(point.y).toBe(9);
});

test('equals 比较坐标相等性', () => {
  const point = new Point(2, 3);
  expect(point.equals(new Point(2, 3))).toBe(true);
  expect(point.equals(new Point(2, 4))).toBe(false);
  expect(point.equals(new Point(3, 3))).toBe(false);
});

test('equals 对非 Point 和非坐标相等对象返回 false', () => {
  const point = new Point(2, 3);
  expect(point.equals({ x: 2, y: 3 })).toBe(false);
  expect(point.equals(null)).toBe(false);
  expect(point.equals('2,3')).toBe(false);
});

test('equals 接受 Point 子类', () => {
  const point = new Point(2, 3);
  expect(point.equals(new SubPoint(2, 3))).toBe(true);
});
