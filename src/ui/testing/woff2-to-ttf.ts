// 把本项目生成的 woff2 拆回 ttf。这些字体的各张表只做了 brotli 压缩，没有做 glyf 变换，用 Node 自带的
// zlib 就够了；遇到做过变换的表会抛错。格式见 https://www.w3.org/TR/WOFF2/。新写的。

import { brotliDecompressSync } from 'node:zlib';

// WOFF2 规定的 63 个常见表名，下标就是记录里的编号。
const TAGS: readonly string[] =
  (
    'cmap head hhea hmtx maxp name OS/2 post cvt  fpgm glyf loca prep CFF  VORG EBDT EBLC gasp hdmx ' +
    'kern LTSH PCLT VDMX vhea vmtx BASE GDEF GPOS GSUB EBSC JSTF MATH CBDT CBLC COLR CPAL SVG  sbix ' +
    'acnt avar bdat bloc bsln cvar fdsc feat fmtx fvar gvar hsty just lcar mort morx opbd prop trak ' +
    'Zapf Silf Glat Gloc Feat Sill'
  ).match(/.{4} ?/g) ?? [];

export function woff2ToTtf(woff2: Buffer): Buffer {
  if (woff2.toString('latin1', 0, 4) !== 'wOF2') {
    throw new Error('不是 woff2。');
  }
  const count = woff2.readUInt16BE(12);
  const compressedSize = woff2.readUInt32BE(20);
  let at = 48;
  const byte = (): number => woff2.readUInt8(at++);
  // UIntBase128：每字节 7 位，最高位表示后面还有。
  const length = (): number => {
    let value = 0;
    for (;;) {
      const next = byte();
      value = value * 128 + (next & 127);
      if (next < 128) {
        return value;
      }
    }
  };

  const tables: { tag: string; offset: number; size: number }[] = [];
  let offset = 0;
  for (let i = 0; i < count; i += 1) {
    const flags = byte();
    let tag = TAGS[flags & 63]?.slice(0, 4);
    if (tag === undefined) {
      tag = woff2.toString('latin1', at, at + 4);
      at += 4;
    }
    const size = length();
    // glyf 和 loca 的「没有变换」是版本 3，别的表是版本 0。
    if (flags >> 6 !== (tag === 'glyf' || tag === 'loca' ? 3 : 0)) {
      throw new Error(`字体里的 ${tag} 表做过变换，这里拆不了。`);
    }
    tables.push({ tag, offset, size });
    offset += size;
  }
  const data = brotliDecompressSync(woff2.subarray(at, at + compressedSize));
  tables.sort((a, b) => (a.tag < b.tag ? -1 : 1));

  const directory = Buffer.alloc(12 + 16 * count);
  woff2.copy(directory, 0, 4, 8);
  directory.writeUInt16BE(count, 4);
  const log = Math.floor(Math.log2(count));
  directory.writeUInt16BE(16 << log, 6);
  directory.writeUInt16BE(log, 8);
  directory.writeUInt16BE(count * 16 - (16 << log), 10);
  const parts = [directory];
  let position = directory.length;
  for (const [i, table] of tables.entries()) {
    // 表按 4 字节对齐。
    const body = Buffer.alloc((table.size + 3) & ~3);
    data.copy(body, 0, table.offset, table.offset + table.size);
    let checksum = 0;
    for (let k = 0; k < body.length; k += 4) {
      checksum = (checksum + body.readUInt32BE(k)) >>> 0;
    }
    const entry = 12 + 16 * i;
    directory.write(table.tag, entry, 'latin1');
    directory.writeUInt32BE(checksum, entry + 4);
    directory.writeUInt32BE(position, entry + 8);
    directory.writeUInt32BE(table.size, entry + 12);
    parts.push(body);
    position += body.length;
  }
  return Buffer.concat(parts);
}
