import { expect, test } from 'vitest';
import { createOutsideClick } from './outside-click';

test('按下和抬起都在外面才算点在外面', () => {
  const outside = createOutsideClick();
  const run = (down: boolean, up: boolean) => {
    outside.down(down);
    outside.up(up);
    // 两处不同时，浏览器把 click 发给 <dialog> 自己。
    return outside.click(down || up);
  };
  expect(run(true, true)).toBe(true);
  expect(run(true, false)).toBe(false);
  expect(run(false, true)).toBe(false);
  expect(run(false, false)).toBe(false);
});

test('没有按下过的点击不算，上一次的记录不带到下一次', () => {
  const outside = createOutsideClick();
  outside.down(true);
  outside.up(true);
  expect(outside.click(true)).toBe(true);
  expect(outside.click(true)).toBe(false);
});
