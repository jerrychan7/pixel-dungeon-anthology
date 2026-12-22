import { expect, it } from 'vitest';

// 不加载 sample.ts，但在改错的那次运行里会失败，用来模拟和改法无关的失败。
it('只在不改的时候通过', () => {
  expect(process.env['MUTATE_FILE']).toBeUndefined();
});
