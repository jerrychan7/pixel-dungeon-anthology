import { crc32 } from 'node:zlib';
import { expect, test } from 'vitest';
import { decodePng } from '../../scripts/lib/bitmap-font/png';
import { encodePng } from './encode-png';

test('写出的 PNG 解回原来的像素，半透明和透明像素的颜色不变', async () => {
  const data = new Uint8Array([
    255, 0, 255, 0, 200, 100, 50, 128, 1, 2, 3, 255, 0, 0, 0, 1, 9, 8, 7, 6, 5, 4, 3, 2,
  ]);

  const file = Buffer.from(await (await encodePng({ width: 3, height: 2, data })).arrayBuffer());
  const image = decodePng(file);

  expect([image.width, image.height]).toEqual([3, 2]);
  expect([...image.data]).toEqual([...data]);
  // 最后一个块是 IEND，它的校验值固定。
  expect(file.readUInt32BE(file.length - 4)).toBe(crc32(Buffer.from('IEND')));
});
