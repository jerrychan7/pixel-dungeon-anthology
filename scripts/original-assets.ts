// 开发时直接从 pd.ignore/ 里的原版仓库提供图片和声音，素材不复制进版本库；
// 界面字体在收到请求时由原版的字体图现场生成，只留在内存里。原因见 [原版的图片和声音从哪里来](../docs/architecture/tech-stack.md#原版的图片和声音从哪里来)。
// 这是 vite 插件，只在开发服务器上工作；打包时只报告产物里缺少素材。

import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { basename, dirname, join } from 'node:path';
import type { Plugin } from 'vite';
import { FONT_SHEETS, type FontSheet } from '../src/shared/bitmap-font.ts';
import { ASSET_PATH } from '../src/ui/asset-path.ts';
import { buildWoff2 } from './lib/bitmap-font/woff2.ts';

const TYPES: Readonly<Record<string, string>> = {
  png: 'image/png',
  mp3: 'audio/mpeg',
  woff2: 'font/woff2',
};

// 原版的素材全在一个目录里，没有子目录。只认这样的名字，请求就读不到目录以外的文件。
const FILE_NAME = /^[a-z0-9_]+\.(png|mp3|woff2)$/;

/** url 是去掉 `/original-assets/` 以后剩下的部分。名字不像素材时返回 null。 */
export function assetFile(directory: string, url: string): { path: string; type: string } | null {
  const [name = ''] = url.replace(/^\//, '').split('?');
  const extension = FILE_NAME.exec(name)?.[1];
  const type = extension === undefined ? undefined : TYPES[extension];
  return type === undefined ? null : { path: join(directory, name), type };
}

/** 上一次生成的字体和它用的字体图，键是字体图的名字。 */
type FontCache = Map<string, { png: Buffer; woff2: Buffer }>;

// 素材目录里没有字体文件：`font1x.woff2` 由同一目录的 `font1x.png` 生成。别的名字的 woff2 没有。
async function readFont(path: string, cache: FontCache): Promise<Buffer | null> {
  const name = basename(path, '.woff2');
  const sheet: FontSheet | undefined = Object.values(FONT_SHEETS).find((s) => s.name === name);
  if (sheet === undefined) {
    return null;
  }
  const png = await readFile(join(dirname(path), `${name}.png`)).catch(() => null);
  if (png === null) {
    return null;
  }
  // 每次都读图比较内容，图换了就重新生成。
  const cached = cache.get(name);
  if (cached !== undefined && cached.png.equals(png)) {
    return cached.woff2;
  }
  const woff2 = buildWoff2(png, sheet);
  cache.set(name, { png, woff2 });
  return woff2;
}

async function serve(
  directory: string,
  fonts: FontCache,
  request: IncomingMessage,
  response: ServerResponse,
): Promise<void> {
  const file = assetFile(directory, request.url ?? '');
  const content =
    file === null
      ? null
      : file.type === TYPES['woff2']
        ? await readFont(file.path, fonts)
        : await readFile(file.path).catch(() => null);
  if (file === null || content === null) {
    // 不能交给后面的处理：开发服务器对不认识的路径会返回首页，载入图片的代码就分不清是缺文件。
    response.statusCode = 404;
    response.end('没有这个素材文件。');
    return;
  }
  response.setHeader('Content-Type', file.type);
  // 图片和声音不会改，缓存下来刷新页面就不用再传。字体是现场生成的，改了生成代码或字体图以后
  // 内容会变，每次都要重新向服务器取。
  response.setHeader('Cache-Control', file.type === TYPES['woff2'] ? 'no-cache' : 'max-age=86400');
  response.end(content);
}

export function originalAssets(directory: string): Plugin {
  const fonts: FontCache = new Map();
  return {
    name: 'original-assets',
    configureServer(server) {
      if (!existsSync(directory)) {
        server.config.logger.warn(
          `找不到素材目录 ${directory}，游戏载入图片会失败。按 README.md 的「目录」一节准备原版仓库。`,
        );
      }
      server.middlewares.use(`${server.config.base}${ASSET_PATH}`, (request, response, next) => {
        serve(directory, fonts, request, response).catch(next);
      });
    },
    buildStart() {
      if (this.environment.mode === 'build') {
        this.warn(
          '产物里没有原版的图片、声音和界面字体：素材不进版本库，打包时也不复制或生成。' +
            `打开产物时要自己在部署目录下提供 ${ASSET_PATH}，否则游戏停在载入图片那一步。`,
        );
      }
    },
  };
}
