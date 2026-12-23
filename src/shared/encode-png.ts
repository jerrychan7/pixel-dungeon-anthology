// 把原始像素写成 8 位 RGBA 的 PNG。新写的。
//
// 页面从大图切出的小图用它写成文件，再按网址和平常的图片一样交给浏览器。不经过二维画布：
// 画布内部会预先乘透明度，写出来的半透明像素和原来的不一样。

/** 从左到右、从上到下，每个像素四个字节 R、G、B、A，没有预先乘透明度。 */
export interface RawImage {
  readonly width: number;
  readonly height: number;
  readonly data: Uint8Array;
}

/** 浏览器没有 CompressionStream。encodePng 用不了，重试没有用。 */
export class NoCompressionError extends Error {
  override readonly name = 'NoCompressionError';
}

/** 启动时调用，缺了就抛错，不再下载图片。 */
export function requireCompression(): void {
  if (typeof CompressionStream === 'undefined') {
    throw new NoCompressionError('浏览器不支持 CompressionStream，图片切不出来。');
  }
}

const CRC = Uint32Array.from({ length: 256 }, (_, byte) => {
  let value = byte;
  for (let bit = 0; bit < 8; bit += 1) {
    value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
  }
  return value >>> 0;
});

function crc32(data: Uint8Array): number {
  let crc = 0xffffffff;
  for (const byte of data) {
    crc = (CRC[(crc ^ byte) & 0xff] ?? 0) ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type: string, content: Uint8Array): Uint8Array<ArrayBuffer> {
  const out = new Uint8Array(content.length + 12);
  const view = new DataView(out.buffer);
  view.setUint32(0, content.length);
  out.set(
    Array.from(type, (char) => char.charCodeAt(0)),
    4,
  );
  out.set(content, 8);
  view.setUint32(content.length + 8, crc32(out.subarray(4, content.length + 8)));
  return out;
}

export async function encodePng({ width, height, data }: RawImage): Promise<Blob> {
  const stride = width * 4;
  // 每行前面一个过滤方式字节，0 是不过滤。
  const rows = new Uint8Array((stride + 1) * height);
  for (let y = 0; y < height; y += 1) {
    rows.set(data.subarray(y * stride, (y + 1) * stride), y * (stride + 1) + 1);
  }
  const compressed = new Response(
    new Blob([rows]).stream().pipeThrough(new CompressionStream('deflate')),
  );
  const header = new Uint8Array(13);
  const view = new DataView(header.buffer);
  view.setUint32(0, width);
  view.setUint32(4, height);
  header.set([8, 6], 8);
  return new Blob(
    [
      new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
      chunk('IHDR', header),
      chunk('IDAT', new Uint8Array(await compressed.arrayBuffer())),
      chunk('IEND', new Uint8Array()),
    ],
    { type: 'image/png' },
  );
}
