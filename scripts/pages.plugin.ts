// 本项目有哪几个页面，以及开发服务器、预览服务器对页面目录的处理。新写的。
// 每个网址是一个真实目录，里面有 index.html，源文件放在和网址一样的位置。
// 不带结尾斜杠的页面目录要转到带斜杠的地址，和 GitHub Pages 一样：页面里的相对地址按带斜杠的地址算。

import type { IncomingMessage, ServerResponse } from 'node:http';
import type { Plugin } from 'vite';

/** 入口名 → HTML 文件（从仓库根起）。脚本文件名以入口名开头。 */
export const PAGES = {
  hub: 'index.html',
  original: 'original/index.html',
} as const;

type Next = () => void;

/** base 以 / 结尾。directories 是页面所在的目录，例如 original。 */
function slashRedirect(
  base: string,
  directories: readonly string[],
): (request: IncomingMessage, response: ServerResponse, next: Next) => void {
  return (request, response, next) => {
    const url = request.url ?? '';
    const [path = ''] = url.split('?');
    if (!directories.some((directory) => path === `${base}${directory}`)) {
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
  return {
    name: 'pages',
    configureServer(server) {
      server.middlewares.use(slashRedirect(server.config.base, directories));
    },
    configurePreviewServer(server) {
      server.middlewares.use(slashRedirect(server.config.base, directories));
    },
  };
}
