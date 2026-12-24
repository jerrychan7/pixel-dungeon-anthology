// 开发服务器按请求生成 wiki；打包后的页面里的地址换成带内容哈希的。生成全部页面由打包那一步跑，
// 产物由 wiki/built.ts 查。

import { fileURLToPath } from 'node:url';
import { createServer, type ViteDevServer } from 'vite';
import { afterAll, beforeAll, describe, expect, test } from 'vitest';
import { wiki } from './wiki.plugin.ts';
import { renameAssets } from './wiki/output.ts';

const root = fileURLToPath(new URL('..', import.meta.url)).replace(/[/\\]$/, '');
let server: ViteDevServer;
let origin = '';

beforeAll(async () => {
  server = await createServer({
    root,
    base: './',
    appType: 'mpa',
    configFile: false,
    logLevel: 'silent',
    plugins: [wiki()],
    server: { port: 0, host: '127.0.0.1', watch: null },
    optimizeDeps: { noDiscovery: true },
  });
  await server.listen();
  const address = server.httpServer?.address();
  if (typeof address !== 'object' || address === null) {
    throw new Error('服务器没有监听到端口。');
  }
  origin = `http://127.0.0.1:${address.port}`;
});

afterAll(async () => {
  await server.close();
});

async function get(path: string): Promise<{ status: number; type: string; body: string }> {
  const response = await fetch(`${origin}/${path}`, { redirect: 'manual' });
  return {
    status: response.status,
    type: response.headers.get('content-type') ?? '',
    body: await response.text(),
  };
}

describe('开发服务器', () => {
  test('页面按请求生成，带 Vite 的客户端，改了源文件能自己刷新', { timeout: 120_000 }, async () => {
    const page = await get('wiki/original/ja/potions/');
    expect(page.status).toBe(200);
    expect(page.body).toContain('<html lang="ja"');
    expect(page.body).toContain('src="/@vite/client"');
    expect(page.body).toContain('href="../../../../assets/wiki-style.css"');
  });

  test('页面要的样式、脚本、搜索数据、图片和标题字体都取得到', { timeout: 120_000 }, async () => {
    const files = [
      ['assets/wiki-style.css', 'text/css'],
      ['assets/wiki-client.js', 'text/javascript'],
      ['assets/wiki-search-ja.json', 'application/json'],
      ['assets/wiki-items.png', 'image/png'],
      ['fonts/wiki-title-ja.woff2', 'font/woff2'],
      ['fonts/wiki-title-en.woff2', 'font/woff2'],
    ] as const;
    for (const [path, type] of files) {
      const response = await get(path);
      expect([path, response.status]).toEqual([path, 200]);
      expect(response.type).toContain(type);
    }
  });

  test('目录页有，不带斜杠的地址转到带斜杠的，没有的页面是 404', async () => {
    expect((await get('wiki/zh-Hans/')).status).toBe(200);
    for (const path of ['wiki', 'wiki/original', 'wiki/original/ja/potions']) {
      expect([path, (await get(path)).status]).toEqual([path, 302]);
    }
    for (const path of ['wiki/original/nothing/', 'wiki/original/ja/mechanics/hunger/']) {
      expect([path, (await get(path)).status]).toEqual([path, 404]);
    }
  });
});

test('页面里指到的文件换成带哈希的名字，没生成的文件要报', () => {
  const names = new Map([['assets/wiki-items.png', 'assets/wiki-items.0123456789.png']]);
  expect(renameAssets('url(../../assets/wiki-items.png)', names)).toBe(
    'url(../../assets/wiki-items.0123456789.png)',
  );
  expect(() => renameAssets('href="assets/wiki-none.css"', names)).toThrow('wiki-none.css');
});
