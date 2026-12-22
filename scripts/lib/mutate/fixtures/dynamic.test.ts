import { expect, it } from 'vitest';

// 在用例里面才加载，源文件有语法错误时，失败的是这条用例，不是整个测试文件。
it('能加载', async () => {
  const module = await import('./sample.ts');
  expect(typeof module.gate).toBe('function');
});
