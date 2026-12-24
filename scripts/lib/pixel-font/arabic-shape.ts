// 按字体里的连写规则，把一段阿拉伯文排成屏幕上的字形和位置，并据此定每个字形的描边要让开哪些像素。
// 切字体和测试用它；页面上的排版由浏览器按字体里的 GSUB、GPOS 做。新写的。

import { at, present } from '../../../src/shared/at.ts';
import { type Forms, LETTERS, LIGATURES, markShape, MARKS, type Placement } from './arabic.ts';
import type { Bitmap } from './source.ts';

const LAM = 0x644;
const SHADDA = 0x651;

/** 一个字母（或合字）和它带的变音符号。 */
interface Cluster {
  letter: number;
  forms: Forms | undefined;
  marks: number[];
  joinsBefore: boolean;
  joinsAfter: boolean;
}

/** 这个字母能不能和后一个连：有词首字形的能。 */
const reaches = ({ forms }: Cluster): boolean => forms?.init !== undefined;
/** 这个字母能不能和前一个连：有词尾字形的能。 */
const accepts = ({ forms }: Cluster): boolean => forms?.fina !== undefined;

function clusters(text: string): Cluster[] {
  const result: Cluster[] = [];
  for (const char of text) {
    const code = present(char.codePointAt(0), '字符编码');
    if (MARKS.includes(code)) {
      present(result.at(-1), '变音符号前面的字母').marks.push(code);
      continue;
    }
    result.push({
      letter: code,
      forms: LETTERS.get(code),
      marks: [],
      joinsBefore: false,
      joinsAfter: false,
    });
  }
  for (let i = 1; i < result.length; i += 1) {
    const [before, after] = [at(result, i - 1), at(result, i)];
    if (reaches(before) && accepts(after)) {
      before.joinsAfter = true;
      after.joinsBefore = true;
    }
  }
  return result;
}

/** lam 后面跟着能并成一个字形的 alef 时并起来，两边的变音符号都归它。 */
function ligate(list: Cluster[]): Cluster[] {
  const result: Cluster[] = [];
  for (let i = 0; i < list.length; i += 1) {
    const one = at(list, i);
    const next = list[i + 1];
    const forms = next === undefined ? undefined : LIGATURES.get(next.letter);
    if (one.letter === LAM && next !== undefined && forms !== undefined) {
      result.push({ ...one, forms, marks: [...one.marks, ...next.marks], joinsAfter: false });
      i += 1;
    } else {
      result.push(one);
    }
  }
  return result;
}

function formOf({ letter, forms, joinsBefore, joinsAfter }: Cluster): number {
  if (forms === undefined) return letter;
  if (joinsBefore && joinsAfter) return present(forms.medi, '词中字形');
  if (joinsBefore) return present(forms.fina, '词尾字形');
  return joinsAfter ? present(forms.init, '词首字形') : forms.isol;
}

export interface Placed {
  /** 字形的字符编码：字母是展示形式。 */
  readonly code: number;
  /** 画在哪里：落笔处从这段文字左端算的列数，和基线以上第几行。 */
  readonly x: number;
  readonly y: number;
  readonly mark: boolean;
}

export interface Shaped {
  /** 按屏幕上从左到右。 */
  readonly glyphs: Placed[];
  /** 相连的两个字母字形，先左后右。 */
  readonly joins: [Placed, Placed][];
  readonly width: number;
}

/** 一段连在一起从右向左排的文字：阿拉伯字母、变音符号、阿拉伯标点和中间的空格。 */
const RUN =
  /[\u0621-\u063a\u0641-\u0652\u060c\u061b\u061f]+(?: +[\u0621-\u063a\u0641-\u0652\u060c\u061b\u061f]+)*/gu;

/** 词条里的每一段这样的文字，不重复。 */
export function arabicRuns(texts: Iterable<string>): string[] {
  return [...new Set([...texts].flatMap((text) => text.match(RUN) ?? []))];
}

/** text 是 arabicRuns 的一项。bitmaps 是要进字体的每个字的点阵。 */
export function shapeArabic(
  text: string,
  bitmaps: ReadonlyMap<number, Bitmap>,
  { onLetter, onMark, marks, above: aboveMarks }: Placement,
): Shaped {
  const list = ligate(clusters(text)).toReversed();
  const glyphs: Placed[] = [];
  const joins: [Placed, Placed][] = [];
  let pen = 0;
  let left: { placed: Placed; cluster: Cluster } | undefined;
  for (const cluster of list) {
    const code = formOf(cluster);
    const letter: Placed = { code, x: pen, y: 0, mark: false };
    glyphs.push(letter);
    // 屏幕上左边的那个是后一个字母。
    if (left !== undefined && cluster.joinsAfter) joins.push([left.placed, letter]);
    left = { placed: letter, cluster };
    let above: Placed | undefined;
    // 和浏览器一样把 shadda 排在同一个字母的别的变音符号前面，别的叠在它上面。
    const ordered = cluster.marks.toSorted((a, b) => Number(b === SHADDA) - Number(a === SHADDA));
    for (const mark of ordered) {
      const stacked =
        above === undefined ? undefined : onMark.get(above.code)?.[aboveMarks.indexOf(mark)];
      const [x, y] = present(
        stacked ?? onLetter.get(code)?.[marks.indexOf(mark)],
        '变音符号的位置',
      );
      const placed = {
        code: mark,
        x: (stacked === undefined || above === undefined ? pen : above.x) + x,
        y: (stacked === undefined || above === undefined ? 0 : above.y) + y,
        mark: true,
      };
      glyphs.push(placed);
      if (onMark.has(mark)) above = placed;
    }
    pen += present(bitmaps.get(code), `U+${code.toString(16)} 的点阵`).advance;
  }
  return { glyphs, joins, width: pen };
}

/** 连笔画在基线上面的这两行。 */
const JOIN_ROWS = [0, 1] as const;

/**
 * 每个字形的描边不能涂的像素，坐标从它自己的落笔处算。浏览器一个字形一个字形地画，先后不由字体决定，
 * 描边只要不涂别的字形的笔画，那些笔画就不会被盖掉。两部分合起来：连着相邻字母的那一边，紧挨步进范围
 * 外面的连笔两行一律不涂，哪两个字母挨在一起接笔处都不断；runs 里实际挨着排的字形，它们的笔画都不涂。
 * 不按每一种可能的相邻字母让，那样描边缺得很多。
 */
export function takenByNeighbours(
  bitmaps: ReadonlyMap<number, Bitmap>,
  placement: Placement,
  runs: Iterable<string>,
): Map<number, Set<string>> {
  const taken = new Map<number, Set<string>>([...bitmaps.keys()].map((code) => [code, new Set()]));
  const of = (code: number) => present(taken.get(code), `U+${code.toString(16)} 的点阵`);
  const reserve = (code: number | undefined, sides: readonly ('left' | 'right')[]) => {
    const bitmap = code === undefined ? undefined : bitmaps.get(code);
    if (code === undefined || bitmap === undefined) return;
    for (const side of sides) {
      const x = side === 'left' ? -1 : bitmap.advance;
      for (const y of JOIN_ROWS) of(code).add(`${x},${y}`);
    }
  };
  // 阿拉伯语从右向左写：词尾字形连右边，词首字形连左边，词中字形两边都连。
  for (const { fina, init, medi } of [...LETTERS.values(), ...LIGATURES.values()]) {
    reserve(fina, ['right']);
    reserve(init, ['left']);
    reserve(medi, ['left', 'right']);
  }
  const inks = new Map([...bitmaps].map(([code, { pixels }]) => [code, pixels]));
  for (const mark of placement.marks) {
    inks.set(mark, markShape(present(bitmaps.get(mark), '变音符号')).pixels);
  }
  for (const run of runs) {
    const { glyphs } = shapeArabic(run, bitmaps, placement);
    const owners = new Map<string, number>();
    const dots = glyphs.map(({ code, x, y }, i) =>
      present(inks.get(code), '点阵').map(([dx, dy]) => {
        owners.set(`${x + dx},${y + dy}`, i);
        return [x + dx, y + dy] as const;
      }),
    );
    glyphs.forEach(({ code, x, y }, i) => {
      for (const [px, py] of at(dots, i)) {
        for (const dx of [-1, 0, 1]) {
          for (const dy of [-1, 0, 1]) {
            const owner = owners.get(`${px + dx},${py + dy}`);
            if (owner !== undefined && owner !== i) of(code).add(`${px + dx - x},${py + dy - y}`);
          }
        }
      }
    });
  }
  return taken;
}
