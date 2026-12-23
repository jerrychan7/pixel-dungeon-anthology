import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { brotliDecompressSync } from 'node:zlib';
import { describe, expect, test } from 'vitest';
import { at, present } from '../../../src/shared/at.ts';
import { FONT_SHEETS, LATIN_FULL, splitColumns } from '../../../src/shared/bitmap-font.ts';
import { decodePng, type Image } from './png.ts';
import { fontPng } from './test-png.ts';
import { buildWoff2 } from './woff2.ts';

const SHEETS = Object.values(FONT_SHEETS);
const ASSETS = fileURLToPath(
  new URL('../../../pd.ignore/original/pixel-dungeon/assets/', import.meta.url),
);

// 按测试自己的需要读 woff2：表目录、整块 Brotli，glyf 和 loca 没有做变换。
function readFont(woff2: Buffer) {
  const tags: Record<number, string> = {
    0: 'cmap',
    1: 'head',
    2: 'hhea',
    3: 'hmtx',
    4: 'maxp',
    5: 'name',
    6: 'OS/2',
    7: 'post',
    10: 'glyf',
    11: 'loca',
    34: 'COLR',
    35: 'CPAL',
  };
  let cursor = 48;
  const directory = Array.from({ length: woff2.readUInt16BE(12) }, () => {
    const flags = woff2.readUInt8(cursor++);
    const tag = present(tags[flags & 63], '表名');
    let length = 0;
    let byte: number;
    do {
      byte = woff2.readUInt8(cursor++);
      length = length * 128 + (byte & 127);
    } while (byte & 128);
    // 最高两位是变换版本。
    return { tag, length, transform: flags >> 6 };
  });
  const body = brotliDecompressSync(woff2.subarray(cursor, cursor + woff2.readUInt32BE(20)));
  let offset = 0;
  const tables = new Map(
    directory.map(({ tag, length }) => [tag, body.subarray(offset, (offset += length))]),
  );
  const table = (tag: string): Buffer => present(tables.get(tag), tag);

  const cmap = table('cmap').subarray(12);
  const segments = cmap.readUInt16BE(6) / 2;
  const chars = new Map<number, number>();
  for (let i = 0; i < segments - 1; i += 1) {
    const end = cmap.readUInt16BE(14 + i * 2);
    const start = cmap.readUInt16BE(16 + segments * 2 + i * 2);
    const delta = cmap.readUInt16BE(16 + segments * 4 + i * 2);
    for (let code = start; code <= end; code += 1) chars.set(code, (code + delta) & 0xffff);
  }

  const contours = (glyph: number): [number, number][][] => {
    const start = table('loca').readUInt32BE(glyph * 4);
    const data = table('glyf').subarray(start, table('loca').readUInt32BE(glyph * 4 + 4));
    if (data.length === 0) return [];
    const ends = Array.from({ length: data.readInt16BE(0) }, (_, i) =>
      data.readUInt16BE(10 + i * 2),
    );
    const count = at(ends, ends.length - 1) + 1;
    const xAt = 12 + ends.length * 2 + count;
    let x = 0;
    let y = 0;
    const points = Array.from({ length: count }, (_, i): [number, number] => {
      x += data.readInt16BE(xAt + i * 2);
      y += data.readInt16BE(xAt + count * 2 + i * 2);
      return [x, y];
    });
    return ends.map((end, i) => points.slice(i === 0 ? 0 : at(ends, i - 1) + 1, end + 1));
  };

  const colr = table('COLR');
  const layers = new Map<number, [number, number][]>();
  for (let i = 0; i < colr.readUInt16BE(2); i += 1) {
    const record = 14 + i * 6;
    const first = colr.readUInt16BE(record + 2);
    layers.set(
      colr.readUInt16BE(record),
      Array.from({ length: colr.readUInt16BE(record + 4) }, (_, j) => {
        const layer = colr.readUInt32BE(8) + (first + j) * 4;
        return [colr.readUInt16BE(layer), colr.readUInt16BE(layer + 2)];
      }),
    );
  }

  return {
    directory,
    tables,
    table,
    compressedEnd: cursor + woff2.readUInt32BE(20),
    chars,
    contours,
    layers,
    advance: (glyph: number) => table('hmtx').readUInt16BE(glyph * 4),
    alpha: (color: number) => table('CPAL').readUInt8(14 + color * 4 + 3),
    em: table('head').readUInt16BE(18),
    ascent: table('hhea').readInt16BE(4),
    descent: -table('hhea').readInt16BE(6),
    lineGap: table('hhea').readInt16BE(8),
  };
}

// 点是不是在轮廓里（非零环绕）。
function inside(contours: [number, number][][], x: number, y: number): boolean {
  let winding = 0;
  for (const contour of contours) {
    contour.forEach(([x0, y0], i) => {
      const [x1, y1] = at(contour, (i + 1) % contour.length);
      if (x0 === x1 && x0 > x && y0 <= y !== y1 <= y) winding += y1 > y0 ? 1 : -1;
    });
  }
  return winding !== 0;
}

/** 把字体里的一个字按白色文字画回像素，和图上 left 起的那几列逐个比，返回不一样的像素数。 */
function differences(
  font: ReturnType<typeof readFont>,
  glyph: number,
  image: Image,
  columns: { left: number; right: number },
  { baseLine, height }: (typeof SHEETS)[number],
): number {
  const layers = (font.layers.get(glyph) ?? []).map(([id, color]) => ({
    contours: font.contours(id),
    value: color === 0xffff ? 255 : 0,
    alpha: color === 0xffff ? 255 : font.alpha(color),
  }));
  let different = 0;
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < columns.right - columns.left; x += 1) {
      let gray = 0;
      let alpha = 0;
      for (const layer of layers) {
        if (inside(layer.contours, x * 100 + 50, (baseLine - y) * 100 - 50)) {
          const a = layer.alpha / 255;
          const out = a + (alpha / 255) * (1 - a);
          gray = (layer.value * a + gray * (alpha / 255) * (1 - a)) / out;
          alpha = out * 255;
        }
      }
      const start = (y * image.width + columns.left + x) * 4;
      const expected = image.data.subarray(start, start + 4);
      const actual = [gray, gray, gray, alpha].map(Math.round);
      if (expected[3] === 0 ? actual[3] !== 0 : !expected.equals(Buffer.from(actual))) {
        different += 1;
      }
    }
  }
  return different;
}

function columnsOf(image: Image, height: number) {
  return splitColumns(
    image.width,
    (x) =>
      Array.from({ length: height }, (_, y) => image.data[(y * image.width + x) * 4 + 3]).every(
        (a) => a === 0,
      ),
    LATIN_FULL,
  );
}

function check(png: Buffer, sheet: (typeof SHEETS)[number]): void {
  const image = decodePng(png);
  const font = readFont(buildWoff2(png, sheet));
  const columns = columnsOf(image, sheet.height);

  expect(columns).toHaveLength(96);
  expect([font.em, font.ascent, font.descent, font.lineGap]).toEqual([
    sheet.base * 100,
    sheet.baseLine * 100,
    (sheet.height - sheet.baseLine) * 100,
    0,
  ]);
  expect([...font.chars.keys()]).toEqual([...Array.from({ length: 96 }, (_, i) => 32 + i), 0xe000]);
  expect(font.chars.get(0xe000)).toBe(font.chars.get(0x7f));
  for (const { char, left, right } of columns) {
    const glyph = present(font.chars.get(char.charCodeAt(0)), char);
    // 空格的宽度是图左边透明列的宽度；原版对每个字都加上字距。
    expect([char, font.advance(glyph)]).toEqual([char, (right - left + sheet.tracking) * 100]);
    if (char !== ' ') {
      const diff = differences(font, glyph, image, { left, right }, sheet);
      expect([char, diff]).toEqual([char, 0]);
    }
  }
}

test.each(SHEETS)('$name：造出来的图，字宽、行高、基线和像素都一致', (sheet) => {
  check(fontPng(sheet.height), sheet);
});

test('同样的输入生成同样的字节', () => {
  const png = fontPng(8);
  expect(buildWoff2(png, FONT_SHEETS.font1x).equals(buildWoff2(png, FONT_SHEETS.font1x))).toBe(
    true,
  );
});

// 按表目录的顺序拼回 TrueType 文件，和生成时算校验和用的排法相同。
function sfntOf(tables: ReadonlyMap<string, Buffer>): Buffer {
  const pad = (b: Buffer) => Buffer.concat([b, Buffer.alloc(-b.length & 3)]);
  let offset = 12 + tables.size * 16;
  const records = [...tables].map(([tag, table]) => {
    const record = Buffer.alloc(16);
    record.write(tag, 0);
    // head 表自己的校验和要把 checkSumAdjustment 当 0 算。
    const copy = Buffer.from(table);
    if (tag === 'head') copy.writeUInt32BE(0, 8);
    record.writeUInt32BE(sum(pad(copy)), 4);
    record.writeUInt32BE(offset, 8);
    record.writeUInt32BE(table.length, 12);
    offset += pad(table).length;
    return record;
  });
  const header = Buffer.alloc(12);
  const power = 2 ** Math.floor(Math.log2(tables.size));
  header.writeUInt32BE(0x10000, 0);
  header.writeUInt16BE(tables.size, 4);
  header.writeUInt16BE(power * 16, 6);
  header.writeUInt16BE(Math.log2(power), 8);
  header.writeUInt16BE((tables.size - power) * 16, 10);
  return Buffer.concat([header, ...records, ...[...tables.values()].map(pad)]);
}

function sum(buffer: Buffer): number {
  let total = 0;
  for (let i = 0; i < buffer.length; i += 4) total = (total + buffer.readUInt32BE(i)) >>> 0;
  return total;
}

test('文件头、表目录和校验和', () => {
  const woff2 = buildWoff2(fontPng(8), FONT_SHEETS.font1x);
  const font = readFont(woff2);

  expect(woff2.toString('latin1', 0, 4)).toBe('wOF2');
  expect(woff2.readUInt32BE(8)).toBe(woff2.length);
  expect(woff2.length % 4).toBe(0);
  expect(woff2.length - font.compressedEnd).toBeGreaterThanOrEqual(0);
  expect(woff2.length - font.compressedEnd).toBeLessThan(4);
  // glyf 和 loca 没有做变换，要写变换版本 3；别的表写 0。
  expect(font.directory.map(({ tag, transform }) => [tag, transform])).toEqual(
    [
      'COLR',
      'CPAL',
      'OS/2',
      'cmap',
      'glyf',
      'head',
      'hhea',
      'hmtx',
      'loca',
      'maxp',
      'name',
      'post',
    ].map((tag) => [tag, tag === 'glyf' || tag === 'loca' ? 3 : 0]),
  );
  const sfnt = sfntOf(font.tables);
  expect(woff2.readUInt32BE(16)).toBe(sfnt.length);
  // 整个 TrueType 文件（含 checkSumAdjustment）的和是规定的常数。
  expect(sum(sfnt)).toBe(0xb1b0afba);
});

test('OS/2、maxp、name、post 和 hhea 表的内容', () => {
  const sheet = FONT_SHEETS.font1x;
  const font = readFont(buildWoff2(fontPng(sheet.height), sheet));
  const maxp = font.table('maxp');
  const glyphs = maxp.readUInt16BE(4);
  const outlines = Array.from({ length: glyphs }, (_, i) => font.contours(i));

  expect(font.table('loca')).toHaveLength((glyphs + 1) * 4);
  expect(font.table('hmtx')).toHaveLength(glyphs * 4);
  expect([maxp.length, maxp.readUInt32BE(0), maxp.readUInt16BE(6), maxp.readUInt16BE(8)]).toEqual([
    32,
    0x10000,
    Math.max(...outlines.map((c) => c.flat().length)),
    Math.max(...outlines.map((c) => c.length)),
  ]);

  const os2 = font.table('OS/2');
  expect(os2).toHaveLength(96);
  // 版本、第一个和最后一个字符、上下高度。
  expect([0, 64, 66].map((at) => os2.readUInt16BE(at))).toEqual([4, 32, 0xe000]);
  expect([os2.readInt16BE(68), os2.readInt16BE(70)]).toEqual([600, -200]);
  expect([os2.readUInt16BE(74), os2.readUInt16BE(76)]).toEqual([600, 200]);

  const name = font.table('name');
  const strings = name.readUInt16BE(4);
  const values = Array.from({ length: name.readUInt16BE(2) }, (_, i) => {
    const record = 6 + i * 12;
    const start = strings + name.readUInt16BE(record + 10);
    const text = Buffer.from(name.subarray(start, start + name.readUInt16BE(record + 8)));
    return [name.readUInt16BE(record + 6), text.swap16().toString('utf16le')];
  });
  expect(values).toContainEqual([1, 'Pixel Dungeon font1x']);
  expect(values).toContainEqual([6, 'PixelDungeonfont1x']);

  expect(font.table('post')).toHaveLength(32);
  expect(font.table('post').readUInt32BE(0)).toBe(0x30000);

  const bearings = outlines.flatMap((c, i) =>
    c.length === 0 ? [] : [font.advance(i) - Math.max(...c.flat().map(([x]) => x))],
  );
  expect(font.table('hhea').readInt16BE(14)).toBe(Math.min(...bearings));
});

test.each([
  ['空文件', 0],
  ['只有 8 个字节的文件标记', 8],
  ['只到图的宽高那一段', 33],
  ['像素数据中间截断', 60],
])('%s 时抛错', (_name, length) => {
  const png = fontPng(8);
  expect(() => buildWoff2(png.subarray(0, length), FONT_SHEETS.font1x)).toThrow();
});

test('图太矮时抛错', () => {
  expect(() => buildWoff2(fontPng(8), FONT_SHEETS.font3x)).toThrow('22');
});

// 没有按 README 准备原版仓库时跳过。
describe.skipIf(!existsSync(ASSETS))('原版的字体图', () => {
  test.each(SHEETS)('$name 和原图逐像素一致', (sheet) => {
    const png = readFileSync(`${ASSETS}${sheet.name}.png`);
    check(png, sheet);
  });
});
