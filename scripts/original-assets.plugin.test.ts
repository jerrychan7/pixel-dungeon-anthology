import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build, createLogger, createServer, type ViteDevServer } from 'vite';
import { afterAll, beforeAll, expect, test, vi } from 'vitest';
import { originalAssets } from './original-assets.ts';

let root: string;
let server: ViteDevServer;
let origin: string;

beforeAll(async () => {
  root = await mkdtemp(join(tmpdir(), 'original-assets-'));
  await writeFile(join(root, 'items.png'), 'png');
  await writeFile(join(root, 'index.html'), '<p>首页</p>');
  server = await createServer({
    configFile: false,
    root,
    base: '/sub/',
    logLevel: 'silent',
    server: { host: '127.0.0.1', port: 0 },
    plugins: [originalAssets(root)],
  });
  await server.listen();
  const address = server.httpServer?.address();
  if (typeof address !== 'object' || address === null) {
    throw new Error('开发服务器没有地址。');
  }
  origin = `http://127.0.0.1:${address.port}`;
});

afterAll(async () => {
  await server.close();
  await rm(root, { recursive: true, force: true });
});

test('按部署的根路径提供素材', async () => {
  const response = await fetch(`${origin}/sub/original-assets/items.png`);

  expect(response.status).toBe(200);
  expect(response.headers.get('Content-Type')).toBe('image/png');
  await expect(response.text()).resolves.toBe('png');
});

test('缺文件返回 404，不退回首页', async () => {
  const response = await fetch(`${origin}/sub/original-assets/nothing.png`);

  expect(response.status).toBe(404);
});

test('打包时警告产物里没有素材', async () => {
  const logger = createLogger('silent');
  const warn = vi.spyOn(logger, 'warn');

  await build({
    configFile: false,
    root,
    customLogger: logger,
    plugins: [originalAssets(root)],
    build: { write: false },
  });

  expect(warn.mock.calls.map(([message]) => message).join('\n')).toContain('产物里没有原版');
});
