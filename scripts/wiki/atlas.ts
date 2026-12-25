// wiki 页面切图用的大图和坐标表，打包插件、开发服务器和命令行从这里取。新写的。
// 用的是游戏的那个生成器和同一份磁盘缓存，所以文件名和内容都和游戏下载的那一张相同。

import { join } from 'node:path';
import { ATLAS_MANIFEST, parseAtlasManifest } from '../../src/shared/atlas.ts';
import { ASSET_PATH } from '../../src/ui/asset-path.ts';
import type { SpriteAtlas } from '../../src/wiki/core/sprite-atlas.ts';
import { atlas } from '../lib/generated-assets/atlas.ts';
import { createAssetCache } from '../lib/generated-assets/cache.ts';

export interface BuiltAtlas {
  readonly atlas: SpriteAtlas;
  /** 大图文件的内容。 */
  readonly image: Buffer;
}

/** root 是项目根目录，缓存放在它下面。 */
export async function spriteAtlas(root: string): Promise<BuiltAtlas> {
  const outputs = await createAssetCache(join(root, 'node_modules/.cache/generated-assets'))(
    atlas(),
  );
  const file = (name: string): Buffer => {
    const content = outputs.get(`${ASSET_PATH}${name}`);
    if (content === undefined) {
      throw new Error(`大图的生成器没有给出 ${name}。`);
    }
    return content;
  };
  const { image, width, height, images } = parseAtlasManifest(
    JSON.parse(file(ATLAS_MANIFEST).toString('utf8')),
  );
  return { atlas: { path: `${ASSET_PATH}${image}`, width, height, images }, image: file(image) };
}
