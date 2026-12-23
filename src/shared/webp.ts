// 解无损 WebP（VP8L 码流）。新写的。
//
// 页面的后备办法：浏览器读回的大图像素和原图不一样时（防指纹设置会改读回的值），用它直接从文件解，
// 不经过浏览器的画布。见 [atlas-images.ts](/src/platform/atlas-images.ts)。平常不下载。格式见 https://developers.google.com/speed/webp/docs/webp_lossless_bitstream_specification。
// 只解静态的无损图片，有损和动画的文件抛错。像素在内部按 0xAARRGGBB 存在 Uint32Array 里。

import { at, present } from './at';
import type { RawImage } from './encode-png';

// 下面读带类型数组时下标都由图的宽高算出，读越界只会得到 0。
const get = (array: Int32Array | Uint32Array, index: number): number => array[index] ?? 0;

/** 位从每个字节的最低位开始读。 */
class Bits {
  private position = 0;
  private readonly data: Uint8Array;

  constructor(data: Uint8Array) {
    this.data = data;
  }

  bit(): number {
    const byte = this.data[this.position >>> 3];
    if (byte === undefined) {
      throw new Error('WebP 的数据不完整。');
    }
    const value = (byte >>> (this.position & 7)) & 1;
    this.position += 1;
    return value;
  }

  read(count: number): number {
    let value = 0;
    for (let i = 0; i < count; i += 1) {
      value |= this.bit() << i;
    }
    return value >>> 0;
  }
}

/** 范式哈夫曼码：每种码长有几个字，以及按码长、再按字的大小排好的字。 */
interface Code {
  readonly counts: Int32Array;
  readonly symbols: Int32Array;
}

function buildCode(lengths: Int32Array): Code {
  const counts = new Int32Array(16);
  for (const length of lengths) {
    counts[length] = get(counts, length) + 1;
  }
  counts[0] = 0;
  const offsets = new Int32Array(16);
  for (let length = 1; length < 16; length += 1) {
    offsets[length] = get(offsets, length - 1) + get(counts, length - 1);
  }
  const symbols = new Int32Array(lengths.length);
  lengths.forEach((length, symbol) => {
    if (length > 0) {
      symbols[get(offsets, length)] = symbol;
      offsets[length] = get(offsets, length) + 1;
    }
  });
  return { counts, symbols };
}

function decode(bits: Bits, { counts, symbols }: Code): number {
  let total = 0;
  for (let length = 1; length < 16; length += 1) {
    total += get(counts, length);
  }
  // 只有一个字时不占位。
  if (total === 1) {
    return get(symbols, 0);
  }
  let code = 0;
  let first = 0;
  let index = 0;
  for (let length = 1; length < 16; length += 1) {
    code |= bits.bit();
    const count = get(counts, length);
    if (code - first < count) {
      return get(symbols, index + code - first);
    }
    index += count;
    first = (first + count) << 1;
    code <<= 1;
  }
  throw new Error('WebP 里有解不出的码。');
}

const CODE_LENGTH_ORDER = [17, 18, 0, 1, 2, 3, 4, 5, 16, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];

function readLengths(bits: Bits, alphabet: number): Int32Array {
  const lengths = new Int32Array(alphabet);
  if (bits.read(1) === 1) {
    const two = bits.read(1) === 1;
    lengths[bits.read(bits.read(1) === 1 ? 8 : 1)] = 1;
    if (two) {
      lengths[bits.read(8)] = 1;
    }
    return lengths;
  }
  const codeLengths = new Int32Array(19);
  const used = 4 + bits.read(4);
  for (let i = 0; i < used; i += 1) {
    codeLengths[at(CODE_LENGTH_ORDER, i)] = bits.read(3);
  }
  const code = buildCode(codeLengths);
  let remaining = bits.read(1) === 1 ? 2 + bits.read(2 + 2 * bits.read(3)) : alphabet;
  let previous = 8;
  for (let symbol = 0; symbol < alphabet && remaining > 0; remaining -= 1) {
    const value = decode(bits, code);
    if (value < 16) {
      lengths[symbol] = value;
      symbol += 1;
      previous = value || previous;
    } else {
      // 16 重复上一个非零的长度，17 和 18 是一串零。
      const repeat = bits.read(at([2, 3, 7], value - 16)) + at([3, 3, 11], value - 16);
      lengths.fill(value === 16 ? previous : 0, symbol, symbol + repeat);
      symbol += repeat;
    }
  }
  return lengths;
}

/** 长度和距离共用的写法：小的直接是值，大的后面跟着额外的位。 */
function extended(bits: Bits, code: number): number {
  if (code < 4) {
    return code + 1;
  }
  const extra = (code - 2) >> 1;
  return ((2 + (code & 1)) << extra) + bits.read(extra) + 1;
}

// 前 120 个距离码指当前像素附近的位置：每两个数是往左几列、往上几行。
const NEARBY = [
  0, 1, 1, 0, 1, 1, -1, 1, 0, 2, 2, 0, 1, 2, -1, 2, 2, 1, -2, 1, 2, 2, -2, 2, 0, 3, 3, 0, 1, 3, -1,
  3, 3, 1, -3, 1, 2, 3, -2, 3, 3, 2, -3, 2, 0, 4, 4, 0, 1, 4, -1, 4, 4, 1, -4, 1, 3, 3, -3, 3, 2, 4,
  -2, 4, 4, 2, -4, 2, 0, 5, 3, 4, -3, 4, 4, 3, -4, 3, 5, 0, 1, 5, -1, 5, 5, 1, -5, 1, 2, 5, -2, 5,
  5, 2, -5, 2, 4, 4, -4, 4, 3, 5, -3, 5, 5, 3, -5, 3, 0, 6, 6, 0, 1, 6, -1, 6, 6, 1, -6, 1, 2, 6,
  -2, 6, 6, 2, -6, 2, 4, 5, -4, 5, 5, 4, -5, 4, 3, 6, -3, 6, 6, 3, -6, 3, 0, 7, 7, 0, 1, 7, -1, 7,
  5, 5, -5, 5, 7, 1, -7, 1, 4, 6, -4, 6, 6, 4, -6, 4, 2, 7, -2, 7, 7, 2, -7, 2, 3, 7, -3, 7, 7, 3,
  -7, 3, 5, 6, -5, 6, 6, 5, -6, 5, 8, 0, 4, 7, -4, 7, 7, 4, -7, 4, 8, 1, 8, 2, 6, 6, -6, 6, 8, 3, 5,
  7, -5, 7, 7, 5, -7, 5, 8, 4, 6, 7, -6, 7, 7, 6, -7, 6, 8, 5, 7, 7, -7, 7, 8, 6, 8, 7,
];

function distanceOf(code: number, width: number): number {
  if (code > 120) {
    return code - 120;
  }
  const x = at(NEARBY, (code - 1) * 2);
  const y = at(NEARBY, (code - 1) * 2 + 1);
  return Math.max(1, x + y * width);
}

const subsampled = (size: number, bits: number): number => (size + (1 << bits) - 1) >> bits;

/** 一组五个码：绿和长度、红、蓝、透明度、距离。 */
interface Group {
  readonly green: Code;
  readonly red: Code;
  readonly blue: Code;
  readonly alpha: Code;
  readonly distance: Code;
}

function readGroup(bits: Bits, cacheSize: number): Group {
  const code = (alphabet: number): Code => buildCode(readLengths(bits, alphabet));
  return {
    green: code(256 + 24 + cacheSize),
    red: code(256),
    blue: code(256),
    alpha: code(256),
    distance: code(40),
  };
}

/** 读一张熵编码的图。只有主图可以分块用不同的码组。 */
function readEntropyImage(bits: Bits, width: number, height: number, main: boolean): Uint32Array {
  const cacheBits = bits.read(1) === 1 ? bits.read(4) : 0;
  if (cacheBits > 11) {
    throw new Error('WebP 的颜色缓存太大。');
  }
  let blockBits = 0;
  let blocks: Uint32Array | null = null;
  let groupCount = 1;
  if (main && bits.read(1) === 1) {
    blockBits = bits.read(3) + 2;
    blocks = readEntropyImage(
      bits,
      subsampled(width, blockBits),
      subsampled(height, blockBits),
      false,
    ).map((pixel) => (pixel >>> 8) & 0xffff);
    groupCount = blocks.reduce((max, group) => Math.max(max, group), 0) + 1;
  }
  const cacheSize = cacheBits > 0 ? 1 << cacheBits : 0;
  const groups = Array.from({ length: groupCount }, () => readGroup(bits, cacheSize));
  const cache = new Uint32Array(cacheSize);
  const remember = (pixel: number): void => {
    if (cacheSize > 0) {
      cache[Math.imul(0x1e35a7bd, pixel) >>> (32 - cacheBits)] = pixel;
    }
  };

  const pixels = new Uint32Array(width * height);
  const blockWidth = subsampled(width, blockBits);
  for (let i = 0; i < pixels.length;) {
    const group = at(
      groups,
      blocks === null
        ? 0
        : get(
            blocks,
            (Math.floor(i / width) >> blockBits) * blockWidth + ((i % width) >> blockBits),
          ),
    );
    const symbol = decode(bits, group.green);
    if (symbol >= 256 && symbol < 280) {
      const length = extended(bits, symbol - 256);
      const distance = distanceOf(extended(bits, decode(bits, group.distance)), width);
      if (distance > i || i + length > pixels.length) {
        throw new Error('WebP 里的复制超出了图片。');
      }
      for (let n = 0; n < length; n += 1, i += 1) {
        const pixel = get(pixels, i - distance);
        pixels[i] = pixel;
        remember(pixel);
      }
      continue;
    }
    let pixel: number;
    if (symbol < 256) {
      const red = decode(bits, group.red);
      const blue = decode(bits, group.blue);
      const alpha = decode(bits, group.alpha);
      pixel = ((alpha << 24) | (red << 16) | (symbol << 8) | blue) >>> 0;
    } else {
      pixel = get(cache, symbol - 280);
    }
    pixels[i] = pixel;
    remember(pixel);
    i += 1;
  }
  return pixels;
}

/** 每个通道分别相加，超过 255 的部分丢掉。 */
function add(a: number, b: number): number {
  const high = ((a & 0xff00ff00) >>> 0) + ((b & 0xff00ff00) >>> 0);
  const low = (a & 0x00ff00ff) + (b & 0x00ff00ff);
  return ((high & 0xff00ff00) | (low & 0x00ff00ff)) >>> 0;
}

const average = (a: number, b: number): number => (((a ^ b) & 0xfefefefe) >>> 1) + (a & b);

/** 四个通道分别算。 */
function channels(map: (shift: number) => number): number {
  return ((map(24) << 24) | (map(16) << 16) | (map(8) << 8) | map(0)) >>> 0;
}

const channel = (pixel: number, shift: number): number => (pixel >>> shift) & 0xff;
const clamp = (value: number): number => (value < 0 ? 0 : value > 255 ? 255 : value);

/** 左和上哪个更接近「左 + 上 − 左上」。 */
function select(left: number, up: number, upLeft: number): number {
  let towardLeft = 0;
  let towardUp = 0;
  for (let shift = 0; shift < 32; shift += 8) {
    towardLeft += Math.abs(channel(up, shift) - channel(upLeft, shift));
    towardUp += Math.abs(channel(left, shift) - channel(upLeft, shift));
  }
  return towardLeft < towardUp ? left : up;
}

function predict(mode: number, l: number, t: number, tr: number, tl: number): number {
  switch (mode) {
    case 1:
      return l;
    case 2:
      return t;
    case 3:
      return tr;
    case 4:
      return tl;
    case 5:
      return average(average(l, tr), t);
    case 6:
      return average(l, tl);
    case 7:
      return average(l, t);
    case 8:
      return average(tl, t);
    case 9:
      return average(t, tr);
    case 10:
      return average(average(l, tl), average(t, tr));
    case 11:
      return select(l, t, tl);
    case 12:
      return channels((s) => clamp(channel(l, s) + channel(t, s) - channel(tl, s)));
    case 13: {
      const middle = average(l, t);
      return channels((s) =>
        clamp(channel(middle, s) + Math.trunc((channel(middle, s) - channel(tl, s)) / 2)),
      );
    }
    default:
      return 0xff000000;
  }
}

/** 把一种变换倒回去。width 是这种变换读到它时的图宽。 */
type Inverse = (pixels: Uint32Array) => Uint32Array;

function predictorTransform(bits: Bits, width: number, height: number): Inverse {
  const size = bits.read(3) + 2;
  const across = subsampled(width, size);
  const modes = readEntropyImage(bits, across, subsampled(height, size), false);
  return (pixels) => {
    for (let i = 0; i < pixels.length; i += 1) {
      const x = i % width;
      const y = (i - x) / width;
      let predicted: number;
      if (i === 0) {
        predicted = 0xff000000;
      } else if (y === 0) {
        predicted = get(pixels, i - 1);
      } else if (x === 0) {
        predicted = get(pixels, i - width);
      } else {
        const mode = (get(modes, (y >> size) * across + (x >> size)) >>> 8) & 0xf;
        // 最右一列的右上角取的是本行最左边的像素，下标正好是 i - width + 1。
        predicted = predict(
          mode,
          get(pixels, i - 1),
          get(pixels, i - width),
          get(pixels, i - width + 1),
          get(pixels, i - width - 1),
        );
      }
      pixels[i] = add(get(pixels, i), predicted);
    }
    return pixels;
  };
}

const signed = (value: number): number => (value << 24) >> 24;
const delta = (factor: number, color: number): number => (signed(factor) * signed(color)) >> 5;

function colorTransform(bits: Bits, width: number, height: number): Inverse {
  const size = bits.read(3) + 2;
  const across = subsampled(width, size);
  const elements = readEntropyImage(bits, across, subsampled(height, size), false);
  return (pixels) =>
    pixels.map((pixel, i) => {
      const x = i % width;
      const element = get(elements, (((i - x) / width) >> size) * across + (x >> size));
      const green = channel(pixel, 8);
      const red = (channel(pixel, 16) + delta(element, green)) & 0xff;
      const blue =
        (channel(pixel, 0) + delta(element >>> 8, green) + delta(element >>> 16, red)) & 0xff;
      return ((pixel & 0xff00ff00) | (red << 16) | blue) >>> 0;
    });
}

const subtractGreen: Inverse = (pixels) =>
  pixels.map((pixel) => {
    const green = channel(pixel, 8);
    return add(pixel, (green << 16) | green);
  });

/** 调色板。颜色少时几个像素的下标挤在一个像素的绿色里，主图因此变窄。 */
function paletteTransform(bits: Bits, width: number): { inverse: Inverse; width: number } {
  const count = bits.read(8) + 1;
  const palette = readEntropyImage(bits, count, 1, false);
  for (let i = 1; i < count; i += 1) {
    palette[i] = add(get(palette, i), get(palette, i - 1));
  }
  const packing = count > 16 ? 0 : count > 4 ? 1 : count > 2 ? 2 : 3;
  const packedWidth = subsampled(width, packing);
  const indexBits = 8 >> packing;
  return {
    width: packedWidth,
    inverse: (pixels) => {
      const out = new Uint32Array((pixels.length / packedWidth) * width);
      for (let i = 0; i < out.length; i += 1) {
        const x = i % width;
        const packed = channel(get(pixels, ((i - x) / width) * packedWidth + (x >> packing)), 8);
        const index = (packed >> ((x & ((1 << packing) - 1)) * indexBits)) & ((1 << indexBits) - 1);
        out[i] = palette[index] ?? 0;
      }
      return out;
    },
  };
}

function decodeStream(data: Uint8Array): RawImage {
  const bits = new Bits(data);
  if (bits.read(8) !== 0x2f) {
    throw new Error('不是无损 WebP 的码流。');
  }
  const width = bits.read(14) + 1;
  const height = bits.read(14) + 1;
  // 一位「用到透明度」的提示，三位版本号。
  if (bits.read(4) >> 1 !== 0) {
    throw new Error('不认识的 WebP 版本。');
  }

  const inverses: Inverse[] = [];
  let coded = width;
  while (bits.read(1) === 1) {
    const type = bits.read(2);
    if (type === 0) {
      inverses.push(predictorTransform(bits, coded, height));
    } else if (type === 1) {
      inverses.push(colorTransform(bits, coded, height));
    } else if (type === 2) {
      inverses.push(subtractGreen);
    } else {
      const palette = paletteTransform(bits, coded);
      inverses.push(palette.inverse);
      coded = palette.width;
    }
  }
  const pixels = inverses.reduceRight(
    (image, inverse) => inverse(image),
    readEntropyImage(bits, coded, height, true),
  );

  const rgba = new Uint8Array(width * height * 4);
  const view = new DataView(rgba.buffer);
  pixels.forEach((pixel, i) => {
    // 循环左移 8 位，从 ARGB 变成 RGBA。
    view.setUint32(i * 4, ((pixel << 8) | (pixel >>> 24)) >>> 0);
  });
  return { width, height, data: rgba };
}

export function decodeWebp(file: Uint8Array): RawImage {
  const tag = (offset: number): string => String.fromCharCode(...file.subarray(offset, offset + 4));
  if (tag(0) !== 'RIFF' || tag(8) !== 'WEBP') {
    throw new Error('不是 WebP。');
  }
  const view = new DataView(file.buffer, file.byteOffset, file.byteLength);
  let stream: Uint8Array | undefined;
  for (let offset = 12; offset + 8 <= file.length;) {
    const length = view.getUint32(offset + 4, true);
    if (tag(offset) === 'VP8L') {
      stream = file.subarray(offset + 8, offset + 8 + length);
    }
    // 每个块补到偶数长。
    offset += 8 + length + (length & 1);
  }
  return decodeStream(present(stream, '无损的 VP8L 数据'));
}
