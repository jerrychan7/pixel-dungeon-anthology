// 覆盖： [Rect.java](/pd.ignore/original/PD-classes/com/watabou/utils/Rect.java#Rect,left,top,right,bottom,width,height,square,set,isEmpty,setEmpty,intersect,union,inside,shrink)。

import { expect, test } from 'vitest';
import { Point } from './Point';
import { Rect } from './Rect';

test('无参构造得到零边界矩形', () => {
  const rect = new Rect();
  expect(rect.left).toBe(0);
  expect(rect.top).toBe(0);
  expect(rect.right).toBe(0);
  expect(rect.bottom).toBe(0);
  expect(rect.width()).toBe(0);
  expect(rect.height()).toBe(0);
  expect(rect.square()).toBe(0);
  expect(rect.isEmpty()).toBe(true);
});

test('四参数构造写入四条边界', () => {
  const rect = new Rect(1, 2, 5, 8);
  expect(rect.left).toBe(1);
  expect(rect.top).toBe(2);
  expect(rect.right).toBe(5);
  expect(rect.bottom).toBe(8);
  expect(rect.width()).toBe(4);
  expect(rect.height()).toBe(6);
  expect(rect.square()).toBe(24);
});

test('复制构造复制边界且互相独立', () => {
  const source = new Rect(1, 2, 5, 8);
  const copy = new Rect(source);
  source.left = 99;
  expect(copy.left).toBe(1);
  expect(copy.top).toBe(2);
  expect(copy.right).toBe(5);
  expect(copy.bottom).toBe(8);
  expect(copy).not.toBe(source);
});

test('width、height、square 处理负尺寸', () => {
  const rect = new Rect(5, 8, 1, 2);
  expect(rect.width()).toBe(-4);
  expect(rect.height()).toBe(-6);
  expect(rect.square()).toBe(24);
});

test('set 四参数重载原地修改并返回自身', () => {
  const rect = new Rect();
  const returned = rect.set(2, 3, 7, 9);
  expect(returned).toBe(rect);
  expect(rect.left).toBe(2);
  expect(rect.top).toBe(3);
  expect(rect.right).toBe(7);
  expect(rect.bottom).toBe(9);
});

test('set 从另一个矩形复制并返回自身', () => {
  const rect = new Rect();
  const returned = rect.set(new Rect(4, 5, 6, 7));
  expect(returned).toBe(rect);
  expect(rect.left).toBe(4);
  expect(rect.top).toBe(5);
  expect(rect.right).toBe(6);
  expect(rect.bottom).toBe(7);
});

test('isEmpty 对零尺寸和反向尺寸返回 true', () => {
  expect(new Rect(0, 0, 1, 1).isEmpty()).toBe(false);
  expect(new Rect(0, 0, 0, 5).isEmpty()).toBe(true);
  expect(new Rect(0, 0, 5, 0).isEmpty()).toBe(true);
  expect(new Rect(2, 2, 1, 5).isEmpty()).toBe(true);
  expect(new Rect(2, 2, 5, 1).isEmpty()).toBe(true);
});

test('setEmpty 把所有边界清空并返回自身', () => {
  const rect = new Rect(1, 2, 3, 4);
  const returned = rect.setEmpty();
  expect(returned).toBe(rect);
  expect(rect.left).toBe(0);
  expect(rect.top).toBe(0);
  expect(rect.right).toBe(0);
  expect(rect.bottom).toBe(0);
});

test('intersect 返回重叠区域的新矩形', () => {
  const a = new Rect(0, 0, 5, 5);
  const b = new Rect(2, 3, 10, 8);
  const result = a.intersect(b);
  expect(result).not.toBe(a);
  expect(result).not.toBe(b);
  expect(result.left).toBe(2);
  expect(result.top).toBe(3);
  expect(result.right).toBe(5);
  expect(result.bottom).toBe(5);
  expect(a.left).toBe(0);
  expect(b.right).toBe(10);
});

test('intersect 对不相交矩形保留反向边界并视为空', () => {
  const result = new Rect(0, 0, 2, 2).intersect(new Rect(5, 5, 7, 7));
  expect(result.left).toBe(5);
  expect(result.top).toBe(5);
  expect(result.right).toBe(2);
  expect(result.bottom).toBe(2);
  expect(result.isEmpty()).toBe(true);
});

test('union 对空矩形直接把边界设成单位矩形', () => {
  const rect = new Rect();
  const returned = rect.union(2, 3);
  expect(returned).toBe(rect);
  expect(rect.left).toBe(2);
  expect(rect.top).toBe(3);
  expect(rect.right).toBe(3);
  expect(rect.bottom).toBe(4);
});

test('union 对零高度的空矩形会重置原有宽度', () => {
  const rect = new Rect(0, 0, 5, 0);
  rect.union(2, 3);
  expect(rect.left).toBe(2);
  expect(rect.top).toBe(3);
  expect(rect.right).toBe(3);
  expect(rect.bottom).toBe(4);
});

test('union 对内部点不改变边界', () => {
  const rect = new Rect(0, 0, 5, 5);
  const returned = rect.union(2, 2);
  expect(returned).toBe(rect);
  expect(rect.left).toBe(0);
  expect(rect.top).toBe(0);
  expect(rect.right).toBe(5);
  expect(rect.bottom).toBe(5);
});

test('union 向四个方向扩展边界并保持半开形式', () => {
  const rect = new Rect(0, 0, 5, 5);
  rect.union(-2, 2);
  expect(rect.left).toBe(-2);
  expect(rect.right).toBe(5);
  rect.union(5, -1);
  expect(rect.right).toBe(6);
  expect(rect.top).toBe(-1);
  expect(rect.bottom).toBe(5);
  rect.union(2, 5);
  expect(rect.bottom).toBe(6);
  rect.union(2, 4);
  expect(rect.left).toBe(-2);
  expect(rect.top).toBe(-1);
  expect(rect.right).toBe(6);
  expect(rect.bottom).toBe(6);
});

test('union 接受 Point 并转调坐标重载', () => {
  const rect = new Rect(0, 0, 1, 1);
  const returned = rect.union(new Point(3, 4));
  expect(returned).toBe(rect);
  expect(rect.right).toBe(4);
  expect(rect.bottom).toBe(5);
});

test('inside 使用左闭右开、上闭下开的边界', () => {
  const rect = new Rect(2, 3, 5, 7);
  expect(rect.inside(new Point(2, 3))).toBe(true);
  expect(rect.inside(new Point(4, 6))).toBe(true);
  expect(rect.inside(new Point(5, 6))).toBe(false);
  expect(rect.inside(new Point(4, 7))).toBe(false);
  expect(rect.inside(new Point(1, 3))).toBe(false);
  expect(rect.inside(new Point(4, 2))).toBe(false);
});

test('inside 对空矩形总返回 false', () => {
  const rect = new Rect(1, 1, 1, 5);
  expect(rect.inside(new Point(1, 2))).toBe(false);
});

test('shrink 返回向内收缩的新矩形', () => {
  const rect = new Rect(1, 2, 10, 20);
  const result = rect.shrink(2);
  expect(result).not.toBe(rect);
  expect(result.left).toBe(3);
  expect(result.top).toBe(4);
  expect(result.right).toBe(8);
  expect(result.bottom).toBe(18);
  expect(rect.left).toBe(1);
  expect(rect.right).toBe(10);
});

test('shrink 无参重载收缩一个单位并允许得到空矩形', () => {
  const rect = new Rect(1, 2, 10, 20);
  const result = rect.shrink();
  expect(result.left).toBe(2);
  expect(result.top).toBe(3);
  expect(result.right).toBe(9);
  expect(result.bottom).toBe(19);
  expect(result.isEmpty()).toBe(false);

  const empty = new Rect(0, 0, 2, 2).shrink(1);
  expect(empty.left).toBe(1);
  expect(empty.top).toBe(1);
  expect(empty.right).toBe(1);
  expect(empty.bottom).toBe(1);
  expect(empty.isEmpty()).toBe(true);
  expect(new Rect(0, 0, 1, 1).shrink().isEmpty()).toBe(true);
});
