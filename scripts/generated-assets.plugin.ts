// 把生成器接到 vite 上：开发服务器收到请求时给出产物，打包时把产物写进 dist/。新写的。
// 生成器的接口和缓存见 [cache.ts](/scripts/lib/generated-assets/cache.ts)。

import type { IncomingMessage, ServerResponse } from 'node:http';
import { extname, join } from 'node:path';
import type { Plugin } from 'vite';
import { ASSET_PATH } from '../src/ui/asset-path.ts';
import {
  type AssetGenerator,
  createAssetCache,
  type Outputs,
} from './lib/generated-assets/cache.ts';

const TYPES: Readonly<Record<string, string>> = {
  '.json': 'application/json',
  '.mp3': 'audio/mpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
};

async function serve(
  path: string,
  generator: AssetGenerator | undefined,
  outputs: (generator: AssetGenerator) => Promise<Outputs>,
  response: ServerResponse,
): Promise<void> {
  const content = generator === undefined ? undefined : (await outputs(generator)).get(path);
  if (content === undefined) {
    // 不能交给后面的处理：开发服务器对不认识的路径会返回首页，页面就分不清是缺文件。
    response.statusCode = 404;
    response.end('没有这个素材文件。');
    return;
  }
  response.setHeader('Content-Type', TYPES[extname(path)] ?? 'application/octet-stream');
  // 源文件或生成代码改了以后内容会变，每次都要重新向服务器取。
  response.setHeader('Cache-Control', 'no-cache');
  response.end(content);
}

/** 请求的地址换成部署路径：去掉部署的根和问号后面的部分。 */
export function deployPath(url: string, base: string): string {
  const [path = ''] = url.split('?');
  return path.startsWith(base) ? path.slice(base.length) : '';
}

/** cacheDirectory 不写时放在项目的 node_modules/.cache/ 下。 */
export function generatedAssets(
  generators: readonly AssetGenerator[],
  cacheDirectory?: string,
): Plugin {
  let outputs: (generator: AssetGenerator) => Promise<Outputs>;
  return {
    name: 'generated-assets',
    configResolved(config) {
      outputs = createAssetCache(
        cacheDirectory ?? join(config.root, 'node_modules/.cache/generated-assets'),
      );
    },
    configureServer(server) {
      const { base } = server.config;
      server.middlewares.use((request: IncomingMessage, response, next) => {
        const path = deployPath(request.url ?? '', base);
        const generator = generators.find((one) => one.owns(path));
        // original-assets/ 下的东西全部由生成器给，没人认的名字是缺文件。
        if (generator === undefined && !path.startsWith(ASSET_PATH)) {
          next();
          return;
        }
        serve(path, generator, outputs, response).catch(next);
      });
    },
    async generateBundle() {
      for (const generator of generators) {
        for (const [fileName, source] of await outputs(generator)) {
          this.emitFile({ type: 'asset', fileName, source });
        }
      }
    },
  };
}
