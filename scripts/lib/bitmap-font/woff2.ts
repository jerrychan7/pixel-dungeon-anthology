// 从原版的位图字体图生成带黑描边的彩色字体（COLRv0），写成 woff2。新写的，做法见
// docs/architecture/tech-stack.md 的「界面文字用的字体」一节。
//
// 一个图上像素是 100 个字体单位，em 是 sheet.base 个像素。每个字叠三种层：整个剪影涂黑；
// 不透明的、不是纯黑的像素用 CSS 的 color；灰色和半透明的像素再盖一层半透明的黑。

import { brotliCompressSync, constants } from 'node:zlib';
import { at, present } from '../../../src/shared/at.ts';
import { type FontSheet, LATIN_FULL, splitColumns } from '../../../src/shared/bitmap-font.ts';
import { decodePng, type Image } from './png.ts';

export const UNIT = 100;

/** WebKit 把控制字符 U+007F 画成空白，它的字形另外放一份在这里。 */
const KEY_ALIAS = { from: 0x7f, to: 0xe000 };

export type Contour = [number, number][];

export interface Glyph {
  readonly contours: Contour[];
  readonly advance: number;
}

/** 从每个顶点出发的边通向哪些顶点。顶点写成 `x,y`。 */
type Edges = Map<string, [number, number][]>;

/** 涂了的像素和没涂的像素之间的每条边。 */
function outline(on: (x: number, y: number) => boolean, width: number, height: number): Edges {
  const edges: Edges = new Map();
  const edge = (x0: number, y0: number, x1: number, y1: number): void => {
    const key = `${x0},${y0}`;
    edges.set(key, [...(edges.get(key) ?? []), [x1, y1]]);
  };
  const filled = (x: number, y: number): boolean =>
    x >= 0 && x < width && y >= 0 && y < height && on(x, y);
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      if (filled(x, y)) {
        if (!filled(x, y - 1)) edge(x, y, x + 1, y);
        if (!filled(x + 1, y)) edge(x + 1, y, x + 1, y + 1);
        if (!filled(x, y + 1)) edge(x + 1, y + 1, x, y + 1);
        if (!filled(x - 1, y)) edge(x, y + 1, x, y);
      }
    }
  }
  return edges;
}

/** 从 start 沿着边走一圈回到 start，走过的边从 edges 里去掉。 */
function walk(edges: Edges, start: string): Contour {
  const path: Contour = [];
  let key = start;
  do {
    const [fromX = 0, fromY = 0] = key.split(',').map(Number);
    path.push([fromX, fromY]);
    const list = present(edges.get(key), '轮廓的边');
    const [x, y] = present(list.pop(), '轮廓的边');
    if (list.length === 0) edges.delete(key);
    key = `${x},${y}`;
  } while (key !== start);
  return path;
}

/** 去掉直线中间的点。 */
function corners(path: Contour): Contour {
  return path.filter(([x, y], i) => {
    const [beforeX, beforeY] = at(path, (i + path.length - 1) % path.length);
    const [afterX, afterY] = at(path, (i + 1) % path.length);
    return !((beforeX === x && x === afterX) || (beforeY === y && y === afterY));
  });
}

/** 沿着涂了的像素的外沿走，返回各条闭合轮廓，只在拐弯处留点。坐标以字体单位计，y 向上。 */
export function trace(
  on: (x: number, y: number) => boolean,
  width: number,
  height: number,
  baseLine: number,
): Contour[] {
  const edges = outline(on, width, height);
  const contours: Contour[] = [];
  for (const start of edges.keys()) {
    while (edges.has(start)) {
      contours.push(corners(walk(edges, start)).map(([x, y]) => [x * UNIT, (baseLine - y) * UNIT]));
    }
  }
  return contours;
}

export interface ColorGlyphs {
  /** 第 0 个是缺字时用的空字形，接着按 LATIN_FULL 的顺序一个字一个，分层用的排在最后。 */
  readonly glyphs: Glyph[];
  /** 调色板里黑色的几种不透明度。 */
  readonly alphas: number[];
  /** 哪个字由哪些层叠成；层是字形编号和颜色编号，0xffff 是文字颜色。 */
  readonly layered: { readonly glyph: number; readonly layers: [number, number][] }[];
}

/** 这个像素上要盖多浓的黑。图里只应当有白、灰、黑，半透明的只应当是黑的。 */
function blackCover(data: Buffer, at: number): number {
  const red = data.readUInt8(at);
  const alpha = data.readUInt8(at + 3);
  if (alpha === 0) return 0;
  if (red !== data[at + 1] || red !== data[at + 2] || (alpha < 255 && red !== 0)) {
    throw new Error(
      `字体图里有不支持的颜色 rgba(${red}, ${data[at + 1]}, ${data[at + 2]}, ${alpha})。`,
    );
  }
  return alpha < 255 ? alpha : 255 - red;
}

/** 一个字在图上的那几列，和它在图上的位置。 */
interface Cell {
  readonly image: Image;
  readonly sheet: FontSheet;
  readonly left: number;
  readonly right: number;
}

function offsetOf(image: Image, x: number, y: number): number {
  return (y * image.width + x) * 4;
}

/** 这几列里满足 test 的像素的轮廓。test 收到像素在 data 里的起始下标。 */
function shape({ image, sheet, left, right }: Cell, test: (at: number) => boolean): Contour[] {
  return trace(
    (x, y) => left + x < image.width && test(offsetOf(image, left + x, y)),
    right - left,
    sheet.height,
    sheet.baseLine,
  );
}

/** 这个字要盖的几种黑，从淡到浓。 */
function coversOf({ image, sheet, left, right }: Cell): number[] {
  const covers = new Set<number>();
  for (let x = left; x < right && x < image.width; x += 1) {
    for (let y = 0; y < sheet.height; y += 1) {
      covers.add(blackCover(image.data, offsetOf(image, x, y)));
    }
  }
  covers.delete(0);
  return [...covers].toSorted((a, b) => a - b);
}

function buildGlyphs(image: Image, sheet: FontSheet): ColorGlyphs {
  if (image.height < sheet.height) {
    throw new Error(`${sheet.name}.png 只有 ${image.height} 行像素，要 ${sheet.height} 行。`);
  }
  const { data } = image;
  const columns = splitColumns(
    image.width,
    // 画布那边按 0x00000000 认分隔色；浏览器解码后，全透明像素的颜色都是 0。
    (x) =>
      Array.from({ length: sheet.height }, (_, y) => data[offsetOf(image, x, y) + 3]).every(
        (alpha) => alpha === 0,
      ),
    LATIN_FULL,
  );

  const glyphs: Glyph[] = [{ contours: [], advance: sheet.base * UNIT }];
  const extra: Glyph[] = [];
  const alphas = [255];
  const layered: ColorGlyphs['layered'] = [];
  for (const { char, left, right } of columns) {
    const advance = (right - left + sheet.tracking) * UNIT;
    if (advance < 0) {
      throw new Error(`${sheet.name}.png 里「${char}」的宽度比字距还小。`);
    }
    if (char === ' ') {
      glyphs.push({ contours: [], advance });
      continue;
    }
    const cell: Cell = { image, sheet, left, right };
    const id = glyphs.length;
    const text = shape(cell, (p) => data[p + 3] === 255 && data.readUInt8(p) > 0);
    glyphs.push({ contours: text, advance });

    const layers: [number, number][] = [];
    const addLayer = (contours: Contour[], color: number): void => {
      if (contours.length > 0) {
        layers.push([1 + columns.length + extra.length, color]);
        extra.push({ contours, advance });
      }
    };
    addLayer(
      shape(cell, (p) => data[p + 3] === 255),
      0,
    );
    if (text.length > 0) layers.push([id, 0xffff]);
    for (const cover of coversOf(cell)) {
      if (!alphas.includes(cover)) alphas.push(cover);
      // 不透明的纯黑已经由剪影那一层画了。
      const test = (p: number): boolean =>
        blackCover(data, p) === cover && !(data[p + 3] === 255 && data[p] === 0);
      addLayer(shape(cell, test), alphas.indexOf(cover));
    }
    layered.push({ glyph: id, layers });
  }
  return { glyphs: [...glyphs, ...extra], alphas, layered };
}

// 大端整数。负数按补码写。
function integers(size: 1 | 2 | 4): (...values: number[]) => Buffer {
  return (...values) => {
    const buffer = Buffer.alloc(values.length * size);
    values.forEach((value, i) => {
      buffer.writeUIntBE(value < 0 ? value + 2 ** (size * 8) : value, i * size, size);
    });
    return buffer;
  };
}
const u8 = integers(1);
const u16 = integers(2);
const u32 = integers(4);

/** 补零到 4 的整数倍。 */
function pad(buffer: Buffer): Buffer {
  return Buffer.concat([buffer, Buffer.alloc(-buffer.length & 3)]);
}

function bounds(points: Contour): [number, number, number, number] {
  // 不把整个数组展开传给 Math.min：几千个汉字的点数超过调用参数的上限。
  let [left, bottom, right, top] = [Infinity, Infinity, -Infinity, -Infinity];
  for (const [x, y] of points) {
    [left, bottom] = [Math.min(left, x), Math.min(bottom, y)];
    [right, top] = [Math.max(right, x), Math.max(top, y)];
  }
  return [left, bottom, right, top];
}

/** glyf 表里的一个字形。 */
function glyfEntry({ contours }: Glyph): Buffer {
  const points = contours.flat();
  if (points.length === 0) return Buffer.alloc(0);
  const delta = (values: number[]): number[] => values.map((v, i) => v - (values[i - 1] ?? 0));
  let end = -1;
  return pad(
    Buffer.concat([
      u16(contours.length, ...bounds(points)),
      u16(...contours.map((c) => (end += c.length))),
      u16(0),
      // 每个点的标志都是 1：在曲线上，坐标差用两个字节。
      u8(...points.map(() => 1)),
      u16(...delta(points.map(([x]) => x))),
      u16(...delta(points.map(([, y]) => y))),
    ]),
  );
}

/** 格式 4 的 cmap。codes 按从小到大排，每个对应一个字形编号。 */
function cmapTable(codes: readonly (readonly [number, number])[]): Buffer {
  // 编码和字形编号都连续的并成一段。最后要有一段 0xffff。
  const segments: { start: number; end: number; delta: number }[] = [];
  for (const [code, glyph] of codes) {
    const last = segments.at(-1);
    if (last !== undefined && last.end === code - 1 && last.delta === glyph - code) {
      last.end = code;
    } else {
      segments.push({ start: code, end: code, delta: glyph - code });
    }
  }
  segments.push({ start: 0xffff, end: 0xffff, delta: 1 });
  const count = segments.length;
  const search = 2 * 2 ** Math.floor(Math.log2(count));
  const subtable = Buffer.concat([
    u16(4, 16 + count * 8, 0, count * 2, search, Math.log2(search / 2), count * 2 - search),
    u16(...segments.map((s) => s.end)),
    u16(0),
    u16(...segments.map((s) => s.start)),
    u16(...segments.map((s) => s.delta)),
    u16(...segments.map(() => 0)),
  ]);
  return Buffer.concat([u16(0, 1, 3, 1), u32(12), subtable]);
}

function nameTable(family: string): Buffer {
  const names: [number, string][] = [
    [1, family],
    [2, 'Regular'],
    [3, family],
    [4, family],
    [6, family.replaceAll(' ', '')],
  ];
  const strings = names.map(([, text]) => Buffer.from(text, 'utf16le').swap16());
  let offset = 0;
  const records = names.map(([id], i) => {
    const { length } = at(strings, i);
    const record = u16(3, 1, 0x409, id, length, offset);
    offset += length;
    return record;
  });
  return Buffer.concat([u16(0, names.length, 6 + names.length * 12), ...records, ...strings]);
}

/** 整个字体的几个数。长度以字体单位计。 */
export interface FontMetrics {
  readonly name: string;
  readonly em: number;
  /** 基线以上、以下各多高，都是正数。 */
  readonly ascent: number;
  readonly descent: number;
  /** 字符编码和字形编号，编码从小到大，只能在 U+FFFF 以内。 */
  readonly codes: readonly (readonly [number, number])[];
  /** 另外放进字体的表，例如连写字母要的 GSUB。 */
  readonly tables?: ReadonlyMap<string, Buffer>;
}

function fontTables(
  { glyphs, alphas, layered }: ColorGlyphs,
  { name, em, ascent, descent, codes, tables }: FontMetrics,
): Map<string, Buffer> {
  const data = glyphs.map(glyfEntry);
  const loca = [0];
  for (const entry of data) loca.push(at(loca, loca.length - 1) + entry.length);
  const box = bounds(glyphs.flatMap((g) => g.contours.flat()));
  const maxAdvance = Math.max(...glyphs.map((g) => g.advance));
  // 字宽减去轮廓最右端，只算有轮廓的字形。
  const minRightBearing = Math.min(
    ...glyphs
      .filter((g) => g.contours.length > 0)
      .map((g) => g.advance - bounds(g.contours.flat())[2]),
  );

  const layers = layered.flatMap((l) => l.layers);
  let first = 0;
  const baseRecords = layered.map((l) => {
    const record = u16(l.glyph, first, l.layers.length);
    first += l.layers.length;
    return record;
  });

  return new Map([
    ...(tables ?? []),
    [
      'COLR',
      Buffer.concat([
        u16(0, layered.length),
        u32(14, 14 + layered.length * 6),
        u16(layers.length),
        ...baseRecords,
        ...layers.map((l) => u16(...l)),
      ]),
    ],
    [
      'CPAL',
      // 颜色按 B、G、R、A 存，全是黑的。
      Buffer.concat([
        u16(0, alphas.length, 1, alphas.length),
        u32(14),
        u16(0),
        ...alphas.map((a) => u8(0, 0, 0, a)),
      ]),
    ],
    [
      'OS/2',
      Buffer.concat([
        u16(4, maxAdvance, 400, 5, 0, ...Array<number>(11).fill(0)),
        Buffer.alloc(10),
        u32(1, 0, 0, 0),
        Buffer.from('NONE'),
        u16(0xc0, at(codes, 0)[0], at(codes, codes.length - 1)[0]),
        u16(ascent, -descent, 0, ascent, descent),
        u32(1, 0),
        u16(5 * UNIT, 7 * UNIT, 0, 32, 1),
      ]),
    ],
    ['cmap', cmapTable(codes)],
    ['glyf', Buffer.concat(data)],
    [
      'head',
      // 创建和修改时间固定写 0，同样的图才能生成同样的字节。
      Buffer.concat([
        u32(0x10000, 0x10000, 0, 0x5f0f3cf5),
        u16(0b1011, em),
        Buffer.alloc(16),
        u16(...box, 0, em / UNIT, 2, 1, 0),
      ]),
    ],
    [
      'hhea',
      Buffer.concat([
        u32(0x10000),
        u16(ascent, -descent, 0, maxAdvance, 0, minRightBearing, box[2], 1, 0, 0, 0, 0, 0, 0, 0),
        u16(glyphs.length),
      ]),
    ],
    [
      'hmtx',
      Buffer.concat(
        glyphs.map((g) => u16(g.advance, g.contours.length > 0 ? bounds(g.contours.flat())[0] : 0)),
      ),
    ],
    ['loca', u32(...loca)],
    [
      'maxp',
      Buffer.concat([
        u32(0x10000),
        u16(
          glyphs.length,
          Math.max(...glyphs.map((g) => g.contours.flat().length)),
          Math.max(...glyphs.map((g) => g.contours.length)),
        ),
        u16(0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0),
      ]),
    ],
    ['name', nameTable(name)],
    ['post', Buffer.concat([u32(0x30000, 0), u16(-UNIT, UNIT), u32(0, 0, 0, 0, 0)])],
  ]);
}

function checksum(buffer: Buffer): number {
  const padded = pad(buffer);
  let sum = 0;
  for (let i = 0; i < padded.length; i += 4) sum = (sum + padded.readUInt32BE(i)) >>> 0;
  return sum;
}

/** 拼出 TrueType 文件，只用来算 head 里的校验和与 woff2 头里的原始大小。 */
function sfnt(tables: [string, Buffer][]): Buffer {
  let offset = 12 + tables.length * 16;
  const directory = tables.map(([tag, table]) => {
    const record = Buffer.concat([Buffer.from(tag), u32(checksum(table), offset, table.length)]);
    offset += pad(table).length;
    return record;
  });
  const power = 2 ** Math.floor(Math.log2(tables.length));
  return Buffer.concat([
    u32(0x10000),
    u16(tables.length, power * 16, Math.log2(power), (tables.length - power) * 16),
    ...directory,
    ...tables.map(([, table]) => pad(table)),
  ]);
}

// woff2 给常见的表名规定了编号。
const KNOWN_TAGS: Readonly<Record<string, number>> = {
  cmap: 0,
  head: 1,
  hhea: 2,
  hmtx: 3,
  maxp: 4,
  name: 5,
  'OS/2': 6,
  post: 7,
  glyf: 10,
  loca: 11,
  GDEF: 26,
  GPOS: 27,
  GSUB: 28,
  COLR: 34,
  CPAL: 35,
};

/** woff2 的变长整数：每个字节 7 位，除最后一个字节外最高位是 1。 */
function base128(value: number): Buffer {
  const bytes = [value & 127];
  for (let rest = value >>> 7; rest > 0; rest >>>= 7) bytes.unshift((rest & 127) | 128);
  return u8(...bytes);
}

function woff2(tables: [string, Buffer][]): Buffer {
  const size = sfnt(tables).length;
  // glyf 和 loca 不做变换（变换版本 3，写在最高两位），所有表接在一起用 Brotli 压。
  const directory = Buffer.concat(
    tables.map(([tag, table]) =>
      Buffer.concat([
        u8(
          present(KNOWN_TAGS[tag], `表 ${tag} 的编号`) |
            (tag === 'glyf' || tag === 'loca' ? 0xc0 : 0),
        ),
        base128(table.length),
      ]),
    ),
  );
  const body = Buffer.concat(tables.map(([, table]) => table));
  const packed = brotliCompressSync(body, {
    params: {
      [constants.BROTLI_PARAM_MODE]: constants.BROTLI_MODE_FONT,
      [constants.BROTLI_PARAM_QUALITY]: constants.BROTLI_MAX_QUALITY,
      [constants.BROTLI_PARAM_SIZE_HINT]: body.length,
    },
  });
  const total = 48 + directory.length + packed.length;
  return pad(
    Buffer.concat([
      Buffer.from('wOF2'),
      u32(0x10000, total + (-total & 3)),
      u16(tables.length, 0),
      u32(size, packed.length),
      u16(1, 0),
      u32(0, 0, 0, 0, 0),
      directory,
      packed,
    ]),
  );
}

/** 把字形写成一个 woff2 字体。同样的输入得到同样的字节。 */
export function encodeColorFont(glyphs: ColorGlyphs, metrics: FontMetrics): Buffer {
  const tables = fontTables(glyphs, metrics);
  const sorted = [...tables].toSorted(([a], [b]) => (a < b ? -1 : 1));
  const head = present(tables.get('head'), 'head 表');
  head.writeUInt32BE((0xb1b0afba - checksum(sfnt(sorted)) + 2 ** 32) % 2 ** 32, 8);
  return woff2(sorted);
}

/** 原版字体图的字：按 LATIN_FULL 的次序编号，钥匙符号另外多一个编码。 */
function sheetCodes(): [number, number][] {
  const codes = Array.from({ length: LATIN_FULL.length }, (_, i): [number, number] => [
    LATIN_FULL.charCodeAt(i),
    i + 1,
  ]);
  const alias = present(
    codes.find(([code]) => code === KEY_ALIAS.from),
    '钥匙符号',
  );
  codes.push([KEY_ALIAS.to, alias[1]]);

  return codes;
}

/** png 是 sheet 对应的那张字体图的文件内容。同样的输入得到同样的字节。 */
export function buildWoff2(png: Buffer, sheet: FontSheet): Buffer {
  return encodeColorFont(buildGlyphs(decodePng(png), sheet), {
    name: `Pixel Dungeon ${sheet.name}`,
    em: sheet.base * UNIT,
    ascent: sheet.baseLine * UNIT,
    descent: (sheet.height - sheet.baseLine) * UNIT,
    codes: sheetCodes(),
  });
}
