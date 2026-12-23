import { describe, expect, it } from 'vitest';
import { uiTestsUnavailable } from './ui-test-engines';

describe('两个排版引擎装没装上', () => {
  it('都载得进来时不跳过', async () => {
    expect(await uiTestsUnavailable(() => Promise.resolve({}))).toBeNull();
  });

  it('这个平台没有它们的程序时给出一句原因', async () => {
    const reason = await uiTestsUnavailable(() =>
      Promise.reject(new Error('Cannot find native binding.\n更多细节')),
    );
    expect(reason).toContain('跳过界面测试');
    expect(reason).toContain(`${process.platform} ${process.arch}`);
    expect(reason).not.toContain('\n');
  });
});
