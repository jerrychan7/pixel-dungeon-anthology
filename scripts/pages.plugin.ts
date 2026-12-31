// 本项目有哪几个页面，开发服务器、预览服务器对页面目录的处理，打包时哪些页面的脚本不许带哪些代码，
// 以及把页面和 public/ 下文件里的网站地址占位符换成 SITE_URL。新写的。
// 每个网址是一个真实目录，里面有 index.html，源文件放在和网址一样的位置。
// 不带结尾斜杠的页面目录要转到带斜杠的地址，和 GitHub Pages 一样：页面里的相对地址按带斜杠的地址算。

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { join, relative, resolve } from 'node:path';
import type { Plugin } from 'vite';
import { FILLED_PUBLIC_FILES, fillSite } from './lib/site-address.ts';

/** 入口名 → HTML 文件（从仓库根起）。脚本文件名以入口名开头。 */
export const PAGES = {
  hub: 'index.html',
  original: 'original/index.html',
} as const;

/**
 * 入口名 → 这个页面的脚本直接和间接引入的模块里不许有的目录（从仓库根起，以 / 结尾）。
 * 打开首页或 wiki 的人不一定要玩，它们不能下载游戏的代码。
 */
const FORBIDDEN: Readonly<Record<string, readonly string[]>> = {
  hub: ['src/logic/', 'src/agent/', 'src/render/'],
  // wiki 的浏览器脚本做按名字搜索、生成语言列表这类事，见 src/wiki/layout/client.ts。页面的组件只在打包时运行，不能把它们和 Solid 发给读者。
  'wiki-client': [
    'src/logic/',
    'src/agent/',
    'src/render/',
    'src/content/',
    'src/wiki/components/',
    'src/wiki/core/',
    'node_modules/',
  ],
};

/** 打包产物里的一个文件，这里只用到这几项。 */
interface Output {
  readonly type: string;
  readonly name?: string;
  readonly isEntry?: boolean;
  readonly imports?: readonly string[];
  readonly dynamicImports?: readonly string[];
  readonly moduleIds?: readonly string[];
}

/** 从 entry 这个脚本文件沿 imports 和 dynamicImports 走到的全部模块。 */
function modulesFrom(bundle: Readonly<Record<string, Output>>, entry: string): string[] {
  const modules: string[] = [];
  // Set 在遍历中加进去的项也会遍历到。
  const reached = new Set([entry]);
  for (const file of reached) {
    const output = bundle[file];
    modules.push(...(output?.moduleIds ?? []));
    for (const next of [...(output?.imports ?? []), ...(output?.dynamicImports ?? [])]) {
      reached.add(next);
    }
  }
  return modules;
}

/** 违反 FORBIDDEN 的模块，每项写作 `入口名: 模块路径`。 */
function forbiddenModules(root: string, bundle: Readonly<Record<string, Output>>): string[] {
  return Object.entries(bundle).flatMap(([file, output]) => {
    const name = output.name ?? '';
    const directories = output.isEntry === true ? (FORBIDDEN[name] ?? []) : [];
    if (directories.length === 0) {
      return [];
    }
    return modulesFrom(bundle, file)
      .map((id) => relative(root, id).replaceAll('\\', '/'))
      .filter((path) => directories.some((directory) => path.startsWith(directory)))
      .map((path) => `${name}: ${path}`);
  });
}

type Next = () => void;

/** base 以 / 结尾。isDirectory 回答一个从部署根起、不带结尾斜杠的地址是不是页面所在的目录。 */
export function slashRedirect(
  base: string,
  isDirectory: (path: string) => boolean,
): (request: IncomingMessage, response: ServerResponse, next: Next) => void {
  return (request, response, next) => {
    const url = request.url ?? '';
    const [path = ''] = url.split('?');
    if (!path.startsWith(base) || !isDirectory(path.slice(base.length))) {
      next();
      return;
    }
    // Location 写相对地址：经局域网的 https 转发打开时，写完整地址会被带到 http。
    // 用 302：浏览器会长期记住 301，本机这个端口上以后可能是别的项目。
    const last = path.slice(path.lastIndexOf('/') + 1);
    response.writeHead(302, { Location: `${last}/${url.slice(path.length)}` }).end();
  };
}

export function pages(): Plugin {
  const directories = Object.values(PAGES).flatMap((file) => {
    const end = file.lastIndexOf('/');
    return end === -1 ? [] : [file.slice(0, end)];
  });
  const isPage = (path: string): boolean => directories.includes(path);
  let root = '';
  let out = '';
  return {
    name: 'pages',
    configResolved(config) {
      ({ root } = config);
      // outDir 可以是绝对路径。
      out = resolve(root, config.build.outDir);
    },
    transformIndexHtml: { order: 'pre', handler: fillSite },
    // public/ 下的文件这时已经复制过来。写法是同步的，排在最后生成 sw.js 的插件读到的是换好的内容。
    writeBundle() {
      for (const file of Object.keys(FILLED_PUBLIC_FILES)) {
        const path = join(out, file);
        if (existsSync(path)) {
          writeFileSync(path, fillSite(readFileSync(path, 'utf8')));
        }
      }
    },
    generateBundle(_options, bundle) {
      const found = forbiddenModules(root, bundle);
      if (found.length > 0) {
        this.error(`这些页面带进了不该带的代码：\n${found.join('\n')}`);
      }
    },
    configureServer(server) {
      const { base, publicDir } = server.config;
      server.middlewares.use(slashRedirect(base, isPage));
      // 开发服务器原样给出 public/ 下的文件，写了占位符的几个在它之前换好给出。
      server.middlewares.use((request, response, next) => {
        const [url = ''] = (request.url ?? '').split('?');
        const file = url.startsWith(base) ? url.slice(base.length) : '';
        const type = Object.hasOwn(FILLED_PUBLIC_FILES, file)
          ? FILLED_PUBLIC_FILES[file]
          : undefined;
        const path = join(publicDir, file);
        if (type === undefined || !existsSync(path)) {
          next();
          return;
        }
        response.writeHead(200, { 'Content-Type': type }).end(fillSite(readFileSync(path, 'utf8')));
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use(slashRedirect(server.config.base, isPage));
    },
  };
}
