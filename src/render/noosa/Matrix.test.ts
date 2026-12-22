// 覆盖：[Matrix.java](/pd.ignore/original/PD-classes/com/watabou/glwrap/Matrix.java#Matrix,G2RAD,setIdentity,rotate,scale,translate)。

import { expect, test } from 'vitest';
import { Matrix, type MutableMatrix } from './Matrix';

function expectClose(actual: MutableMatrix, expected: readonly number[]): void {
  expect(actual).toHaveLength(6);
  for (const [i, value] of expected.entries()) {
    expect(actual[i]).toBeCloseTo(value, 10);
  }
}

test('setIdentity 覆盖原来的全部内容', () => {
  const m: MutableMatrix = [9, 8, 7, 6, 5, 4];
  Matrix.setIdentity(m);
  expect(m).toEqual([1, 0, 0, 1, 0, 0]);
});

test('G2RAD 把度换成弧度', () => {
  expect(180 * Matrix.G2RAD).toBeCloseTo(Math.PI, 14);
});

test('translate 的位移先经过已有的线性部分', () => {
  const m: MutableMatrix = [2, 3, 5, 7, 11, 13];
  Matrix.translate(m, 10, 100);
  expect(m).toEqual([2, 3, 5, 7, 11 + 20 + 500, 13 + 30 + 700]);
});

test('scale 的横向乘前两个数，纵向乘后两个数，不动位移', () => {
  const m: MutableMatrix = [2, 3, 5, 7, 11, 13];
  Matrix.scale(m, 10, 100);
  expect(m).toEqual([20, 30, 500, 700, 11, 13]);
});

test('rotate 按度旋转，从横轴正向转到纵轴正向', () => {
  const m: MutableMatrix = [1, 0, 0, 1, 4, 5];
  Matrix.rotate(m, 90);
  expectClose(m, [0, 1, -1, 0, 4, 5]);
});

test('rotate 用旋转前的四个数算，不会读到刚改过的', () => {
  const m: MutableMatrix = [2, 3, 5, 7, 11, 13];
  Matrix.rotate(m, 90);
  expectClose(m, [5, 7, -2, -3, 11, 13]);
  const n: MutableMatrix = [2, 3, 5, 7, 11, 13];
  Matrix.rotate(n, 30);
  const c = Math.sqrt(3) / 2;
  expectClose(n, [2 * c + 2.5, 3 * c + 3.5, -1 + 5 * c, -1.5 + 7 * c, 11, 13]);
});
