import { expect, it } from 'vitest';
import { gate } from './sample.ts';

// 和 sample.test.ts 一起用：两个测试文件都载入源文件，改错以后都会失败。
it('超过上限时返回上限（另一个测试文件）', () => {
  expect(gate(3, 2)).toBe(2);
});
