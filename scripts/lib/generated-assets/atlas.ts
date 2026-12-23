// 原版图片拼成一张无损 WebP 和一份坐标表的生成器。页面怎样用见
// [atlas-images.ts](/src/platform/atlas-images.ts)。新写的。
//
// 编码用 sharp（自带 libvips 和 libwebp 的预编译包，不要求机器上装 cwebp），只在开发和打包时用。
// 编完再解回来逐像素核对。

import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ATLAS_IMAGE, ATLAS_MANIFEST, type AtlasManifest } from '../../../src/shared/atlas.ts';
import type { RawImage } from '../../../src/shared/encode-png.ts';
import { ASSET_PATH } from '../../../src/ui/asset-path.ts';
import type { AssetGenerator } from './cache.ts';
import { codeFiles } from './code-files.ts';
import { ORIGINAL_ASSETS, sourceFiles } from './original.ts';
import { packImages } from './pack.ts';

// 改了这个文件或它引用的任何文件，大图都要重新生成。sharp 的 package.json 也算，换版本时重新生成。
const CODE = [
  ...codeFiles(fileURLToPath(new URL('./atlas.ts', import.meta.url))),
  fileURLToPath(new URL('../../../node_modules/sharp/package.json', import.meta.url)),
];

const sha256 = (data: Uint8Array): string => createHash('sha256').update(data).digest('hex');

// 用到时才载入：开发服务器启动时不必等它。
async function loadSharp() {
  const { default: sharp } = await import('sharp');
  return sharp;
}

/** 解出 8 位 RGBA 的原值，RGB 的图透明度补 255。 */
async function pixels(file: Uint8Array): Promise<RawImage> {
  const sharp = await loadSharp();
  const { data, info } = await sharp(file)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  return { width: info.width, height: info.height, data };
}

/** 无损，并保留透明像素下的颜色。解回来和原像素不一样时抛错。 */
export async function encodeAtlas(image: RawImage): Promise<Buffer> {
  const sharp = await loadSharp();
  const { width, height, data } = image;
  // quality 在无损时是压缩花多少功夫。100 配 effort 4 得到和 cwebp -z 9 一样大的文件。
  const webp = await sharp(data, { raw: { width, height, channels: 4 } })
    .webp({ lossless: true, exact: true, effort: 4, quality: 100 })
    .toBuffer();
  const back = await pixels(webp);
  if (back.width !== width || back.height !== height || sha256(back.data) !== sha256(data)) {
    throw new Error('大图编码以后解回来的像素和原来的不一样。');
  }
  return webp;
}

export function atlas(directory = ORIGINAL_ASSETS): AssetGenerator {
  const names = (): string[] => sourceFiles(directory, '.png');
  const manifestPath = `${ASSET_PATH}${ATLAS_MANIFEST}`;
  return {
    name: 'atlas',
    hashed: () => [manifestPath],
    owns: (path) =>
      path === manifestPath ||
      (path.startsWith(ASSET_PATH) && ATLAS_IMAGE.test(path.slice(ASSET_PATH.length))),
    inputs: () => [...names().map((name) => join(directory, name)), ...CODE],
    generate: async () => {
      const images = new Map<string, RawImage>();
      for (const name of names()) {
        images.set(name, await pixels(readFileSync(join(directory, name))));
      }
      const { image, rects } = packImages(images);
      const webp = await encodeAtlas(image);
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
