import { expect, test } from 'vitest';
import { RectF } from './RectF';

test('四个数依次是左、上、右、下', () => {
  const rect = new RectF(0.25, 0.5, 0.75, 2);
  expect(rect).toMatchObject({ left: 0.25, top: 0.5, right: 0.75, bottom: 2 });
  expect(rect.width()).toBe(0.5);
  expect(rect.height()).toBe(1.5);
});

test('复制出来的和原来的互不影响', () => {
  const source = new RectF(1, 2, 5, 9);
  const copy = new RectF(source);
  source.offset(10, 10);
  expect(copy).toMatchObject({ left: 1, top: 2, right: 5, bottom: 9 });
});

test('offset 原地平移四条边', () => {
  const rect = new RectF(1, 2, 5, 9);
  rect.offset(10, 100);
  expect(rect).toMatchObject({ left: 11, top: 102, right: 15, bottom: 109 });
});

test('左右翻转时宽是负数', () => {
  expect(new RectF(1, 0, 0, 1).width()).toBe(-1);
});
