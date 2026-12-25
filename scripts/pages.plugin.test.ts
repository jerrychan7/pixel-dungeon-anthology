// 开发服务器和预览服务器：页面目录的重定向、不存在的路径。打包：首页带进游戏代码时失败。
// 网站地址的占位符在开发服务器和打包产物里都换掉。

import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  build,
  createServer,
  type InlineConfig,
  preview,
  type PreviewServer,
  type ViteDevServer,
} from 'vite';
import { afterAll, beforeAll, describe, expect, test } from 'vitest';
import { SITE_URL } from '../src/shared/project-url.ts';
import { pages } from './pages.plugin.ts';

const root = mkdtempSync(join(tmpdir(), 'pd-pages-'));
let dev: ViteDevServer;
let built: PreviewServer;

beforeAll(async () => {
  for (const directory of ['', 'original', 'dist', 'dist/original']) {
    mkdirSync(join(root, directory), { recursive: true });
    writeFileSync(join(root, directory, 'index.html'), `<p>page:${directory}</p>`);
  }
  mkdirSync(join(root, 'public'));
  writeFileSync(join(root, 'public/404.html'), '<a href="__SITE_URL__">');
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

/** 打包一个两页的小项目。hub 是首页脚本的内容。返回打包结果。 */
async function bundle(hub: string): Promise<unknown> {
  const project = mkdtempSync(join(tmpdir(), 'pd-pages-build-'));
  const files = {
    'index.html': '<script type="module" src="/src/ui/hub.js"></script>',
    'original/index.html': '<script type="module" src="/src/ui/game.js"></script>',
    'src/ui/hub.js': hub,
    'src/ui/game.js':
      "import { roll } from '../logic/roll.js';\nimport '../render/draw.js';\nroll();",
    'src/ui/shared.js': "export { roll as shared } from '../logic/roll.js';",
    'src/logic/roll.js': 'export const roll = () => console.log("roll");',
    'src/render/draw.js': 'console.log("draw");',
  };
  for (const [file, text] of Object.entries(files)) {
    mkdirSync(join(project, file, '..'), { recursive: true });
    writeFileSync(join(project, file), text);
  }
  try {
    return await build({
      root: project,
      configFile: false,
      logLevel: 'silent',
      plugins: [pages()],
      build: {
        write: false,
        rolldownOptions: {
          input: {
            hub: join(project, 'index.html'),
            original: join(project, 'original/index.html'),
          },
        },
      },
    });
  } finally {
    rmSync(project, { recursive: true, force: true });
  }
}

describe('首页不许带游戏代码', () => {
  test('首页不引入时打包成功', async () => {
    await expect(bundle('console.log("hub");')).resolves.toBeDefined();
  });

  test.each([
    ['直接引入', "import '../render/draw.js';", 'src/render/draw.js'],
    ['经别的模块引入', "import { shared } from './shared.js';\nshared();", 'src/logic/roll.js'],
    [
      '用到时才引入',
      "addEventListener('click', () => import('../render/draw.js'));",
      'src/render/draw.js',
    ],
  ])('%s时打包失败，列出模块', async (_how, code, module) => {
    await expect(bundle(code)).rejects.toThrow(`hub: ${module}`);
  });
});

test('开发服务器给出的页面和 404.html 里，网站地址的占位符换掉了', async () => {
  writeFileSync(join(root, 'original/index.html'), '<link rel="canonical" href="__SITE_URL__" />');
  for (const path of ['/original/', '/404.html']) {
    const text = await (await fetch(`${originOf(dev.httpServer)}${path}`)).text();
    expect(text, path).toContain(`href="${SITE_URL}"`);
  }
});

test('打包产物里的页面和 404.html 里，网站地址的占位符换掉了', async () => {
  const project = mkdtempSync(join(tmpdir(), 'pd-pages-site-'));
  mkdirSync(join(project, 'public'));
  writeFileSync(join(project, 'index.html'), '<link rel="canonical" href="__SITE_URL__" />');
  writeFileSync(join(project, 'public/404.html'), '<a href="__SITE_URL__">');
  try {
    await build({ root: project, configFile: false, logLevel: 'silent', plugins: [pages()] });
    for (const file of ['index.html', '404.html']) {
      expect(readFileSync(join(project, 'dist', file), 'utf8'), file).toContain(
        `href="${SITE_URL}"`,
      );
    }
  } finally {
    rmSync(project, { recursive: true, force: true });
  }
});
