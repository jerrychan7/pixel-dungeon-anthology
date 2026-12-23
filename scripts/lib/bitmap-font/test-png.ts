import { crc32, deflateSync } from 'node:zlib';
import { at } from '../../../src/shared/at.ts';
import { LATIN_FULL } from '../../../src/shared/bitmap-font.ts';

// 测试用：造一张字体图。每个字两列宽，一列白、一列按字和行轮换黑、灰、半透明黑，字之间隔一列。
export function fontPng(height: number, gray = 128): Buffer {
  // 图左边空出 3 列当空格，比字距的绝对值大。
  const width = 3 + LATIN_FULL.length * 3;
  const shades = [
    [0, 0, 0, 255],
    [gray, gray, gray, 255],
    [0, 0, 0, 60],
  ];
  const rows = Buffer.alloc((width * 4 + 1) * height);
  for (let y = 0; y < height; y += 1) {
    for (let i = 1; i < LATIN_FULL.length; i += 1) {
      const offset = y * (width * 4 + 1) + 1 + (3 + (i - 1) * 3) * 4;
      rows.set([255, 255, 255, 255], offset);
      rows.set(at(shades, (i + y) % 3), offset + 4);
    }
  }
  const chunk = (type: string, data: Buffer): Buffer => {
    const out = Buffer.alloc(data.length + 12);
    out.writeUInt32BE(data.length, 0);
    out.write(type, 4);
    out.set(data, 8);
    out.writeUInt32BE(crc32(out.subarray(4, data.length + 8)), data.length + 8);
    return out;
  };
  const header = Buffer.from([0, 0, 0, 0, 0, 0, 0, 0, 8, 6, 0, 0, 0]);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', header),
    chunk('IDAT', deflateSync(rows)),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}
