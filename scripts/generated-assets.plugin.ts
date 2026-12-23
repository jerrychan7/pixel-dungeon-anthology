// 把生成器接到 vite 上：开发服务器收到请求时给出产物，打包时把产物写进 dist/。新写的。
// 生成器的接口和缓存见 [cache.ts](/scripts/lib/generated-assets/cache.ts)。
//
// 生成器在 hashed 里列出的产物，网址带内容哈希（`fonts/ja-10.<哈希>.woff2`），重新部署以后浏览器不会
// 拿旧的缓存来用。页面从 `virtual:asset-urls` 拿到「原来的部署路径 → 带哈希的路径」，用
// [deploy-url.ts](/src/ui/deploy-url.ts) 换成网址。哈希由生成器的输入算出，不用先生成。

import type { IncomingMessage, ServerResponse } from 'node:http';
import { extname, join } from 'node:path';
import type { Plugin } from 'vite';
import { ASSET_PATH } from '../src/ui/asset-path.ts';
import {
  type AssetGenerator,
  contentKey,
  createAssetCache,
  type Outputs,
} from './lib/generated-assets/cache.ts';

const VIRTUAL = 'virtual:asset-urls';
const RESOLVED = `\0${VIRTUAL}`;
const HASH = /\.[0-9a-f]{10}(?=\.[a-z0-9]+$)/;

/** 原来的部署路径 → 带哈希的部署路径。 */
export function hashedPaths(generators: readonly AssetGenerator[]): Record<string, string> {
  return Object.fromEntries(
    generators.flatMap((generator) => {
      const paths = generator.hashed?.() ?? [];
      const hash = paths.length === 0 ? '' : contentKey(generator).slice(0, 10);
      return paths.map((path) => [path, path.replace(/(?=\.[a-z0-9]+$)/, `.${hash}`)]);
    }),
  );
}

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
  // 打包时清单和写出的文件名要一致，所以只算一次。开发服务器忽略请求里的哈希，算旧了也没关系。
  let urls: Record<string, string> | null = null;
  const urlsOnce = (): Record<string, string> => (urls ??= hashedPaths(generators));
  return {
    name: 'generated-assets',
    resolveId(id) {
      return id === VIRTUAL ? RESOLVED : undefined;
    },
    load: {
      filter: { id: /virtual:asset-urls$/ },
      handler(id) {
        return id === RESOLVED ? `export default ${JSON.stringify(urlsOnce())};` : undefined;
      },
    },
    configResolved(config) {
      outputs = createAssetCache(
        cacheDirectory ?? join(config.root, 'node_modules/.cache/generated-assets'),
      );
    },
    configureServer(server) {
      const { base } = server.config;
      server.middlewares.use((request: IncomingMessage, response, next) => {
        // 开发服务器给的总是现在的内容，哈希是多少都一样。
        const path = deployPath(request.url ?? '', base).replace(HASH, '');
        const generator = generators.find((one) => one.owns(path));
        // original-assets/ 下的东西全部由生成器给，没人认的名字是缺文件。
        if (generator === undefined && !path.startsWith(ASSET_PATH)) {
          next();
          return;
        }
        serve(path, generator, outputs, response).catch((error: unknown) => {
          // 生成失败的原因写在终端和响应里，例如缺 cwebp 时的安装办法。
          const message = error instanceof Error ? error.message : String(error);
          server.config.logger.error(`生成 ${path} 失败：\n${message}`);
          response.statusCode = 500;
          response.setHeader('Content-Type', 'text/plain; charset=utf-8');
          response.end(message);
        });
      });
    },
    async generateBundle() {
      const names = urlsOnce();
      const all = await Promise.all(generators.map(outputs));
      for (const [path, source] of all.flatMap((one) => [...one])) {
        this.emitFile({ type: 'asset', fileName: names[path] ?? path, source });
      }
    },
  };
}
