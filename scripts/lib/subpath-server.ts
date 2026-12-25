// 检查打包产物用的静态服务器：只回子目录下的文件，别的路径一律返回 404 和 404.html，缓存头给得和 GitHub Pages 上的项目页差不多。
// check-subpath.ts 和 check-offline.ts 用。新写的。

import { existsSync, readFileSync, statSync } from 'node:fs';
import { createServer, type Server, type ServerResponse } from 'node:http';
import { extname, join, normalize, sep } from 'node:path';

export const PREFIX = '/pixel-dungeon-anthology/';
export const TIMEOUT = 60_000;

const TYPES: Readonly<Record<string, string>> = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.mp3': 'audio/mpeg',
  '.png': 'image/png',
  '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
};

export interface Deployment {
  /** 现在部署着的目录。换一个目录就是发布了另一版。 */
  directory: string;
  /** 接下来还要把几次游戏页 HTML 的请求回成旧版的。 */
  stale: number;
  /** 为 true 时收到请求就断开，当作断网。 */
  down: boolean;
  /** 游戏页的 HTML 过这么多毫秒才应答。 */
  slow?: number;
}

/** 游戏页的 HTML，相对部署根。 */
const GAME_HTML = join('original', 'index.html');

/** 旧版的游戏页：指向的脚本和样式表在服务器上已经没有了。 */
function outdated(html: string): string {
  return html.replaceAll(/(\/assets\/[^"]+)\.(js|css)"/g, '$1-old.$2"');
}

/** 和 GitHub Pages 一样：目录的地址不带结尾斜杠时转到带斜杠的，保留查询串。 */
function addSlash(url: string, response: ServerResponse): void {
  const [path = ''] = url.split('?');
  const last = path.slice(path.lastIndexOf('/') + 1);
  const Location = `${last}/${url.slice(path.length)}`;
  response.writeHead(301, { Location, 'Cache-Control': 'max-age=600' }).end();
}

/** 网址路径对应的文件。null：没有；'slash'：是目录但地址不带结尾斜杠。 */
function fileAt(directory: string, path: string): string | null {
  const inside = path.startsWith(PREFIX) ? normalize(path.slice(PREFIX.length) || '.') : '..';
  if (inside.split(sep)[0] === '..') {
    return null;
  }
  let file = join(directory, inside);
  if (existsSync(file) && statSync(file).isDirectory()) {
    if (!path.endsWith('/')) {
      return 'slash';
    }
    file = join(file, 'index.html');
  }
  return existsSync(file) ? file : null;
}

/** 和 GitHub Pages 一样：没有的网址回部署根的 404.html，状态仍是 404。 */
function notFound(directory: string, response: ServerResponse): void {
  const page = join(directory, '404.html');
  if (!existsSync(page)) {
    response.writeHead(404).end();
    return;
  }
  response.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' }).end(readFileSync(page));
}

export function serve(deployment: Deployment): Server {
  return createServer((request, response) => {
    const { directory } = deployment;
    if (deployment.down) {
      request.socket.destroy();
      return;
    }
    const path = decodeURIComponent((request.url ?? '').split('?')[0] ?? '');
    const file = fileAt(directory, path);
    if (file === null) {
      notFound(directory, response);
      return;
    }
    if (file === 'slash') {
      addSlash(request.url ?? '', response);
      return;
    }
    response.writeHead(200, {
      'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream',
      'Cache-Control': 'max-age=600',
    });
    if (file === join(directory, GAME_HTML) && deployment.stale > 0) {
      deployment.stale -= 1;
      response.end(outdated(readFileSync(file, 'utf8')));
      return;
    }
    const body = readFileSync(file);
    const delay = file === join(directory, GAME_HTML) ? (deployment.slow ?? 0) : 0;
    if (delay > 0) {
      setTimeout(() => response.end(body), delay);
    } else {
      response.end(body);
    }
  });
}

export function check(condition: boolean, message: string): asserts condition {
  if (!condition) {
    throw new Error(message);
  }
}

/** 开一个本机服务器，返回部署根的网址和关掉它的办法。 */
export async function listen(deployment: Deployment): Promise<{ base: string; close: () => void }> {
  const server = serve(deployment);
  await new Promise<void>((done) => {
    server.listen(0, '127.0.0.1', done);
  });
  const address = server.address();
  check(typeof address === 'object' && address !== null, '服务器没有监听到端口。');
  return {
    base: `http://127.0.0.1:${address.port}${PREFIX}`,
    close: () => {
      server.closeAllConnections();
      server.close();
    },
  };
}
