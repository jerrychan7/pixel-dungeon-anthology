import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build, createLogger, createServer, type ViteDevServer } from 'vite';
import { afterAll, beforeAll, expect, test, vi } from 'vitest';
import { fontPng } from './lib/bitmap-font/test-png.ts';
import { originalAssets } from './original-assets.ts';

let root: string;
let server: ViteDevServer;
let origin: string;

beforeAll(async () => {
  root = await mkdtemp(join(tmpdir(), 'original-assets-'));
  await writeFile(join(root, 'items.png'), 'png');
  await writeFile(join(root, 'index.html'), '<p>首页</p>');
  await writeFile(join(root, 'font1x.png'), fontPng(8));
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
  expect(response.headers.get('Cache-Control')).toBe('max-age=86400');
  await expect(response.text()).resolves.toBe('png');
});

test('字体由同名的图现场生成，图变了重新生成', async () => {
  const get = async () => {
    const response = await fetch(`${origin}/sub/original-assets/font1x.woff2`);
    expect(response.status).toBe(200);
    expect(response.headers.get('Content-Type')).toBe('font/woff2');
    expect(response.headers.get('Cache-Control')).toBe('no-cache');
    return Buffer.from(await response.arrayBuffer());
  };
  const first = await get();
  expect(first.toString('latin1', 0, 4)).toBe('wOF2');
  await expect(get()).resolves.toEqual(first);

  await writeFile(join(root, 'font1x.png'), fontPng(8, 100));
  await expect(get()).resolves.not.toEqual(first);
});

test('字体图损坏时报错，换成完好的图以后能生成', async () => {
  const png = fontPng(12);
  const get = () => fetch(`${origin}/sub/original-assets/font15x.woff2`);

  // 空文件、只有文件头、像素数据截断。同一张坏图请求两次，第二次不能拿到缓存的结果。
  for (const length of [0, 8, 33, 60]) {
    await writeFile(join(root, 'font15x.png'), png.subarray(0, length));
    expect((await get()).status).toBe(500);
    expect((await get()).status).toBe(500);
  }

  await writeFile(join(root, 'font15x.png'), png);
  const response = await get();
  expect(response.status).toBe(200);
  expect(Buffer.from(await response.arrayBuffer()).toString('latin1', 0, 4)).toBe('wOF2');
  await rm(join(root, 'font15x.png'));
});

test('没有字体图，或者名字不是字体图时返回 404', async () => {
  for (const name of ['font2x.woff2', 'items.woff2']) {
    const response = await fetch(`${origin}/sub/original-assets/${name}`);
    expect(response.status).toBe(404);
  }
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
