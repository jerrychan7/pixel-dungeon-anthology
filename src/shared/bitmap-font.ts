// 原版五张位图字体图的数据：字符表、怎样切字、每张图的尺寸，以及按字号选哪一张。
// 画布（src/render）、界面（src/ui）和生成网页字体的脚本（scripts/lib/bitmap-font）共用。
// 这个文件不导入任何东西，脚本才能用 node 直接读它。
// 对应 [BitmapText.java](/pd.ignore/original/PD-classes/com/watabou/noosa/BitmapText.java#LATIN_UPPER,LATIN_FULL,splitBy)。
// 对应 [PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#create:103-134,chooseFont:150-206)。

export const LATIN_UPPER = ' !"#$%&\'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ';
export const LATIN_FULL =
  ' !"#$%&\'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~\u007F';

export interface FontSheet {
  /** 图的文件名去掉 `.png`。 */
  readonly name: 'font1x' | 'font15x' | 'font2x' | 'font25x' | 'font3x';
  /** 一行字占图上几行像素。 */
  readonly height: number;
  /** 原版画布这边切字时不传 height，用整张图的高。 */
  readonly usesImageHeight?: true;
  readonly baseLine: number;
  readonly tracking: number;
  /** chooseFontSheet 里除字号的那个数。 */
  readonly base: number;
}

export const FONT_SHEETS = {
  // 3x5 (6)
  font1x: { name: 'font1x', height: 8, usesImageHeight: true, baseLine: 6, tracking: -1, base: 7 },
  // 5x8 (10)
  font15x: { name: 'font15x', height: 12, baseLine: 9, tracking: -1, base: 10 },
  // 6x10 (12)
  font2x: { name: 'font2x', height: 14, baseLine: 11, tracking: -1, base: 12 },
  // 7x12 (15)
  font25x: { name: 'font25x', height: 17, baseLine: 13, tracking: -1, base: 14 },
  // 9x15 (18)
  font3x: { name: 'font3x', height: 22, baseLine: 17, tracking: -2, base: 19 },
} as const satisfies Record<FontSheet['name'], FontSheet>;

/** 一个字在图上占的列：从 left 起，到 right 之前。 */
export interface GlyphColumns {
  readonly char: string;
  readonly left: number;
  readonly right: number;
}

/**
 * 按分隔列把图切成一个个字，按 chars 的顺序返回；空格排在最前面。
 * isSeparator 回答某一列从上到下是不是都是分隔色。
 */
export function splitColumns(
  width: number,
  isSeparator: (x: number) => boolean,
  chars: string,
): GlyphColumns[] {
  // 图左边第一段分隔列的宽度就是空格的宽度。
  let pos = 0;
  while (pos < width && isSeparator(pos)) {
    pos += 1;
  }
  const glyphs: GlyphColumns[] = [{ char: ' ', left: 0, right: pos }];

  for (let i = 0; i < chars.length; i += 1) {
    const char = chars.charAt(i);
    if (char === ' ') {
      continue;
    }
    // 第 pos 列不检查，直接当成字的第一列；所以每个字至少一列宽，两列分隔色相邻时，第二列算成下一个字的开头。
    let separator = pos + 1;
    while (separator < width && !isSeparator(separator)) {
      separator += 1;
    }
    glyphs.push({ char, left: pos, right: separator });
    pos = separator + 1;
  }
  return glyphs;
}

/** 选中的字体图，和一个图上像素画成几个屏幕像素。 */
export interface FontChoice {
  readonly sheet: FontSheet;
  readonly times: number;
}

/** 选一张图，放大整数倍以后最接近想要的字号。pt 是想要的字号换算成的屏幕像素数。 */
export function chooseFontSheet(pt: number): FontChoice {
  const { font1x, font15x, font2x, font25x, font3x } = FONT_SHEETS;
  const choose = (sheet: FontSheet): FontChoice => ({ sheet, times: Math.trunc(pt / sheet.base) });

  // 每一档里，差一点就到两倍时，改用小一号的字体放大。照原版写：只有第一档真的走得到这个分支。
  if (pt >= 19) {
    const scale = pt / 19;
    return scale >= 1.5 && scale < 2 ? choose(font25x) : choose(font3x);
  }
  if (pt >= 14) {
    const scale = pt / 14;
    return scale >= 1.8 && scale < 2 ? choose(font2x) : choose(font25x);
  }
  if (pt >= 12) {
    const scale = pt / 12;
    return scale >= 1.7 && scale < 2 ? choose(font15x) : choose(font2x);
  }
  if (pt >= 10) {
    const scale = pt / 10;
    return scale >= 1.4 && scale < 2 ? choose(font1x) : choose(font15x);
  }
  return { sheet: font1x, times: Math.max(1, Math.trunc(pt / font1x.base)) };
}
