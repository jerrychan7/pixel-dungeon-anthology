// vite.config.ts 里 test.projects 的内容。新写的。
// 打包和开发服务器也读那份配置，这时不能碰 Playwright：可能没装。

import { fileURLToPath } from 'node:url';
import type { TestProjectInlineConfiguration } from 'vitest/config';
import { sizeName, type Viewport, VIEWPORTS } from '../../src/ui/testing/viewports.ts';
import { browserUnavailable, wantsBundled } from './test-browser.ts';

const COVERAGE_SETUP = fileURLToPath(new URL('./test-coverage/setup.ts', import.meta.url));

// 测试默认在 Node 里跑，不开浏览器环境。
const nodeProject = (setupFiles: string[]): TestProjectInlineConfiguration => ({
  extends: true,
  test: {
    name: 'node',
    environment: 'node',
    // wiki 的页面在 Node 里生成，它的组件也在这里测，不开浏览器。
    include: ['src/**/*.test.ts', 'src/wiki/**/*.test.tsx', 'scripts/**/*.test.ts'],
    setupFiles,
  },
});

const BROWSER_SETUP = fileURLToPath(
  new URL('../../src/ui/testing/browser-setup.ts', import.meta.url),
);

// 界面测试，在真的 Chrome 里跑，做法见 docs/conventions/ui-testing.md。
async function uiProjects(): Promise<TestProjectInlineConfiguration[]> {
  const { playwright } = await import('@vitest/browser-playwright');
  const project = (
    name: string,
    include: string[],
    setupFiles: string[],
    pages: { name: string; provide?: { viewport: Viewport } }[],
  ): TestProjectInlineConfiguration => ({
    extends: true,
    test: {
      name,
      // 不写的话样式是空的，位置全都不对。
      css: true,
      include,
      setupFiles,
      browser: {
        enabled: true,
        headless: true,
        screenshotFailures: false,
        // CI 设 PD_TEST_BROWSER=bundled，用和 Playwright 版本对应的那一版 Chromium。
        provider: playwright({
          // 写 chromium 时用的是完整的浏览器，test-browser.ts 查的也是它。
          launchOptions: { channel: wantsBundled() ? 'chromium' : 'chrome' },
          // 不写的话跟着系统的语言走，页面显示什么语言随机器变。
          contextOptions: { locale: 'en-US' },
        }),
        instances: pages.map((page) => ({ browser: 'chromium', ...page })),
      },
    },
  });
  return [
    // 从入口打开整个应用的测试，图片、字体都由应用自己载入。
    project('app', ['src/**/*.browser.test.tsx'], [BROWSER_SETUP], [{ name: 'app' }]),
    project('ui', ['src/**/*.ui.test.tsx'], [BROWSER_SETUP], [{ name: 'ui' }]),
    // 扫全部页面和窗口。每种屏幕一个页面，它们同时跑，共用一个开发服务器。
    project(
      'sweep',
      ['src/ui/testing/*.sweep.tsx'],
      [BROWSER_SETUP],
      VIEWPORTS.map((viewport) => ({
        name: `screens ${sizeName(viewport)}`,
        provide: { viewport },
      })),
    ),
  ];
}

// Vitest 给每个项目再读一遍配置，用环境变量记下已经打印过。
function warnOnce(reason: string): void {
  if (process.env['UI_TESTS_SKIP_SHOWN'] === undefined) {
    process.env['UI_TESTS_SKIP_SHOWN'] = '1';
    console.warn(reason);
  }
}

export async function testProjects(
  env: Readonly<Record<string, string | undefined>> = process.env,
  unavailable: () => Promise<string | null> = () => browserUnavailable(),
): Promise<TestProjectInlineConfiguration[]> {
  // pnpm run untested 在量执行过哪些原版方法，只量 Node 里的测试。setupFiles 要写在项目里：
  // 从启动参数传的那一份不会交给各个项目。
  if (env['PD_COVERAGE_DIR'] !== undefined) {
    return [nodeProject([COVERAGE_SETUP])];
  }
  // 不在跑测试。vitest 命令会设 VITEST。
  if (env['VITEST'] === undefined) {
    return [nodeProject([])];
  }
  const skipped = await unavailable();
  if (skipped !== null) {
    warnOnce(skipped);
    return [nodeProject([])];
  }
  return [nodeProject([]), ...(await uiProjects())];
}
