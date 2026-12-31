import { fileURLToPath } from 'node:url';
import solid from '@solidjs/vite-plugin';
import { defineConfig } from 'vitest/config';
import { entryFailure } from './scripts/entry-failure.plugin.ts';
import { fullReload } from './scripts/full-reload.ts';
import { deniedPaths, lanAccess } from './scripts/lan-access.plugin.ts';
import { languageIcon } from './scripts/language-icon.plugin.ts';
import { languages } from './scripts/languages.ts';
import { offline } from './scripts/offline.plugin.ts';
import { PAGES, pages } from './scripts/pages.plugin.ts';
import { generatedAssets } from './scripts/generated-assets.plugin.ts';
import { atlas } from './scripts/lib/generated-assets/atlas.ts';
import { looseSounds, soundPack } from './scripts/lib/generated-assets/audio.ts';
import { siteIcons } from './scripts/lib/generated-assets/icons.ts';
import { uiFonts } from './scripts/lib/generated-assets/original.ts';
import { publishLicenses } from './scripts/licenses.plugin.ts';
import { seo } from './scripts/seo.plugin.ts';
import { PIXEL_LANGUAGES, pixelFontGenerators } from './scripts/lib/pixel-font/generator.ts';
import { hubFontGenerators } from './scripts/lib/pixel-font/hub.ts';
import { nameFontGenerators } from './scripts/lib/pixel-font/names.ts';
import { hubPage } from './scripts/hub-page.plugin.ts';
import { wiki } from './scripts/wiki.plugin.ts';
import { wikiLinks } from './scripts/wiki-links.plugin.ts';
import { projectVersion } from './scripts/lib/project-version.ts';
import { testProjects } from './scripts/lib/test-projects.ts';
import { testMaxWorkers } from './scripts/lib/test-workers.ts';
import { unwatchedPaths } from './scripts/unwatched-paths.ts';

const projects = await testProjects();

export default defineConfig({
  // 打包产物里的路径都写成相对的，放在哪个目录下都能用：GitHub Pages 在 /pixel-dungeon-anthology/ 下。
  // 开发服务器和本地预览仍在根路径。页面有几个，列在 scripts/pages.plugin.ts 里：首页在根目录，游戏在 original/。
  // base 为 './' 时，子目录页面里由 Vite 处理的地址按深度改成 ../。代码里要按部署根取文件时用 src/ui/site-root.ts。
  base: './',
  // 界面代码里的版本号，见 scripts/lib/project-version.ts。
  define: {
    PROJECT_VERSION: JSON.stringify(projectVersion(fileURLToPath(new URL('.', import.meta.url)))),
  },
  // 多页面：不存在的路径返回 404。默认值会对它返回首页，缺页面时看不出来。
  appType: 'mpa',
  // 界面用 Solid 2 写，代码里嵌的页面结构由这个插件在构建时转换。
  // generatedAssets 由版本库里的源素材生成产物，开发服务器和打包都用；fullReload 让一部分改动整页刷新。
  // languageIcon 从 espd 的图标图里切出语言按钮的图标；languages 把每种语言的词条打成单独的 JSON；entryFailure 把入口脚本取不到时的话按语言写进游戏页；publishLicenses 提供和打包许可文本。
  // offline 在打包最后生成 service worker（sw.js），断网也能玩靠它。
  // pages 把不带斜杠的页面目录转到带斜杠的地址。hubPage 把两个版本号写进首页。
  // wiki 在打包时生成 wiki/ 下的全部页面，开发服务器按请求生成。wikiLinks 给游戏里指到它的链接提供地址表。
  // seo 在产物写完以后查每一页给搜索引擎看的东西和结构，有问题时打包失败。
  // lanAccess 让局域网里的设备能用 https 打开开发服务器和预览服务器。
  plugins: [
    solid(),
    pages(),
    hubPage(fileURLToPath(new URL('.', import.meta.url))),
    languages(fileURLToPath(new URL('.', import.meta.url))),
    fullReload(),
    entryFailure(fileURLToPath(new URL('.', import.meta.url))),
    languageIcon(),
    lanAccess(fileURLToPath(new URL('.', import.meta.url))),
    publishLicenses(fileURLToPath(new URL('.', import.meta.url))),
    generatedAssets([
      atlas(),
      uiFonts(),
      soundPack(),
      looseSounds(),
      siteIcons(),
      ...PIXEL_LANGUAGES.flatMap((language) => pixelFontGenerators(language)),
      ...nameFontGenerators(),
      ...hubFontGenerators(),
    ]),
    wiki(),
    wikiLinks(),
    offline(),
    // 读写好的全部产物，所以排在最后。
    seo(),
  ],
  resolve: {
    // 各部分的导入别名，和 tsconfig.json 的 compilerOptions.paths 保持一致。
    alias: {
      '@logic': fileURLToPath(new URL('./src/logic', import.meta.url)),
      '@agent': fileURLToPath(new URL('./src/agent', import.meta.url)),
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
    // 别的检出、上游源码和覆盖率报告改了，不该让开发中的页面跟着刷新。
    watch: { ignored: unwatchedPaths(fileURLToPath(new URL('.', import.meta.url))) },
    // 局域网里的设备也能打开开发服务器，不进版本库的文件不给它读。
    fs: { deny: deniedPaths(fileURLToPath(new URL('.', import.meta.url))) },
  },
  build: {
    // 产物只保留 ES2024 及以后的语法，更老的语法不再转译。
    target: 'es2024',
    rolldownOptions: { input: PAGES },
  },
  test: {
    projects,
    // 每个测试文件用自己的一份模块。规则代码把一局的状态放在类的静态字段里，
    // 几个测试文件共用一份模块时，前一个文件改过的状态会带到后一个。这也是默认值，写出来是为了不让人关掉。
    isolate: true,
    // 一次测试同时开几个工作进程，可以用环境变量 PD_TEST_MAX_WORKERS 改。
    // 几个检出同时跑测试的问题由 scripts/test-lock.ts 排队解决。
    maxWorkers: testMaxWorkers(),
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
        'src/agent/testing/**',
        // 下面这些文件只声明类型，没有可以执行的代码。
        'src/**/*.d.ts',
        'src/logic/Bundlable.ts',
        'src/logic/GameEvent.ts',
        'src/render/scenes/DungeonView.ts',
        'src/shared/Callback.ts',
        'src/ui/pages/pages.ts',
      ],
      // text 在终端逐个文件列四项比例和没执行到的行号。maxCols: 0 让行号列不按终端宽度截断；
      // skipFull: false 让四项都是 100% 的文件也列出来（在代理里运行时 Vitest 默认省略它们）。
      reporter: ['text-summary', ['text', { maxCols: 0, skipFull: false }], 'html'],
      reportsDirectory: 'coverage',
    },
  },
});
