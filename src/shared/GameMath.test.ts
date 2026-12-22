// 覆盖：[GameMath.java](/pd.ignore/original/PD-classes/com/watabou/utils/GameMath.java#GameMath,speed,gate)。

import { expect, test } from 'vitest';
import { GameMath } from './GameMath';

test('speed 加上加速度乘以本帧经过的秒数', () => {
  expect(GameMath.speed(10, 4, 0.5)).toBe(12);
  expect(GameMath.speed(10, -4, 0.5)).toBe(8);
});

test('speed 在加速度为 0 时原样返回，不管经过的时间是多少', () => {
  expect(GameMath.speed(10, 0, Infinity)).toBe(10);
});

test('gate 把值限制在两端之间', () => {
  expect(GameMath.gate(1, 0, 5)).toBe(1);
  expect(GameMath.gate(1, 3, 5)).toBe(3);
  expect(GameMath.gate(1, 6, 5)).toBe(5);
  expect(GameMath.gate(1, NaN, 5)).toBeNaN();
});

test('gate 先比下限：下限大于上限时，小于下限的值得到下限', () => {
  expect(GameMath.gate(5, 3, 1)).toBe(5);
  expect(GameMath.gate(5, 6, 1)).toBe(1);
});
