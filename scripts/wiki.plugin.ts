// vite 插件：打包时生成 wiki 的全部页面和它们的文件，开发服务器按请求现场生成一页。新写的。
// 页面不经打包工具处理，只有浏览器脚本是一个打包入口，所以这些页面不依赖游戏的脚本、声音和词条。
// 地址和文件名见 docs/architecture/wiki.md。

import { readdirSync, readFileSync } from 'node:fs';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { join, relative } from 'node:path';
import type { Plugin, ViteDevServer } from 'vite';
import { LANGUAGE_CODES } from '../src/shared/languages.ts';
import { SITE_URL } from '../src/shared/project-url.ts';
import { routes } from '../src/wiki/core/pages.ts';
import type { SiteBuilder } from '../src/wiki/core/site.ts';
import { needsFullReload } from './full-reload.ts';
import { slashRedirect } from './pages.plugin.ts';
import { spriteAtlas } from './wiki/atlas.ts';
import { buildHeadingFont } from './wiki/fonts.ts';
import { loadSite, type SiteModule, wikiLanguages } from './wiki/load.ts';
import { wikiOutput } from './wiki/output.ts';

/** 浏览器脚本的入口名，产物是 assets/wiki-client-哈希.js。 */
export const CLIENT_CHUNK = 'wiki-client';

/** 改了这些目录里的文件，生成出的页面可能变。 */
const SOURCES = /^(src\/(wiki|logic|content|shared|render|ui)\/|assets\/original\/)/;

const ROUTES = new Map(routes(LANGUAGE_CODES).map((route) => [route.path, route]));

/** 只归 wiki 的地址。 */
const OWN = /^(wiki(\/|$)|assets\/wiki-|fonts\/wiki-)/;

interface Loaded {
  readonly module: SiteModule;
  readonly builder: SiteBuilder;
}

type Body = string | Buffer;

async function load(root: string): Promise<Loaded> {
  const module = await loadSite(root);
  const languages = await wikiLanguages(root);
  const { atlas } = await spriteAtlas(root);
  return { module, builder: module.createSite({ languages, siteUrl: SITE_URL, atlas }) };
}

// 页面里没有 Vite 的客户端时，改了源文件不会自己刷新。
function withClient(html: string, base: string): string {
  return html.replace(
    '</head>',
    `<script type="module" src="${base}@vite/client"></script></head>`,
  );
}

async function headingFont(root: string, loaded: Loaded, file: string): Promise<Body | null> {
  const { module, builder } = loaded;
  const code = LANGUAGE_CODES.find((one) => `fonts/${module.headingFont(one).name}.woff2` === file);
  if (code === undefined) {
    return null;
  }
  const headings = [...ROUTES.values()]
    .filter((route) => route.language === code)
    .flatMap(({ page }) =>
      page === null ? builder.directory(code).headings : (builder.page(page, code)?.headings ?? []),
    );
  return buildHeadingFont(root, module.headingFont(code), headings);
}

// wiki 自己的图。地址里的文件名不能直接拼进路径，只认目录里列得出的文件名。
function ownPicture(root: string, name: string): Buffer | null {
  const directory = join(root, 'src/wiki/interface');
  return name.endsWith('.webp') && readdirSync(directory).includes(name)
    ? readFileSync(join(directory, name))
    : null;
}

/** path 是去掉部署根和查询串的地址；返回内容类型和内容，没有这个文件时返回 null。 */
async function respond(
  server: ViteDevServer,
  loaded: Loaded,
  path: string,
): Promise<{ type: string; body: Body } | null> {
  const { root, base } = server.config;
  const { module, builder } = loaded;
  const route = ROUTES.get(path.replace(/index\.html$/, ''));
  if (route !== undefined) {
    const page =
      route.page === null
        ? builder.directory(route.language)
        : builder.page(route.page, route.language);
    return page === null
      ? null
      : { type: 'text/html; charset=utf-8', body: withClient(page.html, base) };
  }
  if (path === module.STYLESHEET) {
    return { type: 'text/css; charset=utf-8', body: builder.stylesheet() };
  }
  if (path === module.ICONS_FILE) {
    return { type: 'image/svg+xml', body: module.headerIcons() };
  }
  if (path === module.HEAD_SCRIPT) {
    return { type: 'text/javascript', body: module.headScript() };
  }
  if (path === module.CLIENT_SCRIPT) {
    const result = await server.transformRequest(`/${module.CLIENT_ENTRY}`);
    return result === null ? null : { type: 'text/javascript', body: result.code };
  }
  const search = LANGUAGE_CODES.find((code) => module.searchPath(code) === path);
  if (search !== undefined) {
    return { type: 'application/json', body: builder.search(search) };
  }
  const shell = LANGUAGE_CODES.find((code) => module.shellPath(code) === path);
  if (shell !== undefined) {
    return { type: 'text/javascript; charset=utf-8', body: builder.shell(shell) };
  }
  if (path.startsWith('assets/wiki-')) {
    const picture = ownPicture(root, path.slice('assets/wiki-'.length));
    return picture === null ? null : { type: 'image/webp', body: picture };
  }
  const font = await headingFont(root, loaded, path);
  return font === null ? null : { type: 'font/woff2', body: font };
}

function send(response: ServerResponse, status: number, type: string, body: Body): void {
  response.statusCode = status;
  response.setHeader('Content-Type', type);
  response.setHeader('Cache-Control', 'no-cache');
  response.end(body);
}

async function serve(
  server: ViteDevServer,
  loaded: Promise<Loaded>,
  path: string,
  response: ServerResponse,
): Promise<void> {
  const found = await respond(server, await loaded, path);
  if (found === null) {
    send(response, 404, 'text/plain; charset=utf-8', '没有这个 wiki 文件。');
  } else {
    send(response, 200, found.type, found.body);
  }
}

// 页面出错时回的也是页面，带 Vite 的客户端：改好源文件以后能自己刷新。
function fail(server: ViteDevServer, path: string, response: ServerResponse, error: unknown): void {
  const { base, logger } = server.config;
  const message = error instanceof Error ? (error.stack ?? error.message) : String(error);
  logger.error(`生成 ${path} 失败：\n${message}`);
  if (!ROUTES.has(path.replace(/index\.html$/, ''))) {
    send(response, 500, 'text/plain; charset=utf-8', message);
    return;
  }
  const escaped = message.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
  const page = `<!doctype html><meta charset="utf-8"><head></head><pre>${escaped}</pre>`;
  send(response, 500, 'text/html; charset=utf-8', withClient(page, base));
}

function devServer(server: ViteDevServer): void {
  const { root, base } = server.config;
  // 第一次请求 wiki 时才取数；源文件改了就扔掉，下一次请求重新来。
  let loaded: Promise<Loaded> | null = null;
  // 只有取数本身失败时扔掉取到的东西。某一页生成失败时别的页面照常用。
  const obtain = (): Promise<Loaded> =>
    (loaded ??= load(root).catch((error: unknown) => {
      loaded = null;
      throw error;
    }));
  server.watcher.on('all', (_event, file) => {
    const path = relative(root, file).replaceAll('\\', '/');
    if (!SOURCES.test(path) || /\.test\.tsx?$/.test(path)) {
      return;
    }
    loaded = null;
    // full-reload.ts 管的那些文件它已经刷新页面。
    if (!needsFullReload(file)) {
      server.hot.send({ type: 'full-reload' });
    }
  });
  server.middlewares.use(slashRedirect(base, (path) => ROUTES.has(`${path}/`)));
  server.middlewares.use((request: IncomingMessage, response, next) => {
    const [url = ''] = (request.url ?? '').split('?');
    const path = url.startsWith(base) ? url.slice(base.length) : '';
    if (!OWN.test(path)) {
      next();
      return;
    }
    serve(server, obtain(), path, response).catch((error: unknown) => {
      fail(server, path, response, error);
    });
  });
}

export function wiki(): Plugin {
  let root = '';
  let script = '';
  let site: SiteModule | null = null;
  return {
    name: 'wiki',
    configResolved(config) {
      ({ root } = config);
    },
    async buildStart() {
      if (this.environment.mode !== 'build') return;
      site = await loadSite(root);
      script = this.emitFile({
        type: 'chunk',
        id: join(root, site.CLIENT_ENTRY),
        name: CLIENT_CHUNK,
      });
    },
    async generateBundle() {
      if (site === null) return;
      const languages = await wikiLanguages(root);
      // 大图这个文件由 generated-assets.plugin.ts 写出，这里只要它的路径和坐标表。
      const { atlas } = await spriteAtlas(root);
      const { files, problems } = await wikiOutput({
        root,
        site,
        languages,
        script: this.getFileName(script),
        atlas,
      });
      if (problems.length > 0) {
        this.error(`wiki 页面有问题：\n${problems.join('\n')}`);
      }
      for (const [fileName, source] of files) {
        this.emitFile({ type: 'asset', fileName, source });
      }
    },
    configureServer: devServer,
    configurePreviewServer(server) {
      // 按页面清单认目录，不按请求的地址去查磁盘。
      server.middlewares.use(slashRedirect(server.config.base, (path) => ROUTES.has(`${path}/`)));
    },
  };
}
