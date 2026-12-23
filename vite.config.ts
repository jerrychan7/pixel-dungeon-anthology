import { fileURLToPath } from 'node:url';
import solid from '@solidjs/vite-plugin';
import { defineConfig } from 'vitest/config';
import { fullReload } from './scripts/full-reload.ts';
import { deniedPaths, lanAccess } from './scripts/lan-access.plugin.ts';
import { languages } from './scripts/languages.ts';
import { generatedAssets } from './scripts/generated-assets.plugin.ts';
import { atlas } from './scripts/lib/generated-assets/atlas.ts';
import { looseSounds, soundPack } from './scripts/lib/generated-assets/audio.ts';
import { uiFonts } from './scripts/lib/generated-assets/original.ts';
import { publishLicenses } from './scripts/licenses.plugin.ts';
import { PIXEL_LANGUAGES, pixelFontGenerators } from './scripts/lib/pixel-font/generator.ts';
import { uiTestsUnavailable } from './scripts/lib/ui-test-engines.ts';
import { sizeName, type Viewport, VIEWPORTS } from './src/ui/testing/viewports.ts';

// 只有跑测试时才需要知道界面测试能不能跑；开发服务器和打包不载入那两个引擎。
const uiSkipped = process.env['VITEST'] !== undefined ? await uiTestsUnavailable() : null;
// Vitest 给每个项目再读一遍这份配置，用环境变量记下已经打印过。
if (uiSkipped !== null && process.env['UI_TESTS_SKIP_SHOWN'] === undefined) {
  process.env['UI_TESTS_SKIP_SHOWN'] = '1';
  console.warn(uiSkipped);
}

// Vitest 把不带路径的环境名当成 vitest-environment-<名字>，这两个包自带的环境要给文件路径。
// 只在引擎装得上时调用。
const environmentFile = (name: string) => fileURLToPath(import.meta.resolve(name));

// 在模拟的页面里跑的两组界面测试，做法见 docs/conventions/ui-testing.md。
const uiProject = (name: string, engine: 'ui' | 'font', include: string[], size?: Viewport) => ({
  extends: true as const,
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
        }),
  },
});

const uiProjects = () => [
  uiProject('ui', 'ui', ['src/**/*.ui.test.tsx']),
  // 查字的单个测试在最小的手机屏幕上跑。
  uiProject('font', 'font', ['src/**/*.font.test.tsx'], VIEWPORTS[0]),
  // 扫全部页面和窗口。每种屏幕一个项目，它们同时跑。
  ...VIEWPORTS.flatMap((size) => [
    uiProject(`layout ${sizeName(size)}`, 'ui', ['src/ui/testing/layout.sweep.tsx'], size),
    uiProject(`text ${sizeName(size)}`, 'font', ['src/ui/testing/text.sweep.tsx'], size),
  ]),
];

export default defineConfig({
  // 界面用 Solid 2 写，代码里嵌的页面结构由这个插件在构建时转换。
  // generatedAssets 由版本库里的源素材生成产物，开发服务器和打包都用；fullReload 让一部分改动整页刷新。
  // languages 把每种语言的词条打成单独的 JSON；publishLicenses 提供和打包许可文本。
  // lanAccess 让局域网里的设备能用 https 打开开发服务器和预览服务器。
  plugins: [
    solid(),
    languages(fileURLToPath(new URL('.', import.meta.url))),
    fullReload(),
    lanAccess(fileURLToPath(new URL('.', import.meta.url))),
    publishLicenses(fileURLToPath(new URL('.', import.meta.url))),
    generatedAssets([
      atlas(),
      uiFonts(),
      soundPack(),
      looseSounds(),
      ...PIXEL_LANGUAGES.flatMap((language) => pixelFontGenerators(language)),
    ]),
  ],
  resolve: {
    // 六个部分的导入别名，和 tsconfig.json 的 compilerOptions.paths 保持一致。
    alias: {
      '@logic': fileURLToPath(new URL('./src/logic', import.meta.url)),
      '@render': fileURLToPath(new URL('./src/render', import.meta.url)),
      '@ui': fileURLToPath(new URL('./src/ui', import.meta.url)),
      '@platform': fileURLToPath(new URL('./src/platform', import.meta.url)),
      '@content': fileURLToPath(new URL('./src/content', import.meta.url)),
      '@shared': fileURLToPath(new URL('./src/shared', import.meta.url)),
    },
  },
  server: {
    host: '127.0.0.1',
    port: 5173,
    // 覆盖率报告是 pnpm run coverage 生成的网页，重新生成时不该让开发中的页面跟着刷新。
    watch: { ignored: ['**/coverage/**'] },
    // 局域网里的设备也能打开开发服务器，不进版本库的文件不给它读。
    fs: { deny: deniedPaths(fileURLToPath(new URL('.', import.meta.url))) },
  },
  build: {
    // 产物只保留 ES2024 及以后的语法，更老的语法不再转译。
    target: 'es2024',
  },
  test: {
    projects: [
      {
        // 测试默认在 Node 里跑，不开浏览器环境。
        extends: true,
        test: {
          name: 'node',
          environment: 'node',
          include: ['src/**/*.test.ts', 'scripts/**/*.test.ts'],
        },
      },
      ...(uiSkipped === null ? uiProjects() : []),
    ],
    // 每个测试文件用自己的一份模块。规则代码把一局的状态放在类的静态字段里，
    // 几个测试文件共用一份模块时，前一个文件改过的状态会带到后一个。这也是默认值，写出来是为了不让人关掉。
    isolate: true,
    // 每个用例、每个钩子最多 30 秒。scripts 下的测试常要启动 Node 子进程跑真实脚本，
    // 机器忙时会超过默认的 5 秒和 10 秒。判定靠的是断言，放宽上限不会让检查变松。
    testTimeout: 30_000,
    hookTimeout: 30_000,
    // 只在 pnpm run coverage 时统计，pnpm test 不受影响。不设最低线。
    coverage: {
      provider: 'v8',
      // 写了 include，没有被任何测试载入的文件也会按 0% 列出来。
      include: ['src/**/*.{ts,tsx}'],
      exclude: [
        'src/**/*.test.{ts,tsx}',
        'src/logic/testing/**',
        'src/ui/testing/**',
        // 下面这些文件只声明类型，没有可以执行的代码。
        'src/**/*.d.ts',
        'src/logic/Bundlable.ts',
        'src/logic/GameEvent.ts',
        'src/render/scenes/DungeonView.ts',
        'src/shared/Callback.ts',
        'src/ui/pages/pages.ts',
      ],
      reporter: ['text-summary', 'html'],
      reportsDirectory: 'coverage',
    },
  },
});
