// 开发服务器和预览服务器：页面目录的重定向、不存在的路径。

import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  createServer,
  type InlineConfig,
  preview,
  type PreviewServer,
  type ViteDevServer,
} from 'vite';
import { afterAll, beforeAll, describe, expect, test } from 'vitest';
import { pages } from './pages.plugin.ts';

const root = mkdtempSync(join(tmpdir(), 'pd-pages-'));
let dev: ViteDevServer;
let built: PreviewServer;

beforeAll(async () => {
  for (const directory of ['', 'original', 'dist', 'dist/original']) {
    mkdirSync(join(root, directory), { recursive: true });
    writeFileSync(join(root, directory, 'index.html'), `<p>page:${directory}</p>`);
  }
  const shared: InlineConfig = {
    root,
    base: './',
    appType: 'mpa',
    configFile: false,
    logLevel: 'silent',
    plugins: [pages()],
  };
  dev = await createServer({ ...shared, server: { port: 0, host: '127.0.0.1' } });
  await dev.listen();
  built = await preview({ ...shared, preview: { port: 0, host: '127.0.0.1' } });
});

afterAll(async () => {
  await dev.close();
  await built.close();
  rmSync(root, { recursive: true, force: true });
});

function originOf(server: ViteDevServer['httpServer'] | PreviewServer['httpServer']): string {
  const address = server?.address();
  if (typeof address !== 'object' || address === null) {
    throw new Error('服务器没有监听到端口。');
  }
  return `http://127.0.0.1:${address.port}`;
}

describe.each([
  ['开发服务器', () => originOf(dev.httpServer)],
  ['预览服务器', () => originOf(built.httpServer)],
])('%s', (_name, origin) => {
  const get = (path: string) => fetch(`${origin()}${path}`, { redirect: 'manual' });

  test('不带斜杠的页面目录转到带斜杠的地址，保留查询串', async () => {
    const response = await get('/original?lang=de');
    expect(response.status).toBe(302);
    expect(response.headers.get('Location')).toBe('original/?lang=de');
    expect((await get('/original/')).status).toBe(200);
  });

  test('不存在的路径是 404', async () => {
    for (const path of ['/nothing', '/nothing/', '/original/nothing']) {
      expect((await get(path)).status, path).toBe(404);
    }
  });
});
