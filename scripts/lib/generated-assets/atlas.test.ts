import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { beforeAll, describe, expect, test } from 'vitest';
import { SHEET_SIZES } from '../../../src/content/sheets.ts';
import { type AtlasManifest, parseAtlasManifest } from '../../../src/shared/atlas.ts';
import { decodeWebp } from '../../../src/shared/webp.ts';
import { imageNames } from '../../../src/ui/image-names.ts';
import { decodePng } from '../bitmap-font/png.ts';
import { atlas } from './atlas.ts';
import { findEncoder, INSTALL_HELP } from './encoder.ts';
import { ORIGINAL_ASSETS, sourceFiles } from './original.ts';

const noSharp = (): never => {
  throw new Error('载入不了');
};
const found = findEncoder();
const encoder = found instanceof Error ? null : found;
const other = findEncoder(noSharp);
// 体积上限是在这一版上量的，别的版本编出的大小不一定一样。
const MEASURED = encoder?.id.startsWith('libwebp 1.6.0 ') === true;
test.runIf(encoder === null)('说明跳过了什么', () => {
  console.log('跳过：sharp 和 cwebp 都没有，不测大图的生成。');
});

test('sharp 和 cwebp 都没有时报安装办法和 sharp 的错误', async () => {
  const path = process.env['PATH'];
  process.env['PATH'] = '';
  try {
    const none = findEncoder(noSharp);
    const generated = atlas(ORIGINAL_ASSETS, none).generate();
    await expect(generated).rejects.toThrow(INSTALL_HELP);
    await expect(generated).rejects.toThrow('载入不了');
  } finally {
    process.env['PATH'] = path;
  }
});

describe.skipIf(encoder === null)('生成的大图', () => {
  let manifest: AtlasManifest;
  let webp: Buffer;

  beforeAll(async () => {
    const outputs = await atlas().generate();
    manifest = parseAtlasManifest(JSON.parse(String(outputs.get('original-assets/atlas.json'))));
    webp = outputs.get(`original-assets/${manifest.image}`) ?? Buffer.alloc(0);
  });

  test('所有原图都在表里，游戏要载入的图一张不缺，SHEET_SIZES 写的尺寸正确', () => {
    expect(Object.keys(manifest.images).toSorted()).toEqual(sourceFiles(ORIGINAL_ASSETS, '.png'));
    expect(imageNames().filter((name) => manifest.images[name] === undefined)).toEqual([]);
    for (const [name, size] of Object.entries(SHEET_SIZES)) {
      expect(manifest.images[name]?.slice(2), name).toEqual(size);
    }
  });

  test.runIf(MEASURED)('体积没有变大', () => {
    // 上限跟着素材走：换完 1.9.2a 的 9 张图以后是 160250 字节。
    expect(webp.length).toBeLessThan(161_000);
  });

  test('归它的路径它认得', () => {
    expect(atlas().owns(`original-assets/${manifest.image}`)).toBe(true);
    expect(atlas().owns('original-assets/items.png')).toBe(false);
  });

  test('大图里的像素和原图逐字节相同，连透明像素下的颜色', () => {
    const sheet = decodeWebp(webp);
    for (const [name, [x, y, width, height]] of Object.entries(manifest.images)) {
      const original = decodePng(readFileSync(join(ORIGINAL_ASSETS, name))).data;
      const cut = Buffer.alloc(width * height * 4);
      for (let line = 0; line < height; line += 1) {
        const from = ((y + line) * sheet.width + x) * 4;
        cut.set(sheet.data.subarray(from, from + width * 4), line * width * 4);
      }
      expect(cut.equals(original), name).toBe(true);
    }
  });

  // 只在 sharp 和 cwebp 都有、用的是同一版 libwebp 的机器上能比。
  test.skipIf(other instanceof Error)('cwebp 那条路编出的字节相同', async ({ skip }) => {
    if (other instanceof Error) {
      return;
    }
    if (other.id !== encoder?.id) {
      const versions = `跳过：libwebp 版本不同，默认办法是 ${encoder?.id}，cwebp 是 ${other.id}。`;
      console.log(versions);
      skip(versions);
    }
    const outputs = await atlas(ORIGINAL_ASSETS, other).generate();

    expect(outputs.get(`original-assets/${manifest.image}`)).toEqual(webp);
  });
});
