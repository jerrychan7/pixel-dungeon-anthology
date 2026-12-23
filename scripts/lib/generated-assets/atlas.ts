// 原版图片拼成一张无损 WebP 和一份坐标表的生成器。页面怎样用见
// [atlas-images.ts](/src/platform/atlas-images.ts)。新写的。
//
// 编码见 encoder.ts；编完用页面的解码器解回来逐字节核对，连透明像素下的颜色。

import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ATLAS_IMAGE, ATLAS_MANIFEST, type AtlasManifest } from '../../../src/shared/atlas.ts';
import type { RawImage } from '../../../src/shared/encode-png.ts';
import { decodeWebp } from '../../../src/shared/webp.ts';
import { ASSET_PATH } from '../../../src/ui/asset-path.ts';
import type { AssetGenerator } from './cache.ts';
import { snapshotCode } from './code-files.ts';
import { decodePng } from '../bitmap-font/png.ts';
import { type Encoder, findEncoder } from './encoder.ts';
import { ORIGINAL_ASSETS, sourceFiles } from './original.ts';
import { packImages } from './pack.ts';

// 改了这个文件或它引用的任何文件，大图都要重新生成。
const CODE = snapshotCode(fileURLToPath(new URL('./atlas.ts', import.meta.url)));

const sha256 = (data: Uint8Array): string => createHash('sha256').update(data).digest('hex');

/** 解回来和原像素不一样时抛错。 */
export async function encodeAtlas(image: RawImage, encoder: Encoder): Promise<Buffer> {
  const webp = await encoder.encode(image);
  const back = decodeWebp(webp);
  if (
    back.width !== image.width ||
    back.height !== image.height ||
    sha256(back.data) !== sha256(image.data)
  ) {
    throw new Error('大图编码以后解回来的像素和原来的不一样。');
  }
  return webp;
}

export function atlas(directory = ORIGINAL_ASSETS, found = findEncoder()): AssetGenerator {
  const encoder = found instanceof Error ? null : found;
  const names = (): string[] => sourceFiles(directory, '.png');
  const manifestPath = `${ASSET_PATH}${ATLAS_MANIFEST}`;
  return {
    name: 'atlas',
    hashed: () => [manifestPath],
    // 没有编码办法时也要能算出网址哈希：别的产物和测试不该因此失败，生成大图时才报错。
    salt: encoder?.id ?? '没有编码办法',
    owns: (path) =>
      path === manifestPath ||
      (path.startsWith(ASSET_PATH) && ATLAS_IMAGE.test(path.slice(ASSET_PATH.length))),
    inputs: () => names().map((name) => join(directory, name)),
    code: CODE,
    generate: async () => {
      if (found instanceof Error) {
        throw found;
      }
      const images = new Map<string, RawImage>();
      for (const name of names()) {
        images.set(name, decodePng(readFileSync(join(directory, name))));
      }
      const { image, rects } = packImages(images);
      const webp = await encodeAtlas(image, found);
      const file = `atlas-${sha256(webp).slice(0, 16)}.webp`;
      const manifest: AtlasManifest = {
        image: file,
        width: image.width,
        height: image.height,
        images: Object.fromEntries(rects),
      };
      return new Map([
        [manifestPath, Buffer.from(JSON.stringify(manifest))],
        [`${ASSET_PATH}${file}`, webp],
      ]);
    },
  };
}
