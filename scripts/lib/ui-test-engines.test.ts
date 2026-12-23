import { describe, expect, it, vi } from 'vitest';
import { uiTestsUnavailable } from './ui-test-engines';

const loads = () => Promise.resolve({});
const breaks = () => Promise.reject(new Error('Cannot find native binding.'));

describe('两个排版引擎能不能用', () => {
  it('载得进来时不跳过', async () => {
    expect(await uiTestsUnavailable({ platform: 'linux-x64', env: {}, load: loads })).toBeNull();
  });

  it('没有给这个平台编译好的程序时跳过，不去载入', async () => {
    const load = vi.fn(breaks);
    const reason = await uiTestsUnavailable({ platform: 'android-arm64', env: {}, load });
    expect(reason).toContain('android-arm64');
    expect(load).not.toHaveBeenCalled();
  });

  it('有编译好的程序的平台载入失败时报错', async () => {
    await expect(
      uiTestsUnavailable({ platform: 'darwin-arm64', env: {}, load: breaks }),
    ).rejects.toThrow('PD_SKIP_UI_TESTS');
  });

  it('用环境变量明确要求时跳过', async () => {
    const env = { PD_SKIP_UI_TESTS: '1' };
    expect(await uiTestsUnavailable({ platform: 'linux-x64', env, load: breaks })).toContain(
      'PD_SKIP_UI_TESTS',
    );
  });
});
