import { mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build, createServer, type ViteDevServer } from 'vite';
import { afterAll, beforeAll, expect, test, vi } from 'vitest';
import { generatedAssets } from './generated-assets.plugin.ts';
import type { AssetGenerator } from './lib/generated-assets/cache.ts';

let root: string;
let source: string;
let server: ViteDevServer;
let origin: string;

const generate = vi.fn<AssetGenerator['generate']>(async () => {
  const text = await readFile(source, 'utf8');
  if (text === '坏的') {
    throw new Error('生成不了');
  }
  return new Map([['original-assets/out.json', Buffer.from(text)]]);
});

const generator: AssetGenerator = {
  name: 'fake',
  owns: (path) => path === 'original-assets/out.json' || path.startsWith('fonts/'),
  inputs: () => [source],
  generate,
};

beforeAll(async () => {
  root = await mkdtemp(join(tmpdir(), 'generated-assets-'));
  source = join(root, 'source.txt');
  await writeFile(source, 'first');
  await writeFile(join(root, 'index.html'), '<p>首页</p>');
  server = await createServer({
    configFile: false,
    root,
    base: '/sub/',
    logLevel: 'silent',
    server: { host: '127.0.0.1', port: 0 },
    plugins: [generatedAssets([generator])],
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

const get = (path: string) => fetch(`${origin}/sub/${path}`);
const text = async () => (await get('original-assets/out.json?v=1')).text();

test('按部署的根路径提供产物，同时来的请求只生成一次', async () => {
  const [a, b] = await Promise.all([
    get('original-assets/out.json'),
    get('original-assets/out.json'),
  ]);

  expect(a.headers.get('Content-Type')).toBe('application/json');
  expect(a.headers.get('Cache-Control')).toBe('no-cache');
  await expect(a.text()).resolves.toBe('first');
  await expect(b.text()).resolves.toBe('first');
  expect(generate).toHaveBeenCalledOnce();
});

test('源文件变了重新生成；生成失败时报错，修好以后能生成', async () => {
  await writeFile(source, '坏的');
  expect((await get('original-assets/out.json')).status).toBe(500);
  expect((await get('original-assets/out.json')).status).toBe(500);

  await writeFile(source, 'second');
  await expect(text()).resolves.toBe('second');
});

test('磁盘缓存只留当前这一份', async () => {
  await writeFile(source, 'third');
  await expect(text()).resolves.toBe('third');

  const kept = await readdir(join(root, 'node_modules/.cache/generated-assets/fake'));
  expect(kept).toHaveLength(1);
});

test.each(['original-assets/nothing.png', 'fonts/nothing.woff2'])(
  '没有的文件返回 404，不退回首页：%s',
  async (path) => {
    expect((await get(path)).status).toBe(404);
  },
);

test('打包时产物写进输出目录；源文件没变时用磁盘缓存', async () => {
  await writeFile(source, 'packed');
  const pack = async () => {
    const outDir = await mkdtemp(join(root, 'dist-'));
    await build({
      configFile: false,
      root,
      logLevel: 'silent',
      plugins: [generatedAssets([generator])],
      build: { outDir, emptyOutDir: true },
    });
    return readFile(join(outDir, 'original-assets/out.json'), 'utf8');
  };
  generate.mockClear();

  await expect(pack()).resolves.toBe('packed');
  await expect(pack()).resolves.toBe('packed');

  expect(generate).toHaveBeenCalledOnce();
});
