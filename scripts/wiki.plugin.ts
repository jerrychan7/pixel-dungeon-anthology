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
import { slashRedirect } from './pages.plugin.ts';
import { buildHeadingFont } from './wiki/fonts.ts';
import { loadSite, type SiteModule, wikiLanguages } from './wiki/load.ts';
import { wikiOutput } from './wiki/output.ts';

/** 浏览器脚本的入口名，产物是 assets/wiki-client-哈希.js。 */
export const CLIENT_CHUNK = 'wiki-client';

/** 改了这些目录里的文件，生成出的页面可能变。 */
const SOURCES = /^(src\/(wiki|logic|content|shared|render)\/|assets\/original\/)/;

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
  return { module, builder: module.createSite({ languages, siteUrl: SITE_URL }) };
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

// 地址里的文件名不能直接拼进路径：带 .. 的地址能读到本机任何文件，经局域网转发时别的设备也能读。
// 只认图片目录里现在列得出的文件名。
function originalImage(root: string, name: string): Buffer | null {
  const directory = join(root, 'assets/original/pixel-dungeon');
  return name.endsWith('.png') && readdirSync(directory).includes(name)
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
    return { type: 'text/css; charset=utf-8', body: module.stylesheet() };
  }
  if (path === module.CLIENT_SCRIPT) {
    const result = await server.transformRequest(`/${module.CLIENT_ENTRY}`);
    return result === null ? null : { type: 'text/javascript', body: result.code };
  }
  const search = LANGUAGE_CODES.find((code) => module.searchPath(code) === path);
  if (search !== undefined) {
    return { type: 'application/json', body: builder.search(search) };
  }
  if (path.startsWith('assets/wiki-')) {
    const image = originalImage(root, path.slice('assets/wiki-'.length));
    return image === null ? null : { type: 'image/png', body: image };
  }
  const font = await headingFont(root, loaded, path);
  return font === null ? null : { type: 'font/woff2', body: font };
}

async function serve(
  server: ViteDevServer,
  loaded: Promise<Loaded>,
  path: string,
  response: ServerResponse,
): Promise<void> {
  const found = await respond(server, await loaded, path);
  response.statusCode = found === null ? 404 : 200;
  response.setHeader('Content-Type', found?.type ?? 'text/plain; charset=utf-8');
  response.setHeader('Cache-Control', 'no-cache');
  response.end(found?.body ?? '没有这个 wiki 文件。');
}

function devServer(server: ViteDevServer): void {
  const { root, base, logger } = server.config;
  // 第一次请求 wiki 时才取数；源文件改了就扔掉，下一次请求重新来。
  let loaded: Promise<Loaded> | null = null;
  server.watcher.on('all', (_event, file) => {
    const path = relative(root, file).replaceAll('\\', '/');
    if (!SOURCES.test(path) || /\.test\.tsx?$/.test(path)) {
      return;
    }
    loaded = null;
    // src/ 下的 .ts 已经由 full-reload.ts 刷新页面。
    if (path.startsWith('src/wiki/') && !path.endsWith('.ts')) {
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
    loaded ??= load(root);
    serve(server, loaded, path, response).catch((error: unknown) => {
      loaded = null;
      const message = error instanceof Error ? (error.stack ?? error.message) : String(error);
      logger.error(`生成 ${path} 失败：\n${message}`);
      response.statusCode = 500;
      response.setHeader('Content-Type', 'text/plain; charset=utf-8');
      response.end(message);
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
      const { files, problems } = await wikiOutput({
        root,
        site,
        languages,
        script: this.getFileName(script),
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
