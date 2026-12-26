// 在浏览器里查 wiki 页面的测试用的服务器和页面。页面用存下的取数结果生成，不需要打包。只给测试用。

import { readFileSync } from 'node:fs';
import { createServer, type ServerResponse } from 'node:http';
import { stripTypeScriptTypes } from 'node:module';
import { fileURLToPath } from 'node:url';
import type { Browser, BrowserContext, Page } from 'playwright';
import type { LanguageCode } from '../../src/shared/languages.ts';
import { generateSite, type Site } from '../../src/wiki/core/site.ts';
import { storedCollect, TEST_ATLAS } from '../../src/wiki/core/testing.ts';
import { wikiLanguages } from './load.ts';
import { minify } from './minify.ts';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));

export function send(response: ServerResponse, type: string, body: string): void {
  response.writeHead(200, {
    'Content-Type': `${type}; charset=utf-8`,
    'Cache-Control': 'no-store',
  });
  response.end(body);
}

/** wiki-client.js 引入的别的脚本。 */
const MODULES = ['assets/search.js', 'assets/languages.js', 'assets/language-names.js'];

// 浏览器脚本只去掉类型就能运行，引用本目录文件的地方补上扩展名。
function script(name: string): string {
  const source = readFileSync(`${ROOT}src/wiki/layout/${name}.ts`, 'utf8');
  return stripTypeScriptTypes(source).replaceAll(/from '(\.\/[\w-]+)'/g, "from '$1.js'");
}

function contentType(path: string): string {
  if (path.endsWith('.css')) return 'text/css';
  if (path.endsWith('.svg')) return 'image/svg+xml';
  return path.endsWith('.js') ? 'text/javascript' : 'application/json';
}

export interface WikiServer {
  readonly site: Site;
  /** 部署根的网址，以 / 结尾。 */
  readonly base: string;
  readonly port: number;
  close(): void;
}

export interface ServerOptions {
  /** 只生成用得到的分类，慢的机器上也快。 */
  readonly categories: readonly string[];
  readonly languages?: readonly LanguageCode[];
  /** 先交给它。返回 true 表示已经答复。html 是这个地址的页面，没有时是 undefined。 */
  readonly special?: (path: string, html: string | undefined, response: ServerResponse) => boolean;
}

export async function serveWiki(options: ServerOptions): Promise<WikiServer> {
  const site = generateSite({
    languages: await wikiLanguages(ROOT.slice(0, -1), options.languages ?? ['en', 'zh-Hans']),
    siteUrl: 'https://example.test/',
    atlas: TEST_ATLAS,
    categories: options.categories,
    collect: storedCollect,
  });
  // 和打包一样省掉可省的结束标签和引号，浏览器测试查的是发布的样子。
  const pages = new Map(site.pages.map(({ path, html }) => [path, minify(html)]));
  const server = createServer((request, response) => {
    const path = decodeURIComponent(new URL(request.url ?? '/', 'http://x').pathname).slice(1);
    const html = pages.get(`${path}index.html`);
    if (options.special?.(path, html, response) === true) {
      return;
    }
    if (html !== undefined) {
      send(response, 'text/html', html);
    } else if (path === 'assets/wiki-client.js') {
      send(response, 'text/javascript', script('client'));
    } else if (MODULES.includes(path)) {
      send(response, 'text/javascript', script(path.slice('assets/'.length, -'.js'.length)));
    } else if (site.files.has(path)) {
      send(response, contentType(path), site.files.get(path) ?? '');
    } else {
      response.writeHead(204).end();
    }
  });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();
  if (address === null || typeof address === 'string') throw new Error('服务器没有端口。');
  return {
    site,
    base: `http://127.0.0.1:${address.port}/`,
    port: address.port,
    close() {
      server.closeAllConnections();
      server.close();
    },
  };
}

export interface PageOptions {
  readonly javaScript?: boolean;
  /** 读者禁止网站存数据：访问 localStorage 抛错。 */
  readonly blocked?: boolean;
  /** 没有 Navigation API 的浏览器。 */
  readonly noNavigation?: boolean;
  readonly width?: number;
}

/** 在新的浏览器环境里开一页。页面抛错时测试失败。环境放进 contexts，由测试关掉。 */
export async function openPage(
  browser: Browser | undefined,
  contexts: BrowserContext[],
  options: PageOptions = {},
): Promise<Page> {
  if (browser === undefined) throw new Error('浏览器没有启动。');
  const context = await browser.newContext({
    javaScriptEnabled: options.javaScript !== false,
    viewport: { width: options.width ?? 390, height: 844 },
  });
  contexts.push(context);
  if (options.blocked === true) {
    await context.addInitScript(() => {
      Object.defineProperty(window, 'localStorage', {
        get() {
          throw new DOMException('blocked', 'SecurityError');
        },
      });
    });
  }
  if (options.noNavigation === true) {
    await context.addInitScript(() => {
      Object.defineProperty(window, 'navigation', { value: undefined });
    });
  }
  context.on('page', (page) => {
    page.setDefaultTimeout(30_000);
    page.on('pageerror', (error) => {
      throw error;
    });
  });
  return context.newPage();
}
