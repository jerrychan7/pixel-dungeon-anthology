// 读版本库里的缝合像素字体源文件（assets/fusion-pixel/，发布包里的原样文件）。新写的。

import { readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import type { PixelLanguage, PixelSize } from '../../../src/shared/pixel-font.ts';
import { LATIN_PUNCTUATION, type PackedGlyph } from './latin-punctuation.ts';
import { type Bitmap, openSourceFont, type SourceFont } from './source.ts';

type Variant = PixelLanguage['variant'];

/** 某个字形变体某个字号从哪个文件读。latin 没有放进版本库，读 zh_hans 再换掉几个标点。 */
export function sourceFile(variant: Variant, size: PixelSize): string {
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

function asLatin(font: SourceFont, size: PixelSize): SourceFont {
  const patches = LATIN_PUNCTUATION[size] ?? {};
  return {
    ...font,
    glyph(code) {
      const patch = patches[String.fromCodePoint(code)];
      return patch === undefined ? font.glyph(code) : unpack(patch);
    },
  };
}

const opened = new Map<string, SourceFont>();

/** root 是项目根目录。同一个文件只解一次；开发中换了源字体会重新读。 */
export function vendorFont(root: string, variant: Variant, size: PixelSize): SourceFont {
  const file = join(root, sourceFile(variant, size));
  const { size: length, mtimeMs } = statSync(file);
  const key = `${file}\0${length}\0${mtimeMs}`;
  let font = opened.get(key);
  if (font === undefined) {
    font = openSourceFont(readFileSync(file), size);
    opened.set(key, font);
  }
  return variant === 'latin' ? asLatin(font, size) : font;
}
