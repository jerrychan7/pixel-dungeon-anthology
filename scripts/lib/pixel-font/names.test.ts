// 语言名字的小字体：每个名字要的字都有。新写的。

import { fileURLToPath } from 'node:url';
import { expect, test } from 'vitest';
import { LANGUAGE_CODES, LANGUAGES, shownName } from '../../../src/shared/languages.ts';
import { NAME_FONT_SIZES } from '../../../src/shared/pixel-font.ts';
import { buildNameFont, nameGlyphs } from './names.ts';
import { openGlyphs, readCmap, woff2Tables } from './source.ts';

/** COLR 表里每个字形最下面那一层的字形编号，就是它的描边。 */
function outlineGlyphs(colr: Buffer): Map<number, number> {
  const [bases, layers] = [colr.readUInt32BE(4), colr.readUInt32BE(8)];
  return new Map(
    Array.from({ length: colr.readUInt16BE(2) }, (_, i) => {
      const record = bases + i * 6;
      const first = colr.readUInt16BE(record + 2);
      return [colr.readUInt16BE(record), colr.readUInt16BE(layers + first * 4)];
    }),
  );
}

const root = fileURLToPath(new URL('../../..', import.meta.url)).replace(/[/\\]$/, '');

test.each(NAME_FONT_SIZES)('%i 像素的字体有每个语言名字的每个字', (size) => {
  const cmap = readCmap(woff2Tables(buildNameFont(root, size)).get('cmap') ?? Buffer.alloc(0));
  const missing = LANGUAGE_CODES.flatMap((code) =>
    Array.from(shownName(code)).filter((char) => !cmap.has(char.codePointAt(0) ?? 0)),
  );
  expect(missing).toEqual([]);
});

test('每个字取自的源字体里确实有它', () => {
  const lacking = [...nameGlyphs(root, 10)].filter(
    ([char, font]) => !font.has(char.codePointAt(0) ?? 0),
  );
  expect(lacking.map(([char]) => char)).toEqual([]);
});

test('阿拉伯语画出来的展示形式和名字是同一串字母', () => {
  expect(shownName('ar').normalize('NFKC')).toBe(LANGUAGES.ar.name);
});

test.each(NAME_FONT_SIZES)(
  '%i 像素的字体里，阿拉伯语名字按步进叠起来后笔画没被描边盖住',
  (size) => {
    const font = buildNameFont(root, size);
    const tables = woff2Tables(font);
    const cmap = readCmap(tables.get('cmap') ?? Buffer.alloc(0));
    const outlines = outlineGlyphs(tables.get('COLR') ?? Buffer.alloc(0));
    const glyph = openGlyphs(font, size);
    let pen = 0;
    // 从右向左排的名字，颠倒过来从左往右摆。
    const letters = Array.from(shownName('ar'))
      .toReversed()
      .map((char) => {
        const id = cmap.get(char.codePointAt(0) ?? 0) ?? 0;
        const { advance, pixels } = glyph(id);
        const origin = pen;
        pen += advance;
        const place = (dots: readonly (readonly [number, number])[]) =>
          dots.map(([x, y]) => `${x + origin},${y}`);
        return {
          char,
          ink: place(pixels),
          outline: place(glyph(outlines.get(id) ?? 0).pixels),
        };
      });
    const ink = new Set(letters.flatMap((one) => one.ink));
    const covered = letters.filter((one) => {
      const own = new Set(one.ink);
      return one.outline.some((dot) => ink.has(dot) && !own.has(dot));
    });
    expect(covered.map((one) => one.char)).toEqual([]);

    // 整个名字的黑边还是完整的一圈：每个笔画像素周围八格都涂了。
    const painted = new Set([...ink, ...letters.flatMap((one) => one.outline)]);
    const around = [...ink].flatMap((dot) => {
      const [x = 0, y = 0] = dot.split(',').map(Number);
      return [-1, 0, 1].flatMap((dx) => [-1, 0, 1].map((dy) => `${x + dx},${y + dy}`));
    });
    expect([...painted].toSorted()).toEqual([...new Set(around)].toSorted());
  },
);
