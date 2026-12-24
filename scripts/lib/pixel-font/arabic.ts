// 阿拉伯语像素字体里连写要用的东西：每个字母各位置用哪个字形、变音符号放在哪里、每个字形的描边让开
// 哪些像素，以及写进字体的 GSUB、GPOS、GDEF。新写的。
//
// Arabixel Adventure 只有展示形式区段里画好的各位置字形，没有连写规则，规则由这里按那个区段写出来。
// 字形直接用展示形式的字符编码来称呼。

import { at, present } from '../../../src/shared/at.ts';
import { gdefTable, layoutTable, type Lookup } from '../bitmap-font/layout-tables.ts';
import { UNIT } from '../bitmap-font/woff2.ts';
import type { Bitmap } from './source.ts';

const LAM = 0x644;

/** 一个字母（或 lam 和 alef 的合字）在各位置的字形。缺的位置没有这种写法。 */
export interface Forms {
  readonly isol: number;
  readonly fina?: number;
  readonly init?: number;
  readonly medi?: number;
}

function formTables(): { letters: Map<number, Forms>; ligatures: Map<number, Forms> } {
  // 展示形式区段里一个字母的字形挨在一起，依次是独立、词尾、词首、词中。
  const groups = new Map<string, number[]>();
  for (let code = 0xfe80; code <= 0xfefc; code += 1) {
    const base = String.fromCodePoint(code).normalize('NFKC');
    groups.set(base, [...(groups.get(base) ?? []), code]);
  }
  const letters = new Map<number, Forms>();
  const ligatures = new Map<number, Forms>();
  for (const [base, [isol, fina, init, medi]] of groups) {
    const forms: Forms = {
      isol: present(isol, '独立字形'),
      ...(fina === undefined ? {} : { fina }),
      ...(init === undefined ? {} : { init }),
      ...(medi === undefined ? {} : { medi }),
    };
    const [first, second] = Array.from(base, (char) => present(char.codePointAt(0), '字符编码'));
    if (second === undefined) letters.set(present(first, '字母'), forms);
    // 合字按 alef 的那个字母记。
    else ligatures.set(second, forms);
  }
  return { letters, ligatures };
}

/** letters 的键是字母，ligatures 的键是和 lam 并在一起的 alef。 */
export const { letters: LETTERS, ligatures: LIGATURES } = formTables();

/** 词条里会用到的变音符号。下面两个画在字母下面，别的画在上面。 */
export const MARKS: readonly number[] = [0x64b, 0x64c, 0x64d, 0x64e, 0x64f, 0x650, 0x651, 0x652];
const BELOW = new Set([0x64d, 0x650]);

/** 上面的变音符号最高画到基线上第几行，下面的最低画到基线下第几行；放不下时挪到旁边。 */
const HIGHEST = 13;
const LOWEST = -9;

type Point = readonly [number, number];

/** 变音符号的点阵挪到左下角在原点。 */
export function markShape({ pixels }: Bitmap): { pixels: Point[]; width: number; height: number } {
  const xs = pixels.map(([x]) => x);
  const ys = pixels.map(([, y]) => y);
  const [left, bottom] = [Math.min(...xs), Math.min(...ys)];
  return {
    pixels: pixels.map(([x, y]) => [x - left, y - bottom]),
    width: Math.max(...xs) - left + 1,
    height: Math.max(...ys) - bottom + 1,
  };
}

/**
 * 变音符号的左下角放在字母的哪个像素上。和字母的笔画之间空一行，尽量居中，左右尽量离步进范围的两边
 * 各空一列，免得和相邻字母的笔画挨上；这样放会超出 HIGHEST、LOWEST 时，挪到旁边笔画矮的地方。
 */
function markAnchor(base: Bitmap, mark: Bitmap, below: boolean): Point {
  const { width, height } = markShape(mark);
  const columns = base.pixels.map(([x]) => x);
  const middle = Math.min(...columns) + Math.max(...columns) + 1 - width;
  let best: { cost: readonly number[]; at: Point } | undefined;
  // 伸出步进范围的变音符号会压到相邻字母上，只有比字母还宽时才让它往两边各伸出一点。
  const spare = base.advance - width;
  for (let x = Math.min(0, spare); x <= Math.max(0, spare); x += 1) {
    const near = base.pixels.filter(([px]) => px >= x - 1 && px <= x + width).map(([, y]) => y);
    const bottom = below
      ? Math.min(-2, ...near.map((y) => y - 2)) - height + 1
      : Math.max(5, ...near.map((y) => y + 2));
    const over = below ? LOWEST - bottom : bottom + height - 1 - HIGHEST;
    const outside = Math.max(0, 1 - x) + Math.max(0, x + width - (base.advance - 1));
    const cost = [Math.max(0, over), outside, Math.abs(2 * x - middle), below ? -bottom : bottom];
    const better = best === undefined || compare(cost, best.cost) < 0;
    if (better) best = { cost, at: [x, bottom] };
  }
  return present(best, '变音符号的位置').at;
}

/** 按顺序比两组数，返回第一处不同的差。 */
function compare(a: readonly number[], b: readonly number[]): number {
  const i = a.findIndex((value, n) => value !== b[n]);
  return i < 0 ? 0 : at(a, i) - at(b, i);
}

/** 变音符号叠在另一个上面时的位置：居中，空一行。 */
function stackAnchor(under: Bitmap, over: Bitmap): Point {
  const [a, b] = [markShape(under), markShape(over)];
  return [Math.floor((a.width - b.width) / 2), a.height + 1];
}

export interface Placement {
  /** 每个字母字形放每个变音符号的位置，次序同 marks。 */
  readonly onLetter: ReadonlyMap<number, readonly Point[]>;
  /** 每个上面的变音符号上叠放每个上面的变音符号的位置，次序同 above。 */
  readonly onMark: ReadonlyMap<number, readonly Point[]>;
  readonly marks: readonly number[];
  readonly above: readonly number[];
}

/** 字体里的字母字形（用展示形式的编码称呼）和每个变音符号的位置。 */
export function placeMarks(bitmaps: ReadonlyMap<number, Bitmap>): Placement {
  const marks = MARKS.filter((code) => bitmaps.has(code));
  const forms = [...LETTERS.values(), ...LIGATURES.values()].flatMap(({ isol, fina, init, medi }) =>
    [isol, fina, init, medi].filter((code) => code !== undefined),
  );
  const onLetter = new Map(
    forms
      .filter((code) => bitmaps.has(code))
      .map((code) => [
        code,
        marks.map((mark) =>
          markAnchor(
            present(bitmaps.get(code), '字母'),
            present(bitmaps.get(mark), '符号'),
            BELOW.has(mark),
          ),
        ),
      ]),
  );
  const above = marks.filter((code) => !BELOW.has(code));
  const onMark = new Map(
    above.map((under) => [
      under,
      above.map((over) =>
        stackAnchor(present(bitmaps.get(under), '符号'), present(bitmaps.get(over), '符号')),
      ),
    ]),
  );
  return { onLetter, onMark, marks, above };
}

/** GDEF、GSUB、GPOS。glyphOf 按字符编码给字形编号，没有这个字时返回 undefined。 */
export function arabicTables(
  glyphCount: number,
  glyphOf: (code: number) => number | undefined,
  { onLetter, onMark, marks, above }: Placement,
): Map<string, Buffer> {
  const glyph = (code: number): number => present(glyphOf(code), `U+${code.toString(16)} 的字形`);
  const single = (position: 'init' | 'medi' | 'fina'): [string, Lookup] => {
    const map = new Map<number, number>();
    for (const [letter, forms] of LETTERS) {
      const to = forms[position];
      if (to !== undefined && glyphOf(letter) !== undefined) map.set(glyph(letter), glyph(to));
    }
    return [position, { kind: 'single', map }];
  };
  const lam = present(LETTERS.get(LAM), 'lam');
  const ligatures = new Map(
    (
      [
        ['init', 'isol'],
        ['medi', 'fina'],
      ] as const
    ).map(([first, result]) => [
      glyph(present(lam[first], 'lam 的字形')),
      [...LIGATURES].map(([alef, forms]) => ({
        rest: [glyph(present(LETTERS.get(alef)?.fina, 'alef 的词尾字形'))],
        glyph: glyph(present(forms[result], '合字')),
      })),
    ]),
  );
  const anchors = (
    positions: ReadonlyMap<number, readonly Point[]>,
    of: readonly number[],
    toMark: boolean,
  ): Lookup => ({
    kind: 'anchor',
    toMark,
    marks: of.map(glyph),
    // 字形画的时候整个右移、上移都和点阵坐标一致，见 build.ts 的 glyphsOf。
    anchors: new Map(
      [...positions].map(([code, points]) => [
        glyph(code),
        points.map(([x, y]): Point => [x * UNIT, y * UNIT]),
      ]),
    ),
  });
  return new Map([
    ['GDEF', gdefTable(glyphCount, new Set(marks.map(glyph)))],
    [
      'GSUB',
      layoutTable([
        single('init'),
        single('medi'),
        single('fina'),
        ['rlig', { kind: 'ligature', map: ligatures }],
      ]),
    ],
    [
      'GPOS',
      layoutTable([
        ['mark', anchors(onLetter, marks, false)],
        ['mkmk', anchors(onMark, above, true)],
      ]),
    ],
  ]);
}
