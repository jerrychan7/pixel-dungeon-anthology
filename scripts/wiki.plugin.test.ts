// 开发服务器按请求生成 wiki；打包后的页面里的地址换成带内容哈希的。生成全部页面由打包那一步跑，
// 产物由 wiki/built.ts 查。

import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { request } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer, preview, type PreviewServer, type ViteDevServer } from 'vite';
import { afterAll, beforeAll, describe, expect, test, vi } from 'vitest';
import { generatedAssets } from './generated-assets.plugin.ts';
import { atlas } from './lib/generated-assets/atlas.ts';
import { wiki } from './wiki.plugin.ts';
import { spriteAtlas } from './wiki/atlas.ts';
import { renameAssets, renameStyle } from './wiki/output.ts';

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
    plugins: [generatedAssets([atlas()]), wiki()],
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
      ['assets/wiki-icons.svg', 'image/svg+xml'],
      ['assets/wiki-head.js', 'text/javascript'],
      ['assets/wiki-search-ja.json', 'application/json'],
      ['assets/wiki-shell-ja.js', 'text/javascript'],
      ['fonts/wiki-title-ja.woff2', 'font/woff2'],
      ['fonts/wiki-title-en.woff2', 'font/woff2'],
    ] as const;
    for (const [path, type] of files) {
      const response = await get(path);
      expect([path, response.status]).toEqual([path, 200]);
      expect(response.type).toContain(type);
    }
  });

  test('页面里的图用游戏的那张大图，不另给一份原版图片', { timeout: 120_000 }, async () => {
    const { atlas: built } = await spriteAtlas(root);
    const page = await get('wiki/original/potions/');
    expect(page.body).not.toContain('url(');
    // 开发服务器的样式表里要有页面画过的每种图块，不管先请求哪个。
    const css = (await get('assets/wiki-style.css')).body;
    const urls = new Set(
      [...css.matchAll(/background-image:url\(([^)]*)\)!important/g)].map((match) => match[1]),
    );
    expect(urls).toEqual(new Set([`../${built.path}`]));
    const names = [...page.body.matchAll(/class="sprite ([a-z0-9-]+)/g)].map((match) => match[1]);
    expect(names.length).toBeGreaterThan(0);
    expect(names.filter((name) => !css.includes(`.${name}{`))).toEqual([]);
    const image = await get(built.path);
    expect([image.status, image.type]).toEqual([200, 'image/webp']);
    expect((await get('assets/wiki-items.png')).status).toBe(404);
  });

  test('目录页有，不带斜杠的地址转到带斜杠的，没有的页面是 404', { timeout: 120_000 }, async () => {
    expect((await get('wiki/zh-Hans/')).status).toBe(200);
    for (const path of ['wiki', 'wiki/original', 'wiki/original/ja/potions']) {
      expect([path, (await get(path)).status]).toEqual([path, 302]);
    }
    for (const path of ['wiki/original/nothing/', 'wiki/original/ja/nothing/']) {
      expect([path, (await get(path)).status]).toEqual([path, 404]);
    }
  });
});

test('原版图片改了，打开着的页面要刷新；full-reload.ts 已经管的文件不重复发', () => {
  const send = vi.spyOn(server.hot, 'send');
  const changed = (file: string): unknown[] => {
    send.mockClear();
    server.watcher.emit('all', 'change', join(root, file));
    return send.mock.calls;
  };
  expect(changed('assets/original/pixel-dungeon/rat.png')).toEqual([[{ type: 'full-reload' }]]);
  expect(changed('src/wiki/mechanics/hunger/en.md')).toEqual([[{ type: 'full-reload' }]]);
  expect(changed('src/logic/items/Item.ts')).toEqual([]);
  expect(changed('docs/licenses.md')).toEqual([]);
  send.mockRestore();
});

test('样式表里的地址带不带引号都换成带哈希的名字', () => {
  const names = new Map([
    ['assets/wiki-chrome.css', 'assets/wiki-chrome.0123456789.css'],
    ['fonts/wiki-title-en.woff2', 'fonts/wiki-title-en.0123456789.woff2'],
  ]);
  const css = `a{b:url(wiki-chrome.css);c:url('wiki-chrome.css');d:url("../fonts/wiki-title-en.woff2")}`;
  expect(renameStyle(css, names)).toBe(
    `a{b:url(wiki-chrome.0123456789.css);c:url('wiki-chrome.0123456789.css');d:url("../fonts/wiki-title-en.0123456789.woff2")}`,
  );
});

// fetch 发出以前会把 .. 规整掉，这里要把地址原样发出去。
function raw(port: number, path: string): Promise<{ status: number; body: string }> {
  return new Promise((done, failed) => {
    request({ host: '127.0.0.1', port, path }, (response) => {
      let body = '';
      response.setEncoding('utf8');
      response.on('data', (chunk: string) => {
        body += chunk;
      });
      response.on('end', () => {
        done({ status: response.statusCode ?? 0, body });
      });
    })
      .on('error', failed)
      .end();
  });
}

function portOf(address: unknown): number {
  if (typeof address !== 'object' || address === null || !('port' in address)) {
    throw new Error('服务器没有监听到端口。');
  }
  return Number(address.port);
}

// 这些地址想读到项目根目录的 package.json 或本机的别的文件。
const OUTSIDE = [
  '/assets/wiki-../../../package.json',
  '/assets/wiki-..%2F..%2F..%2Fpackage.json',
  '/assets/wiki-%2e%2e/%2e%2e/%2e%2e/package.json',
  '/assets/wiki-%252e%252e/package.json',
  '/assets/wiki-..\\..\\..\\package.json',
  '/assets/wiki-..%5C..%5C..%5Cpackage.json',
  '/assets/wiki-/etc/passwd',
  '/assets/wiki-%2Fetc%2Fpasswd',
  '/assets/wiki-../pixel-dungeon/items.png',
  '/assets/wiki-../../../node_modules/vite/package.json',
  '/assets/wiki-',
  '/assets/wiki-..',
  '/assets/wiki-items.png%00.json',
  '/assets/wiki-search-../../../package.json',
  '/fonts/wiki-../../package.json',
  '/fonts/wiki-title-../../../package.json',
  '/wiki/../package.json',
  '/wiki/original/../../package.json',
  '/wiki/%2e%2e/package.json',
];

test('开发服务器不读地址里写的磁盘路径', { timeout: 120_000 }, async () => {
  const port = portOf(server.httpServer?.address());
  expect((await raw(port, '/assets/wiki-style.css')).status).toBe(200);
  for (const path of OUTSIDE) {
    const { status, body } = await raw(port, path);
    // wiki/.. 这类地址由 Vite 自己的处理接手时也不能给出文件。
    expect([path, body.includes('"devDependencies"'), body.includes('root:')]).toEqual([
      path,
      false,
      false,
    ]);
    if (path.startsWith('/assets/wiki-') || path.startsWith('/fonts/wiki-')) {
      expect([path, status]).toEqual([path, 404]);
    }
  }
});

test('预览服务器只给页面清单里的目录补斜杠，不按地址去查磁盘', async () => {
  const directory = mkdtempSync(join(tmpdir(), 'pd-wiki-preview-'));
  let built: PreviewServer | undefined;
  try {
    for (const name of ['dist/wiki/original', 'outside']) {
      mkdirSync(join(directory, name), { recursive: true });
      writeFileSync(join(directory, name, 'index.html'), name);
    }
    built = await preview({
      root: directory,
      base: './',
      appType: 'mpa',
      configFile: false,
      logLevel: 'silent',
      plugins: [wiki()],
      preview: { port: 0, host: '127.0.0.1' },
    });
    const port = portOf(built.httpServer.address());
    expect((await raw(port, '/wiki/original')).status).toBe(302);
    for (const path of ['/wiki/../../outside', '/wiki/%2e%2e/%2e%2e/outside']) {
      expect([path, (await raw(port, path)).status]).not.toEqual([path, 302]);
    }
  } finally {
    await built?.close();
    rmSync(directory, { recursive: true, force: true });
  }
});

test('页面里指到的文件换成带哈希的名字，没生成的文件要报', () => {
  const names = new Map([['assets/wiki-style.css', 'assets/wiki-style.0123456789.css']]);
  expect(renameAssets('href="../../assets/wiki-style.css"', names)).toBe(
    'href="../../assets/wiki-style.0123456789.css"',
  );
  expect(() => renameAssets('href="assets/wiki-none.css"', names)).toThrow('wiki-none.css');
});
