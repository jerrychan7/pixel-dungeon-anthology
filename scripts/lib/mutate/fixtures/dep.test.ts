import { expect, it } from 'vitest';
import { limit } from './dep.ts';
import { gate } from './sample.ts';

it('超过依赖里的上限时返回上限', () => {
  expect(gate(3, limit)).toBe(limit);
});
