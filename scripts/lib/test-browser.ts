// 界面测试用哪个浏览器，这台机器上能不能用。新写的。
// 默认用本机装好的 Chrome，不下载浏览器。没装 Chrome 的机器跳过这些测试并说明原因；
// Playwright 装坏了、或者指定了浏览器却找不到，报错，不能悄悄跳过。

import { existsSync } from 'node:fs';
import { join } from 'node:path';

type Env = Readonly<Record<string, string | undefined>>;

/**
 * PD_TEST_BROWSER 的值：
 * - 不写：本机的 Chrome。
 * - bundled：和 Playwright 版本对应的那一版 Chromium，要先运行 `pnpm exec playwright install chromium`。
 *   给 CI 用，版本跟着锁文件走。
 */
export function wantsBundled(env: Env = process.env): boolean {
  const value = env['PD_TEST_BROWSER'] ?? '';
  if (value !== '' && value !== 'bundled') {
    throw new Error(`PD_TEST_BROWSER 只能不写或写成 bundled，现在是 ${value}。`);
  }
  return value === 'bundled';
}

/** Chrome 在各平台默认装在哪里，和 Playwright 的 channel: 'chrome' 找的位置相同。 */
function chromePaths(platform: string, env: Env): string[] {
  if (platform === 'darwin') {
    return ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'];
  }
  if (platform === 'linux') {
    return ['/opt/google/chrome/chrome'];
  }
  if (platform === 'win32') {
    return ['LOCALAPPDATA', 'PROGRAMFILES', 'PROGRAMFILES(X86)'].flatMap((name) => {
      const root = env[name];
      return root === undefined ? [] : [join(root, 'Google/Chrome/Application/chrome.exe')];
    });
  }
  return [];
}

export interface Machine {
  readonly platform: string;
  readonly env: Env;
  readonly exists: (path: string) => boolean;
  /** 载入 Playwright，返回它自带的 Chromium 应当在哪里 */
  readonly bundledPath: () => Promise<string>;
}

const here: Machine = {
  platform: process.platform,
  env: process.env,
  exists: existsSync,
  bundledPath: async () => (await import('playwright')).chromium.executablePath(),
};

/** 能用时返回 null，该跳过时返回要打印给人看的一句原因，装坏了时抛错。 */
export async function browserUnavailable(machine: Machine = here): Promise<string | null> {
  const skipped =
    '跳过在真的 Chrome 里跑的界面测试（*.browser.test.tsx、*.browser.sweep.tsx，和 *.ui.test.tsx、*.font.test.tsx 在 Chrome 里的那一遍）';
  if (machine.env['PD_SKIP_UI_TESTS'] === '1') {
    return `${skipped}：环境变量 PD_SKIP_UI_TESTS=1。`;
  }
  const bundled = wantsBundled(machine.env);
  if (
    !bundled &&
    !chromePaths(machine.platform, machine.env).some((path) => machine.exists(path))
  ) {
    // CI 上忘了设 PD_TEST_BROWSER 时，跳过会让人以为界面测试都过了。
    if ((machine.env['CI'] ?? '') !== '') {
      throw new Error(
        'CI 上没有装 Chrome。设 PD_TEST_BROWSER=bundled，或者设 PD_SKIP_UI_TESTS=1 跳过。',
      );
    }
    return `${skipped}：这台机器上没有装 Chrome。`;
  }
  let path: string;
  try {
    path = await machine.bundledPath();
  } catch (error) {
    throw new Error(
      '界面测试要用的 playwright 载入失败，重新运行 pnpm install；确实要跳过界面测试时设 PD_SKIP_UI_TESTS=1。',
      { cause: error },
    );
  }
  if (bundled && !machine.exists(path)) {
    throw new Error(
      `PD_TEST_BROWSER=bundled，但是 ${path} 不存在。先运行 pnpm exec playwright install chromium。`,
    );
  }
  return null;
}
