import { describe, expect, it, vi } from 'vitest';
import { browserUnavailable, type Machine } from './test-browser';

const machine = (more: Partial<Machine> = {}): Machine => ({
  platform: 'linux',
  env: {},
  exists: () => true,
  bundledPath: () => Promise.resolve('/pw/chrome'),
  ...more,
});
const breaks = () => Promise.reject(new Error('Cannot find package'));

describe('界面测试用的浏览器能不能用', () => {
  it('装了 Chrome 时不跳过', async () => {
    const exists = (path: string) => path === '/opt/google/chrome/chrome';
    expect(await browserUnavailable(machine({ exists }))).toBeNull();
  });

  it('没装 Chrome 时跳过并说明原因，不去载入 Playwright', async () => {
    const bundledPath = vi.fn(breaks);
    const reason = await browserUnavailable(machine({ exists: () => false, bundledPath }));
    expect(reason).toContain('没有装 Chrome');
    expect(bundledPath).not.toHaveBeenCalled();
  });

  it('CI 上没装 Chrome、也没指定用哪个浏览器时报错，不跳过', async () => {
    const env = { CI: 'true' };
    await expect(browserUnavailable(machine({ env, exists: () => false }))).rejects.toThrow(
      'PD_TEST_BROWSER=bundled',
    );
  });

  it('装了 Chrome 但 Playwright 载入失败时报错', async () => {
    await expect(browserUnavailable(machine({ bundledPath: breaks }))).rejects.toThrow(
      'pnpm install',
    );
  });

  it('指定用 Playwright 自带的浏览器：不看本机的 Chrome，没装时报错', async () => {
    const env = { PD_TEST_BROWSER: 'bundled' };
    const only = (path: string) => path === '/pw/chrome';
    expect(await browserUnavailable(machine({ env, exists: only }))).toBeNull();
    await expect(browserUnavailable(machine({ env, exists: () => false }))).rejects.toThrow(
      'playwright install',
    );
  });

  it('PD_TEST_BROWSER 写错时报错', async () => {
    await expect(
      browserUnavailable(machine({ env: { PD_TEST_BROWSER: 'firefox' } })),
    ).rejects.toThrow('firefox');
  });

  it('用环境变量明确要求时跳过', async () => {
    const env = { PD_SKIP_UI_TESTS: '1' };
    expect(await browserUnavailable(machine({ env, bundledPath: breaks }))).toContain(
      'PD_SKIP_UI_TESTS',
    );
  });
});
