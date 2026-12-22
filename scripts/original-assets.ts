// 开发时直接从 pd.ignore/ 里的原版仓库提供图片和声音，素材不复制进版本库，
// 原因见 [原版的图片和声音从哪里来](../docs/architecture/tech-stack.md#原版的图片和声音从哪里来)。
// 这是 vite 插件，只在开发服务器上工作；打包时只报告产物里缺少素材。

import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { join } from 'node:path';
import type { Plugin } from 'vite';
import { ASSET_PATH } from '../src/ui/asset-path.ts';

const TYPES: Readonly<Record<string, string>> = { png: 'image/png', mp3: 'audio/mpeg' };

// 原版的素材全在一个目录里，没有子目录。只认这样的名字，请求就读不到目录以外的文件。
const FILE_NAME = /^[a-z0-9_]+\.(png|mp3)$/;

/** url 是去掉 `/original-assets/` 以后剩下的部分。名字不像素材时返回 null。 */
export function assetFile(directory: string, url: string): { path: string; type: string } | null {
  const [name = ''] = url.replace(/^\//, '').split('?');
  const extension = FILE_NAME.exec(name)?.[1];
  const type = extension === undefined ? undefined : TYPES[extension];
  return type === undefined ? null : { path: join(directory, name), type };
}

async function serve(
  directory: string,
  request: IncomingMessage,
  response: ServerResponse,
): Promise<void> {
  const file = assetFile(directory, request.url ?? '');
  const content = file === null ? null : await readFile(file.path).catch(() => null);
  if (file === null || content === null) {
    // 不能交给后面的处理：开发服务器对不认识的路径会返回首页，载入图片的代码就分不清是缺文件。
    response.statusCode = 404;
    response.end('没有这个素材文件。');
    return;
  }
  response.setHeader('Content-Type', file.type);
  // 素材不会改，缓存下来刷新页面就不用再传。
  response.setHeader('Cache-Control', 'max-age=86400');
  response.end(content);
}

export function originalAssets(directory: string): Plugin {
  return {
    name: 'original-assets',
    configureServer(server) {
      if (!existsSync(directory)) {
        server.config.logger.warn(
          `找不到素材目录 ${directory}，游戏载入图片会失败。按 README.md 的「目录」一节准备原版仓库。`,
        );
      }
      server.middlewares.use(`${server.config.base}${ASSET_PATH}`, (request, response, next) => {
        serve(directory, request, response).catch(next);
      });
    },
    buildStart() {
      if (this.environment.mode === 'build') {
        this.warn(
          '产物里没有原版的图片和声音：素材不进版本库，打包时也不复制。' +
            `打开产物时要自己在部署目录下提供 ${ASSET_PATH}，否则游戏停在载入图片那一步。`,
        );
      }
    },
  };
}
