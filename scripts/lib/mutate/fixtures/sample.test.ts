import { expect, it } from 'vitest';
import { gate } from './sample.ts';

it('超过上限时返回上限', () => {
  expect(gate(3, 2)).toBe(2);
  expect(gate(1, 2)).toBe(1);
});
