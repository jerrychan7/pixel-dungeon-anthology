// 读版本库里的像素字体源文件（assets/fusion-pixel/、assets/pixelated-elegance/ 和 assets/arabixel/，发布包里的原样文件）。新写的。

import { readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import type { PixelLanguage, PixelSize } from '../../../src/shared/pixel-font.ts';
import { LATIN_PUNCTUATION, type PackedGlyph } from './latin-punctuation.ts';
import { type Bitmap, openSourceFont, type SourceFont } from './source.ts';

type Variant = PixelLanguage['variant'];

/** Arabixel Adventure 自己的像素字号只有 13 一种。 */
export const ARABIC_SOURCE = { file: 'assets/arabixel/Arabixel Adventure.ttf', size: 13 };

/** 某个字形变体某个字号从哪个文件读。latin 没有放进版本库，读 zh_hans 再换掉几个标点。 */
export function sourceFile(variant: Variant, size: PixelSize): string {
  if (variant === 'hebrew') {
    if (size !== 9)
      throw new Error(`Pixelated Elegance 只有 9 像素一种字号，没有 ${size} 像素的。`);
    return 'assets/pixelated-elegance/Pixelated Elegance.ttf';
  }
  // 切阿拉伯语字体时字号只定缝合像素字体取哪一套，Arabixel 的一个像素对那一套的一个像素。
  if (variant === 'arabic') return ARABIC_SOURCE.file;
  const stored = variant === 'latin' ? 'zh_hans' : variant;
  return `assets/fusion-pixel/px${size}/fusion-pixel-${size}px-proportional-${stored}.otf.woff2`;
}

function unpack([advance, left, bottom, rows]: PackedGlyph): Bitmap {
  const lines = rows.split(' ').toReversed();
  return {
    advance,
    pixels: lines.flatMap((line, y) =>
      Array.from(line).flatMap((dot, x): [number, number][] =>
        dot === '#' ? [[left + x, bottom + y]] : [],
      ),
    ),
  };
}

// Pixelated Elegance 没有希伯来语的连接号 ־（U+05BE），这里补一个：和字母上沿齐平的一条横线，
// 宽度和步进同它的连字符。缝合像素字体也没有这个字。
const HEBREW_PATCHES: Readonly<Record<string, PackedGlyph>> = {
  '\u05be': [4, 0, 5, '###'],
};

/** patches 里的字换掉源字体的点阵；源字体没有的字也算有了。 */
function patched(font: SourceFont, patches: Readonly<Record<string, PackedGlyph>>): SourceFont {
  return {
    ...font,
    has: (code) => String.fromCodePoint(code) in patches || font.has(code),
    glyph(code) {
      const patch = patches[String.fromCodePoint(code)];
      return patch === undefined ? font.glyph(code) : unpack(patch);
    },
  };
}

const opened = new Map<string, SourceFont>();

/** 希伯来文的区段和它的展示形式区段。 */
const isHebrew = (code: number): boolean =>
  (code >= 0x590 && code <= 0x5ff) || (code >= 0xfb1d && code <= 0xfb4f);

/**
 * 只认希伯来文的字。Pixelated Elegance 也有数字、符号和拉丁字母，不用它的：希伯来语的这些字取缝合像素
 * 字体 10 像素的，那一套的数字和大写字母同样从基线起高 7 个像素。
 */
function hebrewOnly(font: SourceFont): SourceFont {
  return { ...font, has: (code) => isHebrew(code) && font.has(code) };
}

// Arabixel 画的词尾 seen、sheen、sad、dad 右边够不到连笔的那两行，和前一个字母只在斜角上碰着，
// 描边以后看着是断的。各补一个像素。
const ARABIC_JOINS: readonly number[] = [0xfeb2, 0xfeb6, 0xfeba, 0xfebe];

function joined(font: SourceFont): SourceFont {
  return {
    ...font,
    glyph(code) {
      const bitmap = font.glyph(code);
      return ARABIC_JOINS.includes(code)
        ? { ...bitmap, pixels: [...bitmap.pixels, [bitmap.advance - 1, 1]] }
        : bitmap;
    },
  };
}

/** 阿拉伯文的区段和它的展示形式区段。 */
const isArabic = (code: number): boolean =>
  (code >= 0x600 && code <= 0x6ff) || (code >= 0xfb50 && code <= 0xfefc);

/** 只认阿拉伯文的字。Arabixel 的数字画的是阿拉伯文里的数字写法，数字和别的符号取缝合像素字体的。 */
function arabicOnly(font: SourceFont): SourceFont {
  return { ...font, has: (code) => isArabic(code) && font.has(code) };
}

/** root 是项目根目录。同一个文件只解一次；开发中换了源字体会重新读。 */
export function vendorFont(root: string, variant: Variant, size: PixelSize): SourceFont {
  const file = join(root, sourceFile(variant, size));
  const { size: length, mtimeMs } = statSync(file);
  const key = `${file}\0${length}\0${mtimeMs}`;
  let font = opened.get(key);
  if (font === undefined) {
    font = openSourceFont(readFileSync(file), variant === 'arabic' ? ARABIC_SOURCE.size : size);
    opened.set(key, font);
  }
  if (variant === 'arabic') return arabicOnly(joined(font));
  if (variant === 'latin') return patched(font, LATIN_PUNCTUATION[size] ?? {});
  return variant === 'hebrew' ? hebrewOnly(patched(font, HEBREW_PATCHES)) : font;
}
