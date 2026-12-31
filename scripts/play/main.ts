// pnpm run play：在命令行里玩游戏。全新编写。
// 这个文件由 node 直接执行，只负责用 vite 的 ssrLoadModule 载入 session.ts（它要用 @logic 这类别名），
// 再把命令行参数交给它。参数解析、复现文件的读写都在 session.ts 里。

import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

type Run = typeof import('./session.ts').run;

function isSession(loaded: object): loaded is { readonly run: Run } {
  return 'run' in loaded && typeof loaded.run === 'function';
}

const root = fileURLToPath(new URL('../..', import.meta.url));
// 不读 vite.config.ts：它会带上打包插件和测试配置，这里只要别名和 TypeScript 转换。
const server = await createServer({
  configFile: false,
  root,
  logLevel: 'error',
  appType: 'custom',
  resolve: {
    alias: Object.fromEntries(
      ['logic', 'agent', 'platform', 'content', 'shared'].map((name) => [
        `@${name}`,
        `${root}src/${name}`,
      ]),
    ),
  },
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
  optimizeDeps: { noDiscovery: true, include: [] },
});
try {
  const loaded = await server.ssrLoadModule('/scripts/play/session.ts');
  if (!isSession(loaded)) {
    throw new Error('scripts/play/session.ts 没有导出 run。');
  }
  // pnpm 把工作目录换成了项目根目录，相对路径要按使用者敲命令的目录算。
  const result = await loaded.run(process.argv.slice(2), process.env.INIT_CWD ?? process.cwd());
  process.stdout.write(result.out);
  process.stderr.write(result.err);
  process.exitCode = result.code;
} finally {
  await server.close();
}
