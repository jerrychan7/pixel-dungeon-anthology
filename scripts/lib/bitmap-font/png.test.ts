import { readdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { crc32, deflateSync } from 'node:zlib';
import { expect, test } from 'vitest';
import { decodePng } from './png.ts';

const ASSETS = fileURLToPath(new URL('../../../assets/original/pixel-dungeon/', import.meta.url));

function chunk(type: string, data: Buffer): Buffer {
  const out = Buffer.alloc(data.length + 12);
  out.writeUInt32BE(data.length, 0);
  out.write(type, 4);
  out.set(data, 8);
  out.writeUInt32BE(crc32(out.subarray(4, data.length + 8)), data.length + 8);
  return out;
}

/** rows 是每行带过滤方式字节的像素。 */
function png(colorType: number, rows: number[][], extra: Buffer[] = [], depth = 8): Buffer {
  const channels = colorType === 6 ? 4 : 3;
  const header = Buffer.from([0, 0, 0, 0, 0, 0, 0, 0, depth, colorType, 0, 0, 0]);
  header.writeUInt32BE(((rows[0]?.length ?? 1) - 1) / channels, 0);
  header.writeUInt32BE(rows.length, 4);
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', header),
    ...extra,
    chunk('IDAT', deflateSync(Buffer.from(rows.flat()))),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

test('RGBA 原样解出', () => {
  const image = decodePng(png(6, [[0, 1, 2, 3, 4, 5, 6, 7, 8]]));

  expect([image.width, image.height, ...image.data]).toEqual([2, 1, 1, 2, 3, 4, 5, 6, 7, 8]);
});

test('RGB 补上不透明，过滤按每像素三个字节算', () => {
  // 第二行的过滤方式是 1（加左边）和 4（Paeth）的行各一个。
  const image = decodePng(
    png(2, [
      [1, 10, 20, 30, 1, 1, 1],
      [4, 5, 5, 5, 2, 2, 2],
    ]),
  );

  expect([...image.data]).toEqual([
    10, 20, 30, 255, 11, 21, 31, 255, 15, 25, 35, 255, 17, 27, 37, 255,
  ]);
});

test('别的颜色类型、位深和带 tRNS 的文件抛错', () => {
  expect(() => decodePng(png(3, [[0, 0, 0, 0]]))).toThrow('只支持');
  expect(() => decodePng(png(2, [[0, 0, 0, 0]], [], 16))).toThrow('只支持');
  expect(() => decodePng(png(2, [[0, 0, 0, 0]], [chunk('tRNS', Buffer.alloc(6))]))).toThrow('tRNS');
});

test('原版的图片全部能解码', () => {
  const names = readdirSync(ASSETS).filter((name) => name.endsWith('.png'));

  expect(names.length).toBeGreaterThan(80);
  for (const name of names) {
    expect(() => decodePng(readFileSync(ASSETS + name)), name).not.toThrow();
  }
});

type Sharp = typeof import('sharp').default;

/** sharp 是可选依赖，这个平台装不上时是 null。 */
function optionalSharp(): Sharp | null {
  try {
    // require('sharp') 拿到的就是这个类型。
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    return createRequire(import.meta.url)('sharp') as Sharp;
  } catch {
    return null;
  }
}

const sharp = optionalSharp();

// 大图和界面字体的逐像素测试，原图一侧也是 decodePng 解的，它读错时两边一起错。
test.skipIf(sharp === null)('原版的图片解出的像素和 sharp 解的逐字节相同', async () => {
  const names = readdirSync(ASSETS).filter((name) => name.endsWith('.png'));

  for (const name of names) {
    const other = await sharp?.(ASSETS + name)
      .toColourspace('srgb')
      .ensureAlpha()
      .raw()
      .toBuffer();
    expect(other?.equals(decodePng(readFileSync(ASSETS + name)).data), name).toBe(true);
  }
});
