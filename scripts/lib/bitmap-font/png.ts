// 读原版的字体图。只支持它们用的格式：8 位 RGBA、不隔行。新写的。

import { inflateSync } from 'node:zlib';

export interface Image {
  readonly width: number;
  readonly height: number;
  /** 从左到右、从上到下，每个像素四个字节 R、G、B、A。 */
  readonly data: Buffer;
}

const SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function paeth(left: number, up: number, upLeft: number): number {
  const guess = left + up - upLeft;
  const a = Math.abs(guess - left);
  const b = Math.abs(guess - up);
  const c = Math.abs(guess - upLeft);
  return a <= b && a <= c ? left : b <= c ? up : upLeft;
}

/** 把每行前面带一个过滤方式字节的数据还原成像素。 */
function unfilter(raw: Buffer, width: number, height: number): Buffer {
  const stride = width * 4;
  if (raw.length !== (stride + 1) * height) {
    throw new Error('PNG 的像素数据长度和宽高对不上。');
  }
  const data = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y += 1) {
    const filter = raw.readUInt8(y * (stride + 1));
    for (let i = 0; i < stride; i += 1) {
      const at = y * stride + i;
      const left = i >= 4 ? data.readUInt8(at - 4) : 0;
      const up = y > 0 ? data.readUInt8(at - stride) : 0;
      const upLeft = i >= 4 && y > 0 ? data.readUInt8(at - stride - 4) : 0;
      const predicted = [0, left, up, (left + up) >> 1, paeth(left, up, upLeft)][filter];
      if (predicted === undefined) {
        throw new Error(`PNG 里有不认识的过滤方式 ${filter}。`);
      }
      // Buffer 写入时只留低 8 位。
      data[at] = raw.readUInt8(y * (stride + 1) + 1 + i) + predicted;
    }
  }
  return data;
}

export function decodePng(file: Buffer): Image {
  if (!file.subarray(0, 8).equals(SIGNATURE)) {
    throw new Error('不是 PNG。');
  }
  let width = 0;
  let height = 0;
  const idat: Buffer[] = [];
  for (let at = 8; at < file.length;) {
    const length = file.readUInt32BE(at);
    const type = file.toString('latin1', at + 4, at + 8);
    const chunk = file.subarray(at + 8, at + 8 + length);
    if (type === 'IHDR') {
      width = chunk.readUInt32BE(0);
      height = chunk.readUInt32BE(4);
      if (chunk[8] !== 8 || chunk[9] !== 6 || chunk[12] !== 0) {
        throw new Error('只支持 8 位 RGBA、不隔行的 PNG。');
      }
    } else if (type === 'IDAT') {
      idat.push(chunk);
    }
    at += length + 12;
  }

  return { width, height, data: unfilter(inflateSync(Buffer.concat(idat)), width, height) };
}
