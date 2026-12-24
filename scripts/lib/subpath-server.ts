// 检查打包产物用的静态服务器：只回子目录下的文件，别的路径一律 404，缓存头给得和 GitHub Pages 上的项目页差不多。
// check-subpath.ts 和 check-offline.ts 用。新写的。

import { existsSync, readFileSync, statSync } from 'node:fs';
import { createServer, type Server } from 'node:http';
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
  /** 接下来还要把几次 index.html 的请求回成旧版的。 */
  stale: number;
  /** 为 true 时收到请求就断开，当作断网。 */
  down: boolean;
}

/** 旧版的 index.html：指向的脚本和样式表在服务器上已经没有了。 */
function outdated(html: string): string {
  return html.replaceAll(/(\.\/assets\/[^"]+)\.(js|css)"/g, '$1-old.$2"');
}

export function serve(deployment: Deployment): Server {
  return createServer((request, response) => {
    const { directory } = deployment;
    if (deployment.down) {
      request.socket.destroy();
      return;
    }
    const path = decodeURIComponent((request.url ?? '').split('?')[0] ?? '');
    const inside = path.startsWith(PREFIX) ? normalize(path.slice(PREFIX.length) || '.') : '..';
    let file = join(directory, inside);
    if (inside.split(sep)[0] !== '..' && existsSync(file) && statSync(file).isDirectory()) {
      file = join(file, 'index.html');
    }
    if (inside.split(sep)[0] === '..' || !existsSync(file)) {
      response.writeHead(404).end();
      return;
    }
    response.writeHead(200, {
      'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream',
      'Cache-Control': 'max-age=600',
    });
    if (file === join(directory, 'index.html') && deployment.stale > 0) {
      deployment.stale -= 1;
      response.end(outdated(readFileSync(file, 'utf8')));
      return;
    }
    response.end(readFileSync(file));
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
