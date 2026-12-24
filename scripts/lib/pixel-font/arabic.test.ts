// 阿拉伯语的像素字体：用全部词条里的文字核对字形齐全、相连的字母没有断开、描边不盖别人的笔画。新写的。

import { fileURLToPath } from 'node:url';
import { beforeAll, expect, test } from 'vitest';
import { present } from '../../../src/shared/at.ts';
import { ARABIC_ROWS, pixelLanguage } from '../../../src/shared/pixel-font.ts';
import { defaultExport } from '../i18n/bundle.ts';
import { LETTERS, LIGATURES, markShape, placeMarks } from './arabic.ts';
import { arabicRuns, type Shaped, shapeArabic } from './arabic-shape.ts';
import { translationFiles } from './generator.ts';
import { type Bitmap, openGlyphs, readCmap, woff2Tables } from './source.ts';
import { buildSubset, planSubset, sourcesFor } from './subsets.ts';
import { vendorFont } from './vendor.ts';

const root = fileURLToPath(new URL('../../..', import.meta.url)).replace(/[/\\]$/, '');
const arabic = present(pixelLanguage('ar'), '阿拉伯语');

function strings(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  return typeof value === 'object' && value !== null ? Object.values(value).flatMap(strings) : [];
}

let texts: string[] = [];
let runs: string[] = [];
let shaped: [string, Shaped][] = [];
let missing: readonly string[] = [];
let advanceOf: (code: number) => number;
/** 切出来的字体里一个字的笔画和描边（剪影）。 */
let inFont: (code: number) => { ink: Bitmap['pixels']; outline: Bitmap['pixels'] };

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

beforeAll(async () => {
  const files = translationFiles(arabic, root);
  texts = (await Promise.all(files.map(async (file) => strings(await defaultExport(file))))).flat();
  runs = arabicRuns(texts);
  const subset = planSubset(root, arabic, 10, texts);
  missing = subset.missing;
  const font = buildSubset(root, subset);
  const tables = woff2Tables(font);
  const cmap = readCmap(present(tables.get('cmap'), 'cmap'));
  const outlines = outlineGlyphs(present(tables.get('COLR'), 'COLR'));
  const glyph = openGlyphs(font, 10);
  // 切字体时字从哪套源字体取，这里照样取。
  const sources = sourcesFor(arabic, 10).map((one) => vendorFont(root, one.variant, one.size));
  const bitmaps = new Map(
    [...subset.chars].flatMap((char): [number, Bitmap][] => {
      const code = present(char.codePointAt(0), '字符编码');
      const source = sources.find((one) => one.has(code));
      return source === undefined ? [] : [[code, source.glyph(code)]];
    }),
  );
  const placement = placeMarks(bitmaps);
  shaped = runs.map((run) => [run, shapeArabic(run, bitmaps, placement)]);
  advanceOf = (code) => glyph(present(cmap.get(code), '字形')).advance;
  inFont = (code) => {
    const id = present(cmap.get(code), `字体里的 U+${code.toString(16)}`);
    return { ink: glyph(id).pixels, outline: glyph(outlines.get(id) ?? 0).pixels };
  };
});

/** 一个字形在整段里涂的点。 */
const moved = (dots: Bitmap['pixels'], x: number, y: number): string[] =>
  dots.map(([dx, dy]) => `${x + dx},${y + dy}`);

/** 一个点和它周围的八格。 */
const around = (dot: string): string[] => {
  const [x = 0, y = 0] = dot.split(',').map(Number);
  return [-1, 0, 1].flatMap((dx) => [-1, 0, 1].map((dy) => `${x + dx},${y + dy}`));
};

test('词条里的字都在字体里', () => {
  expect(missing).toEqual([]);
  expect(runs.length).toBeGreaterThan(1000);
});

test('相连的两个字母在接缝两侧有同一行的笔画', () => {
  const cut = shaped.flatMap(([run, { joins }]) =>
    joins.flatMap(([left, right]) => {
      const a = new Set(moved(inFont(left.code).ink, left.x, 0));
      const seam = right.x;
      const touching = moved(inFont(right.code).ink, right.x, 0).some((dot) => {
        const [x = 0, y = 0] = dot.split(',').map(Number);
        // 字形画的时候整个右移一列。
        return x === seam + 1 && a.has(`${seam},${y}`);
      });
      return touching ? [] : [`${run}：${left.code.toString(16)} ${right.code.toString(16)}`];
    }),
  );
  expect(cut).toEqual([]);
});

test('任何字形的描边都不盖住别的字形的笔画，整段文字外面的黑边几乎是完整的', () => {
  const covered = new Set<string>();
  let holes = 0;
  let edge = 0;
  for (const [run, { glyphs }] of shaped) {
    const parts = glyphs.map(({ code, x, y }) => {
      const { ink, outline } = inFont(code);
      return { code, ink: moved(ink, x, y), outline: moved(outline, x, y) };
    });
    const ink = new Set(parts.flatMap((part) => part.ink));
    for (const part of parts) {
      const own = new Set(part.ink);
      if (part.outline.some((dot) => ink.has(dot) && !own.has(dot))) {
        covered.add(`${part.code.toString(16)}（${run}）`);
      }
    }
    const painted = new Set([...ink, ...parts.flatMap((part) => part.outline)]);
    const wanted = [...ink].flatMap(around);
    edge += wanted.length;
    holes += wanted.filter((dot) => !painted.has(dot)).length;
  }
  expect([...covered]).toEqual([]);
  expect(holes / edge).toBeLessThan(0.005);
});

test('变音符号和别的笔画之间不粘在一起', () => {
  const touching = new Set<string>();
  for (const [run, { glyphs }] of shaped) {
    glyphs.forEach((mark, i) => {
      if (!mark.mark) return;
      const own = moved(inFont(mark.code).ink, mark.x, mark.y);
      const others = new Set(
        glyphs.flatMap((g, j) => (i === j ? [] : moved(inFont(g.code).ink, g.x, g.y))),
      );
      const near = own.some((dot) => {
        const [x = 0, y = 0] = dot.split(',').map(Number);
        return [
          [0, 0],
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ].some(([dx = 0, dy = 0]) => others.has(`${x + dx},${y + dy}`));
      });
      if (near) touching.add(`${mark.code.toString(16)}（${run}）`);
    });
  }
  expect([...touching]).toEqual([]);
});

test('笔画和描边都在画布上留的行列里', () => {
  const rows = shaped.flatMap(([, { glyphs, width }]) =>
    glyphs.flatMap(({ code, x, y }) =>
      inFont(code).outline.map(([dx, dy]) => ({
        above: y + dy,
        left: x + dx,
        right: x + dx - width,
      })),
    ),
  );
  expect(rows.reduce((m, r) => Math.max(m, r.above), -99)).toBeLessThan(ARABIC_ROWS.above);
  expect(rows.reduce((m, r) => Math.min(m, r.above), 99)).toBeGreaterThanOrEqual(
    -ARABIC_ROWS.below,
  );
  expect(rows.reduce((m, r) => Math.min(m, r.left), 99)).toBeGreaterThanOrEqual(-ARABIC_ROWS.side);
  expect(rows.reduce((m, r) => Math.max(m, r.right), -99)).toBeLessThanOrEqual(ARABIC_ROWS.side);
});

test('markShape 把左下角挪到原点', () => {
  expect(
    markShape({
      advance: 1,
      pixels: [
        [1, 11],
        [2, 12],
      ],
    }),
  ).toEqual({
    pixels: [
      [0, 0],
      [1, 1],
    ],
    width: 2,
    height: 2,
  });
});

test('任何两个能连写的字母挨在一起，接笔处的两行都不被描边盖住', () => {
  const joining = [...LETTERS.values(), ...LIGATURES.values()];
  // 右边的字母有词首或词中字形、左边的字母有词尾或词中字形时，这两个字形可能挨着。
  const onRight = joining.flatMap(({ init, medi }) => [init, medi]).filter((c) => c !== undefined);
  const onLeft = joining.flatMap(({ fina, medi }) => [fina, medi]).filter((c) => c !== undefined);
  const cut = onLeft.flatMap((left) =>
    onRight.flatMap((right) => {
      const a = inFont(left);
      const b = inFont(right);
      const seam = advanceOf(left);
      const inkA = new Set(moved(a.ink, 0, 0));
      const inkB = new Set(moved(b.ink, seam, 0));
      // 画的时候整个右移一列，所以右边字形的第一列在 seam + 1。
      const covered = [0, 1].some(
        (y) =>
          inkB.has(`${seam + 1},${y}`) &&
          !inkA.has(`${seam + 1},${y}`) &&
          moved(a.outline, 0, 0).includes(`${seam + 1},${y}`),
      );
      const coveredBack = [0, 1].some(
        (y) => inkA.has(`${seam},${y}`) && moved(b.outline, seam, 0).includes(`${seam},${y}`),
      );
      return covered || coveredBack ? [`${left.toString(16)} ${right.toString(16)}`] : [];
    }),
  );
  expect(cut).toEqual([]);
});
