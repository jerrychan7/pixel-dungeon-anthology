// vite.config.ts 里 test.projects 的内容。新写的。
// 打包和开发服务器也读那份配置，这时不能碰界面测试用的引擎和 Playwright：可能没装。

import { fileURLToPath } from 'node:url';
import type { TestProjectInlineConfiguration } from 'vitest/config';
import { sizeName, type Viewport, VIEWPORTS } from '../../src/ui/testing/viewports.ts';
import { browserUnavailable, wantsBundled } from './test-browser.ts';
import { uiTestsUnavailable } from './ui-test-engines.ts';

const COVERAGE_SETUP = fileURLToPath(new URL('./test-coverage/setup.ts', import.meta.url));

// 测试默认在 Node 里跑，不开浏览器环境。
const nodeProject = (setupFiles: string[]): TestProjectInlineConfiguration => ({
  extends: true,
  test: {
    name: 'node',
    environment: 'node',
    include: ['src/**/*.test.ts', 'scripts/**/*.test.ts'],
    setupFiles,
  },
});

// Vitest 把不带路径的环境名当成 vitest-environment-<名字>，这两个包自带的环境要给文件路径。
const environmentFile = (name: string) => fileURLToPath(import.meta.resolve(name));

// 在模拟的页面里跑的界面测试，做法见 docs/conventions/ui-testing.md。
function uiProject(
  name: string,
  engine: 'ui' | 'font',
  include: string[],
  size?: Viewport,
): TestProjectInlineConfiguration {
  return {
    extends: true,
    test: {
      name,
      // 不写的话样式是空的，位置全都不对。
      css: true,
      // 这些项目各自要转换同一批几百个模块，缓存到磁盘上，第二次起省掉大半时间。
      fsModuleCache: true,
      include,
      ...(size === undefined ? {} : { provide: { viewport: size } }),
      ...(engine === 'ui'
        ? {
            // 查版面：位置、大小、遮挡、滚动条。
            environment: environmentFile('@native-dom/vitest'),
            environmentOptions: { nativeDom: { layout: true } },
          }
        : {
            // 查文字放不放得下：这个引擎载入项目自己的字体。它的窗口大小只能在这里定。
            environment: environmentFile('chamdom/vitest'),
            environmentOptions: {
              chamdom: size === undefined ? {} : { width: size.width, height: size.height },
            },
            globalSetup: ['src/ui/testing/real-fonts-setup.ts'],
            setupFiles: ['src/ui/testing/font-setup.ts'],
          }),
    },
  };
}

const uiProjects = () => [
  uiProject('ui', 'ui', ['src/**/*.ui.test.tsx']),
  // 查字的单个测试在最小的手机屏幕上跑。
  uiProject('font', 'font', ['src/**/*.font.test.tsx'], VIEWPORTS[0]),
  // 扫全部页面和窗口。每种屏幕一个项目，它们同时跑。
  ...VIEWPORTS.flatMap((size) => [
    uiProject(
      `layout ${sizeName(size)}`,
      'ui',
      ['src/ui/testing/layout.sweep.tsx', 'src/ui/testing/mirror.sweep.tsx'],
      size,
    ),
    uiProject(`text ${sizeName(size)}`, 'font', ['src/ui/testing/text.sweep.tsx'], size),
  ]),
];

const BROWSER_SETUP = fileURLToPath(
  new URL('../../src/ui/testing/browser-setup.ts', import.meta.url),
);

// 在真的 Chrome 里跑的界面测试。
async function browserProjects(): Promise<TestProjectInlineConfiguration[]> {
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
    project('app', ['src/**/*.browser.test.tsx'], [], [{ name: 'app' }]),
    project('browser', ['src/**/*.{ui,font}.test.tsx'], [BROWSER_SETUP], [{ name: 'browser' }]),
    // 扫全部页面和窗口。每种屏幕一个页面，它们同时跑，共用一个开发服务器。
    project(
      'browser sweep',
      ['src/ui/testing/*.browser.sweep.tsx'],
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
  const shown = process.env['UI_TESTS_SKIP_SHOWN'] ?? '';
  if (!shown.includes(reason)) {
    process.env['UI_TESTS_SKIP_SHOWN'] = `${shown}${reason}`;
    console.warn(reason);
  }
}

export async function testProjects(
  env: Readonly<Record<string, string | undefined>> = process.env,
  unavailable: () => Promise<string | null> = () => uiTestsUnavailable(),
  noBrowser: () => Promise<string | null> = () => browserUnavailable(),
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
  const projects = [nodeProject([])];
  const groups = [
    [unavailable, () => Promise.resolve(uiProjects())],
    [noBrowser, browserProjects],
  ] as const;
  for (const [check, create] of groups) {
    const skipped = await check();
    if (skipped === null) {
      projects.push(...(await create()));
    } else {
      warnOnce(skipped);
    }
  }
  return projects;
}
