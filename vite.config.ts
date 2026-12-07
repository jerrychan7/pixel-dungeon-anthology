import solid from '@solidjs/vite-plugin';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  // 界面用 Solid 2 写，代码里嵌的页面结构由这个插件在构建时转换。
  plugins: [solid()],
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
  },
});
