// 读像素字体的源文件，把一个字还原成点阵。新写的。认两种文件：缝合像素字体是 woff2 装的 OpenType，轮廓是 CFF；
// Pixelated Elegance 是 TTF，轮廓在 glyf 表。只处理这两套字体用到的部分：轮廓只有横平竖直的线段，
// 遇到曲线或复合字形就抛错。只用 Node 自带的模块。

import { brotliDecompressSync } from 'node:zlib';
import { at, present } from '../../../src/shared/at.ts';

/** woff2 给常见的表名规定的编号，只列到这里用得着的最后一个。 */
const TAGS = [
  'cmap',
  'head',
  'hhea',
  'hmtx',
  'maxp',
  'name',
  'OS/2',
  'post',
  'cvt ',
  'fpgm',
  'glyf',
  'loca',
  'prep',
  'CFF ',
  'VORG',
  'EBDT',
  'EBLC',
  'gasp',
  'hdmx',
  'kern',
  'LTSH',
  'PCLT',
  'VDMX',
  'vhea',
  'vmtx',
  'BASE',
  'GDEF',
  'GPOS',
  'GSUB',
  'EBSC',
  'JSTF',
  'MATH',
  'CBDT',
  'CBLC',
  'COLR',
  'CPAL',
  'SVG ',
  'sbix',
];

/** 把 woff2 拆成一张张表。做过变换的表原样返回变换后的内容。 */
export function woff2Tables(file: Buffer): Map<string, Buffer> {
  if (file.toString('latin1', 0, 4) !== 'wOF2') {
    throw new Error('不是 woff2 文件。');
  }
  const count = file.readUInt16BE(12);
  const compressed = file.readUInt32BE(20);
  let pos = 48;
  const base128 = (): number => {
    let value = 0;
    let byte: number;
    do {
      byte = file.readUInt8(pos++);
      value = value * 128 + (byte & 127);
    } while (byte & 128);
    return value;
  };
  const entries: { tag: string; length: number }[] = [];
  for (let i = 0; i < count; i += 1) {
    const flags = file.readUInt8(pos++);
    let tag: string;
    if ((flags & 63) === 63) {
      tag = file.toString('latin1', pos, pos + 4);
      pos += 4;
    } else {
      tag = TAGS[flags & 63] ?? `#${flags & 63}`;
    }
    let length = base128();
    // glyf 和 loca 的变换版本 3 表示没做变换，别的表是 0。
    const untransformed = tag === 'glyf' || tag === 'loca' ? 3 : 0;
    if (flags >> 6 !== untransformed) length = base128();
    entries.push({ tag, length });
  }
  const body = brotliDecompressSync(file.subarray(pos, pos + compressed));
  const tables = new Map<string, Buffer>();
  let offset = 0;
  for (const { tag, length } of entries) {
    tables.set(tag, body.subarray(offset, offset + length));
    offset += length;
  }
  return tables;
}

/** 把没压缩的 TTF 拆成一张张表。 */
function sfntTables(file: Buffer): Map<string, Buffer> {
  const tables = new Map<string, Buffer>();
  for (let i = 0; i < file.readUInt16BE(4); i += 1) {
    const record = 12 + i * 16;
    const start = file.readUInt32BE(record + 8);
    tables.set(
      file.toString('latin1', record, record + 4),
      file.subarray(start, start + file.readUInt32BE(record + 12)),
    );
  }
  return tables;
}

/** 格式 12：一段段连续的编码，各对应连续的字形编号。 */
function readFormat12(cmap: Buffer, start: number, map: Map<number, number>): void {
  for (let g = 0; g < cmap.readUInt32BE(start + 12); g += 1) {
    const record = start + 16 + g * 12;
    const first = cmap.readUInt32BE(record);
    const glyph = cmap.readUInt32BE(record + 8);
    for (let code = first; code <= cmap.readUInt32BE(record + 4); code += 1) {
      map.set(code, glyph + code - first);
    }
  }
}

/** 格式 4：BMP 里的分段表。 */
function readFormat4(cmap: Buffer, start: number, map: Map<number, number>): void {
  const size = cmap.readUInt16BE(start + 6);
  for (let s = 0; s < size; s += 2) {
    const end = cmap.readUInt16BE(start + 14 + s);
    const first = cmap.readUInt16BE(start + 16 + size + s);
    const delta = cmap.readUInt16BE(start + 16 + size * 2 + s);
    const rangeAt = start + 16 + size * 3 + s;
    const range = cmap.readUInt16BE(rangeAt);
    for (let code = first; code <= end && code !== 0xffff; code += 1) {
      const raw = range === 0 ? code : cmap.readUInt16BE(rangeAt + range + (code - first) * 2);
      const glyph = range !== 0 && raw === 0 ? 0 : (raw + delta) & 0xffff;
      if (glyph !== 0) map.set(code, glyph);
    }
  }
}

/** 字符编码到字形编号。认格式 4 和 12。 */
export function readCmap(cmap: Buffer): Map<number, number> {
  const map = new Map<number, number>();
  for (let i = 0; i < cmap.readUInt16BE(2); i += 1) {
    const start = cmap.readUInt32BE(4 + i * 8 + 4);
    const format = cmap.readUInt16BE(start);
    if (format === 4) readFormat4(cmap, start, map);
    if (format === 12) readFormat12(cmap, start, map);
  }
  return map;
}

interface Index {
  readonly items: Buffer[];
  readonly end: number;
}

function readIndex(cff: Buffer, start: number): Index {
  const count = cff.readUInt16BE(start);
  if (count === 0) return { items: [], end: start + 2 };
  const size = cff.readUInt8(start + 2);
  const offset = (i: number): number => cff.readUIntBE(start + 3 + i * size, size);
  const data = start + 3 + (count + 1) * size - 1;
  return {
    items: Array.from({ length: count }, (_, i) =>
      cff.subarray(data + offset(i), data + offset(i + 1)),
    ),
    end: data + offset(count),
  };
}

/** DICT：运算符 → 它前面的数。两个字节的运算符记成 1200 + 第二个字节。实数用不到，只跳过。 */
function readDict(dict: Buffer): Map<number, number[]> {
  const entries = new Map<number, number[]>();
  let stack: number[] = [];
  for (let i = 0; i < dict.length;) {
    const b = dict.readUInt8(i++);
    if (b <= 21) {
      entries.set(b === 12 ? 1200 + dict.readUInt8(i++) : b, stack);
      stack = [];
    } else if (b === 28) {
      stack.push(dict.readInt16BE(i));
      i += 2;
    } else if (b === 29) {
      stack.push(dict.readInt32BE(i));
      i += 4;
    } else if (b === 30) {
      while (i < dict.length) {
        const nibbles = dict.readUInt8(i++);
        if ((nibbles & 15) === 15 || nibbles >> 4 === 15) break;
      }
      stack.push(Number.NaN);
    } else if (b <= 246) {
      stack.push(b - 139);
    } else if (b <= 250) {
      stack.push((b - 247) * 256 + dict.readUInt8(i++) + 108);
    } else {
      stack.push(-(b - 251) * 256 - dict.readUInt8(i++) - 108);
    }
  }
  return entries;
}

function localSubrs(cff: Buffer, dict: Map<number, number[]>): Buffer[] {
  const [size, offset] = dict.get(18) ?? [];
  if (size === undefined || offset === undefined) return [];
  const [subrs] = readDict(cff.subarray(offset, offset + size)).get(19) ?? [];
  return subrs === undefined ? [] : readIndex(cff, offset + subrs).items;
}

/** 每个字形属于哪一组子程序。只有 CID 字体分组。 */
function fdSelect(cff: Buffer, offset: number, glyphs: number): number[] {
  if (cff.readUInt8(offset) === 0) {
    return Array.from({ length: glyphs }, (_, i) => cff.readUInt8(offset + 1 + i));
  }
  const result: number[] = [];
  for (let r = 0; r < cff.readUInt16BE(offset + 1); r += 1) {
    const record = offset + 3 + r * 3;
    const next = cff.readUInt16BE(record + 3);
    for (let g = cff.readUInt16BE(record); g < next; g += 1) {
      result[g] = cff.readUInt8(record + 2);
    }
  }
  return result;
}

type Contour = [number, number][];

const bias = (subrs: Buffer[]): number =>
  subrs.length < 1240 ? 107 : subrs.length < 33_900 ? 1131 : 32_768;

/** 画轮廓的指令。参数是指令前面的数，pen 记着现在的位置。 */
class Pen {
  readonly contours: Contour[] = [];
  private x = 0;
  private y = 0;

  private move(dx: number, dy: number): void {
    this.x += dx;
    this.y += dy;
    this.contours.push([[this.x, this.y]]);
  }

  private line(dx: number, dy: number): void {
    this.x += dx;
    this.y += dy;
    present(this.contours.at(-1), '轮廓的起点').push([this.x, this.y]);
  }

  /** 第一条画图指令前面可能多一个数（字宽），所以移动指令从后面取参数。 */
  draw(operator: number, args: readonly number[]): void {
    const last = (n: number): number => at(args, args.length - n);
    switch (operator) {
      case 21:
        this.move(last(2), last(1));
        break;
      case 22:
        this.move(last(1), 0);
        break;
      case 4:
        this.move(0, last(1));
        break;
      case 5:
        for (let n = 0; n + 1 < args.length; n += 2) this.line(at(args, n), at(args, n + 1));
        break;
      case 6:
      case 7:
        // 横线和竖线交替，6 从横的开始，7 从竖的开始。
        args.forEach((value, n) => {
          if ((n % 2 === 0) === (operator === 6)) this.line(value, 0);
          else this.line(0, value);
        });
        break;
      default:
        throw new Error(`字形里有不支持的指令 ${operator}，像素字体应当只有直线。`);
    }
  }
}

/** 读指令流里的一个数。first 是它的第一个字节，at 是第二个字节的位置。返回数和下一条的位置。 */
function operand(program: Buffer, first: number, next: number): [number, number] {
  if (first === 28) return [program.readInt16BE(next), next + 2];
  if (first === 255) return [program.readInt32BE(next) / 65_536, next + 4];
  if (first <= 246) return [first - 139, next];
  const low = program.readUInt8(next);
  const value = first <= 250 ? (first - 247) * 256 + low + 108 : -(first - 251) * 256 - low - 108;
  return [value, next + 1];
}

// 声明提示线的指令，和带掩码的两条。提示线不画东西，但掩码占几个字节要靠它们的条数算。
const STEMS = new Set([1, 3, 18, 23]);
const MASKS = new Set([19, 20]);

/** 执行一个字形的 Type 2 指令，返回它的闭合轮廓。 */
function contoursOf(code: Buffer, global: Buffer[], local: Buffer[]): Contour[] {
  const pen = new Pen();
  let stack: number[] = [];
  let stems = 0;
  let done = false;
  const run = (program: Buffer): void => {
    for (let i = 0; i < program.length && !done;) {
      const b = program.readUInt8(i++);
      if (b === 28 || b >= 32) {
        const [value, next] = operand(program, b, i);
        stack.push(value);
        i = next;
      } else if (b === 10 || b === 29) {
        const subrs = b === 10 ? local : global;
        run(at(subrs, present(stack.pop(), '子程序号') + bias(subrs)));
      } else if (b === 11) {
        return;
      } else {
        if (STEMS.has(b) || MASKS.has(b)) stems += stack.length >> 1;
        if (MASKS.has(b)) i += (stems + 7) >> 3;
        else if (b === 14) done = true;
        else if (!STEMS.has(b)) pen.draw(b, stack);
        stack = [];
      }
    }
  };
  run(code);
  return pen.contours;
}

/** 一个字的点阵。pixels 里是 `x,y`：x 从落笔处向右数，y 是基线以上第几行（基线上面第一行是 0）。 */
export interface Bitmap {
  /** 落笔处向右移多少个像素。 */
  readonly advance: number;
  readonly pixels: readonly (readonly [number, number])[];
}

export interface SourceFont {
  /** 一个像素是多少字体单位。 */
  readonly unit: number;
  /** 基线以上、以下各有多少像素，照字体的 hhea 表。 */
  readonly ascent: number;
  readonly descent: number;
  /** 有这个字吗。 */
  has(code: number): boolean;
  glyph(code: number): Bitmap;
}

/** 扫描线填充：像素中心在轮廓里（环绕数不为零）就算涂了。 */
function fill(contours: Contour[], unit: number): [number, number][] {
  const points = contours.flat();
  if (points.length === 0) return [];
  const xs = points.map(([x]) => x);
  const ys = points.map(([, y]) => y);
  const pixels: [number, number][] = [];
  for (let row = Math.floor(Math.min(...ys) / unit); row < Math.max(...ys) / unit; row += 1) {
    const cy = (row + 0.5) * unit;
    const crossings: [number, number][] = [];
    for (const contour of contours) {
      contour.forEach(([x0, y0], i) => {
        const [x1, y1] = at(contour, (i + 1) % contour.length);
        if (y0 < cy !== y1 < cy) {
          if (x0 !== x1) throw new Error('字形里有斜线，像素字体应当只有横线和竖线。');
          crossings.push([x0, y1 > y0 ? 1 : -1]);
        }
      });
    }
    for (let col = Math.floor(Math.min(...xs) / unit); col < Math.max(...xs) / unit; col += 1) {
      const cx = (col + 0.5) * unit;
      if (crossings.reduce((sum, [x, turn]) => (x < cx ? sum + turn : sum), 0) !== 0) {
        pixels.push([col, row]);
      }
    }
  }
  return pixels;
}

type Outlines = (id: number) => Contour[];

function cffOutlines(cff: Buffer): Outlines {
  const names = readIndex(cff, cff.readUInt8(2));
  const tops = readIndex(cff, names.end);
  const strings = readIndex(cff, tops.end);
  const global = readIndex(cff, strings.end).items;
  const top = readDict(at(tops.items, 0));
  const chars = readIndex(cff, present(top.get(17)?.[0], 'CharStrings 的位置')).items;
  const [fdArray] = top.get(1236) ?? [];
  const [select] = top.get(1237) ?? [];
  const locals =
    fdArray === undefined
      ? [localSubrs(cff, top)]
      : readIndex(cff, fdArray).items.map((dict) => localSubrs(cff, readDict(dict)));
  const groups = select === undefined ? [] : fdSelect(cff, select, chars.length);
  return (id) => contoursOf(at(chars, id), global, locals[groups[id] ?? 0] ?? []);
}

/** glyf 表里一个简单字形的轮廓。像素字体的点都在轮廓线上。 */
function simpleGlyph(data: Buffer): Contour[] {
  const count = data.readInt16BE(0);
  if (count < 0) throw new Error('字形是拼出来的复合字形，还不支持。');
  const ends = Array.from({ length: count }, (_, i) => data.readUInt16BE(10 + i * 2));
  const points = (ends.at(-1) ?? -1) + 1;
  // 轮廓末点的编号后面是提示指令的长度和指令。
  let pos = 10 + count * 2;
  pos += 2 + data.readUInt16BE(pos);
  const flags: number[] = [];
  while (flags.length < points) {
    const flag = data.readUInt8(pos++);
    flags.push(flag);
    if (flag & 8) {
      for (let repeat = data.readUInt8(pos++); repeat > 0; repeat -= 1) flags.push(flag);
    }
  }
  if (flags.some((flag) => !(flag & 1))) throw new Error('字形里有曲线，像素字体应当只有直线。');
  // 坐标存的是和前一个点的差：short 位表示一个字节，这时 same 位是正负号，否则表示和前一个相同。
  const coordinates = (short: number, same: number): number[] => {
    let value = 0;
    return flags.map((flag) => {
      if (flag & short) {
        const step = data.readUInt8(pos++);
        value += flag & same ? step : -step;
      } else if (!(flag & same)) {
        value += data.readInt16BE(pos);
        pos += 2;
      }
      return value;
    });
  };
  const xs = coordinates(2, 16);
  const ys = coordinates(4, 32);
  let start = 0;
  return ends.map((end) => {
    const contour: Contour = [];
    for (let i = start; i <= end; i += 1) contour.push([at(xs, i), at(ys, i)]);
    start = end + 1;
    return contour;
  });
}

/** longOffsets 是 head 表说 loca 表里的位置占 4 个字节（否则占 2 个，存的是一半）。 */
function glyfOutlines(glyf: Buffer, loca: Buffer, longOffsets: boolean): Outlines {
  const offset = (id: number): number =>
    longOffsets ? loca.readUInt32BE(id * 4) : loca.readUInt16BE(id * 2) * 2;
  return (id) => {
    const [start, end] = [offset(id), offset(id + 1)];
    // 空格这类没有轮廓的字形不占数据。
    return start === end ? [] : simpleGlyph(glyf.subarray(start, end));
  };
}

/** 按字形编号取点阵。没有字符对应的字形（分层用的那些）只能这样取。 */
export function openGlyphs(file: Buffer, size: number): (id: number) => Bitmap {
  const tables = tablesOf(file);
  const table = (tag: string): Buffer => present(tables.get(tag), `字体的 ${tag} 表`);
  const head = table('head');
  // Pixelated Elegance 的 em 是 2048 单位、9 个像素，一个像素不是整数个单位，坐标取了整，
  // 所以步进和高度要四舍五入。
  const unit = head.readUInt16BE(18) / size;
  const hmtx = table('hmtx');
  const metrics = table('hhea').readUInt16BE(34);
  const outlines = tables.has('CFF ')
    ? cffOutlines(table('CFF '))
    : glyfOutlines(table('glyf'), table('loca'), head.readInt16BE(50) !== 0);
  return (id) => ({
    advance: Math.round(hmtx.readUInt16BE(Math.min(id, metrics - 1) * 4) / unit),
    pixels: fill(outlines(id), unit),
  });
}

/** size 是字体的像素字号（8、9、10、12）。 */
export function openSourceFont(file: Buffer, size: number): SourceFont {
  const tables = tablesOf(file);
  const table = (tag: string): Buffer => present(tables.get(tag), `字体的 ${tag} 表`);
  const unit = table('head').readUInt16BE(18) / size;
  const hhea = table('hhea');
  const cmap = readCmap(table('cmap'));
  const glyph = openGlyphs(file, size);

  return {
    unit,
    ascent: Math.round(hhea.readInt16BE(4) / unit),
    descent: Math.round(-hhea.readInt16BE(6) / unit),
    has: (code) => cmap.has(code),
    glyph: (code) => glyph(present(cmap.get(code), `字体里的 U+${code.toString(16)}`)),
  };
}

function tablesOf(file: Buffer): Map<string, Buffer> {
  return file.toString('latin1', 0, 4) === 'wOF2' ? woff2Tables(file) : sfntTables(file);
}
