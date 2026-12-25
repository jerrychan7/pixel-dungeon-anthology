// 看打包出来的 JS 由哪些模块组成、各占多大。新写的。
// 用法：pnpm run analyze，完成后打开报告；pnpm run analyze --no-open 只生成报告。
//
// 按平时的配置另外打包一次，只多加一个统计插件。产物和报告都放在 bundle-report.ignore/，
// 不动 dist/，平时的 pnpm run build 也不载入这个插件。
// 报告里的大小用来比较模块之间谁大：它是最小化以前的，gzip 也是每个模块单独压缩的，加起来都比发布的文件大。
// 发布的文件有多大，看打包时的输出。

import { join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { visualizer } from 'rollup-plugin-visualizer';
import { build } from 'vite';

const root = resolve(import.meta.dirname, '..');
const directory = join(root, 'bundle-report.ignore');
const report = join(directory, 'index.html');
const { values: options } = parseArgs({ options: { 'no-open': { type: 'boolean' } } });

await build({
  root,
  build: { outDir: join(directory, 'dist'), emptyOutDir: true },
  plugins: [
    visualizer({
      filename: report,
      title: '打包体积',
      projectRoot: root,
      gzipSize: true,
      open: options['no-open'] !== true,
    }),
  ],
});
console.log(`报告：${report}`);
