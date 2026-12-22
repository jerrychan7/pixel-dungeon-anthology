import { fileURLToPath } from 'node:url';
import solid from '@solidjs/vite-plugin';
import { defineConfig } from 'vitest/config';
import { fullReload } from './scripts/full-reload.ts';
import { originalAssets } from './scripts/original-assets.ts';

export default defineConfig({
  // 界面用 Solid 2 写，代码里嵌的页面结构由这个插件在构建时转换。
  // originalAssets 在开发服务器上提供原版的图片和声音；fullReload 让一部分改动整页刷新。
  plugins: [
    solid(),
    fullReload(),
    originalAssets(
      fileURLToPath(new URL('./pd.ignore/original/pixel-dungeon/assets', import.meta.url)),
    ),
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
  },
  build: {
    // 产物只保留 ES2024 及以后的语法，更老的语法不再转译。
    target: 'es2024',
  },
  test: {
    include: ['src/**/*.test.ts', 'scripts/**/*.test.ts'],
    // 测试在 Node 里跑，不开浏览器环境。以后要测界面，再给对应用例单独指定环境。
    environment: 'node',
    // 每个测试文件用自己的一份模块。规则代码把一局的状态放在类的静态字段里，
    // 几个测试文件共用一份模块时，前一个文件改过的状态会带到后一个。这也是默认值，写出来是为了不让人关掉。
    isolate: true,
    // 每个用例、每个钩子最多 30 秒。scripts 下的测试常要启动 Node 子进程跑真实脚本，
    // 机器忙时会超过默认的 5 秒和 10 秒。判定靠的是断言，放宽上限不会让检查变松。
    testTimeout: 30_000,
    hookTimeout: 30_000,
  },
});
