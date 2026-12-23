import { expect, test } from 'vitest';
import { decodeWebp } from './webp';

// 几种内容让编码器选用不同的变换：调色板（挤像素和不挤）、渐变、噪声、大片重复。
const KINDS: readonly [string, (x: number, y: number, random: number) => number[]][] = [
  ['两种颜色', (x, y) => ((x ^ y) & 1 ? [255, 0, 0, 255] : [0, 0, 0, 0])],
  ['几种颜色的色块', (x, y) => [((x >> 3) + (y >> 3)) % 4, 7, 9, 255]],
  ['渐变', (x, y) => [x + y, x * 2 + y, x + y * 3, 255]],
  ['噪声', (_x, _y, r) => [r, r >> 8, r >> 16, r >> 24]],
  ['相关的通道', (x, y, r) => [(x * y) >> 3, ((x * y) >> 3) + 40 + (r & 3), x * y, 200 + (r & 7)]],
];

// 装不上 sharp 的平台上跳过要编码的用例。
const sharp = await import('sharp').then(
  (module) => module.default,
  () => null,
);
const missing = sharp === null;
test.runIf(missing)('说明跳过了什么', () => {
  console.log('跳过：sharp 载入不了，不测解码器解编出的图。');
});

async function encode(width: number, height: number, data: Uint8Array, effort: number) {
  if (sharp === null) throw new Error('没有 sharp');
  return sharp(data, { raw: { width, height, channels: 4 } })
    .webp({ lossless: true, exact: true, effort })
    .toBuffer();
}

test.skipIf(missing)('编出的图解回原来的像素', async () => {
  let seed = 1;
  for (const [kind, color] of KINDS) {
    for (const [width, height, effort] of [
      [1, 1, 6],
      [97, 53, 0],
      [200, 120, 4],
      [257, 31, 6],
    ] as const) {
      const data = new Uint8Array(width * height * 4);
      for (let i = 0; i < width * height; i += 1) {
        seed = (Math.imul(seed, 1103515245) + 12345) >>> 0;
        data.set(
          color(i % width, Math.floor(i / width), seed).map((value) => value & 255),
          i * 4,
        );
      }
      const decoded = decodeWebp(await encode(width, height, data, effort));

      expect(decoded.width, kind).toBe(width);
      expect(Buffer.from(decoded.data).equals(data), `${kind} ${width}×${height}`).toBe(true);
    }
  }
});

test('不是无损 WebP 时抛错', () => {
  expect(() => decodeWebp(Buffer.from('nothing here at all'))).toThrow('不是 WebP');
  expect(() => decodeWebp(Buffer.from('RIFF\0\0\0\0WEBPVP8 \0\0\0\0', 'latin1'))).toThrow('VP8L');
});

test.skipIf(missing)('坏的码流抛错，不返回图，也不死循环', async () => {
  // 噪声压不小，截断一定丢掉数据。
  let seed = 3;
  const data = new Uint8Array(64 * 64 * 4).map(() => {
    seed = (Math.imul(seed, 1103515245) + 12345) >>> 0;
    return seed >>> 24;
  });
  const good = Buffer.from(await encode(64, 64, data, 4));
  const stream = good.indexOf('VP8L') + 8;

  // 签名字节改掉、版本号改掉、码流在各处截断。
  const signature = Buffer.from(good);
  signature[stream] = 0;
  expect(() => decodeWebp(signature)).toThrow('不是无损 WebP');
  const version = Buffer.from(good);
  version[stream + 4] = (version[stream + 4] ?? 0) | 0xe0;
  expect(() => decodeWebp(version)).toThrow('版本');
  for (const length of [stream + 1, stream + 5, stream + 40, good.length >> 1, good.length - 8]) {
    expect(() => decodeWebp(good.subarray(0, length)), String(length)).toThrow();
  }
});

test.skipIf(missing)('随机改坏的字节要么抛错要么返回尺寸正确的图', async () => {
  const data = new Uint8Array(40 * 30 * 4).map((_, i) => (i * 13) & 255);
  const good = Buffer.from(await encode(40, 30, data, 4));
  let seed = 7;
  for (let round = 0; round < 300; round += 1) {
    const bad = Buffer.from(good);
    seed = (Math.imul(seed, 1103515245) + 12345) >>> 0;
    // 跳过文件头和写着宽高的字节。
    const at = 25 + (seed % (bad.length - 25));
    bad[at] = (bad[at] ?? 0) ^ (1 << (seed % 8));
    try {
      const decoded = decodeWebp(bad);
      expect(decoded.data).toHaveLength(decoded.width * decoded.height * 4);
    } catch (error) {
      expect(error).toBeInstanceOf(Error);
    }
  }
});
