// 从缝合像素字体的点阵生成带黑描边的彩色 woff2，只放要用的字。新写的，做法见
// docs/architecture/tech-stack.md 的「原版字体里没有的文字」一节。
//
// 一个源像素是 100 个字体单位，em 是像素字号个像素，所以 CSS 字号写成「像素字号 × 整数倍 ÷ 屏幕密度」时
// 一个源像素正好是整数个屏幕像素。和原版字体图一样：描边占字形四周一圈（含斜角），字形在落笔处右移
// 一个像素，相邻两个字的描边叠在一起。
//
// 字母连写的单词例外：相邻两个字母的笔画紧挨着，后画的字形的描边会盖掉先画的字形接笔处的那一列。
// buildPixelFont 的 word 参数指出这样的单词，里面每个字形的描边让开别的字母的笔画。

import { present } from '../../../src/shared/at.ts';
import type { PixelSize } from '../../../src/shared/pixel-font.ts';
import {
  type ColorGlyphs,
  encodeColorFont,
  type Glyph,
  trace,
  UNIT,
} from '../bitmap-font/woff2.ts';
import type { Bitmap, SourceFont } from './source.ts';

/** clear 是别的字母的笔画占着、描边要让开的像素，坐标和点阵的一样。 */
function glyphsOf(
  { advance, pixels }: Bitmap,
  clear: ReadonlySet<string> | undefined,
): { text: Glyph; silhouette: Glyph } {
  const empty = { contours: [], advance: advance * UNIT };
  if (pixels.length === 0) return { text: empty, silhouette: empty };
  const xs = pixels.map(([x]) => x);
  const ys = pixels.map(([, y]) => y);
  const [left, top] = [Math.min(...xs), Math.max(...ys)];
  // 格子四周各留一个像素给描边。
  const width = Math.max(...xs) - left + 3;
  const height = top - Math.min(...ys) + 3;
  const on = new Set(pixels.map(([x, y]) => `${x - left + 1},${top - y + 1}`));
  const near = (x: number, y: number): boolean =>
    [-1, 0, 1].some((dy) => [-1, 0, 1].some((dx) => on.has(`${x + dx},${y + dy}`)));
  const shape = (test: (x: number, y: number) => boolean): Glyph => ({
    advance: advance * UNIT,
    contours: trace(test, width, height, top + 2).map((contour) =>
      contour.map(([x, y]) => [x + left * UNIT, y]),
    ),
  });
  const outlined = (x: number, y: number): boolean =>
    near(x, y) && (on.has(`${x},${y}`) || clear?.has(`${x + left - 1},${top + 1 - y}`) !== true);
  return { text: shape((x, y) => on.has(`${x},${y}`)), silhouette: shape(outlined) };
}

/**
 * 把一个单词的字母按步进排开，返回每个字母被别的字母占着的像素（从它自己的落笔处算）。word 按屏幕上
 * 从左到右的顺序排列。
 */
function takenByOthers(word: Iterable<[number, Bitmap]>): Map<number, Set<string>> {
  let pen = 0;
  const placed = Array.from(word, ([code, { advance, pixels }]) => {
    const at = pen;
    pen += advance;
    return { code, at, pixels };
  });
  return new Map(
    placed.map((self) => {
      const others = placed.filter((other) => other !== self);
      const taken = others.flatMap(({ at, pixels }) =>
        pixels.map(([x, y]) => `${x + at - self.at},${y}`),
      );
      return [self.code, new Set(taken)];
    }),
  );
}

/** 找这个字的点阵：第一个有它的源字体。都没有时返回 null。 */
function bitmapOf(sources: readonly SourceFont[], code: number): Bitmap | null {
  return sources.find((source) => source.has(code))?.glyph(code) ?? null;
}

export interface PixelFontResult {
  readonly woff2: Buffer;
  /** 这个字号没有、借了后面源字体的字。 */
  readonly borrowed: string[];
  /** 哪个源字体都没有的字，字体里不含它们。 */
  readonly missing: string[];
}

/**
 * chars 里的每个字进字体。sources 第一个是这个字号的源字体，后面的是它缺字时依次借用的。
 * ascent 是字体声明的基线以上有几个像素，浏览器按它和下面固定的 2 个像素定文字框的高。
 * word 是一个字母连写的单词，按屏幕上从左到右的顺序给出它的字，每个字只出现一次，而且都在 chars 里。
 */
export function buildPixelFont(
  chars: Iterable<string>,
  sources: readonly SourceFont[],
  size: PixelSize,
  ascent: number = size,
  word = '',
): PixelFontResult {
  const main = present(sources[0], '源字体');
  const codes = [...new Set([...chars].map((c) => present(c.codePointAt(0), '字符编码')))].toSorted(
    (a, b) => a - b,
  );
  const borrowed: string[] = [];
  const missing: string[] = [];
  const found: [number, Bitmap][] = [];
  for (const code of codes) {
    const bitmap = code > 0xffff ? null : bitmapOf(sources, code);
    if (bitmap === null) {
      missing.push(String.fromCodePoint(code));
      continue;
    }
    if (!main.has(code)) borrowed.push(String.fromCodePoint(code));
    found.push([code, bitmap]);
  }

  // 第 0 个是缺字时用的空字形，接着一个字一个，分层用的剪影排在最后。
  const bitmaps = new Map(found);
  const clear = takenByOthers(
    Array.from(word, (char): [number, Bitmap] => {
      const code = present(char.codePointAt(0), '字符编码');
      return [code, present(bitmaps.get(code), `单词里的 ${char}`)];
    }),
  );
  const parts = found.map(([code, bitmap]) => glyphsOf(bitmap, clear.get(code)));
  const glyphs: Glyph[] = [{ contours: [], advance: size * UNIT }, ...parts.map((p) => p.text)];
  const layered: ColorGlyphs['layered'] = [];
  parts.forEach(({ text, silhouette }, i) => {
    if (text.contours.length === 0) return;
    layered.push({
      glyph: i + 1,
      layers: [
        [glyphs.length, 0],
        [i + 1, 0xffff],
      ],
    });
    glyphs.push(silhouette);
  });

  const woff2 = encodeColorFont(
    { glyphs, alphas: [255], layered },
    {
      // 不用源字体的名字：OFL 不允许改过的字体沿用保留名。
      name: `Pixel Dungeon Pixel ${size}`,
      em: size * UNIT,
      // 汉字占基线上 size − 2 行和基线下 1 行，加上描边以后内容区高 size + 2 个像素。
      ascent: ascent * UNIT,
      descent: 2 * UNIT,
      codes: found.map(([code], i) => [code, i + 1]),
    },
  );
  return { woff2, borrowed, missing };
}
