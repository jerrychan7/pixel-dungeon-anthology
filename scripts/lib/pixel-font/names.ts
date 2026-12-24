// 只含各语言自己名字里的字的小字体。语言列表在哪种界面语言下都用它，名字的样子才都一样。新写的。
// 每个名字的字取自那种语言自己的源字体：中文、日文、韩文是缝合像素字体各自地区的字形，希伯来语是
// Pixelated Elegance，阿拉伯语是 Arabixel Adventure，别的是缝合像素字体的 latin。接口和缓存见
// [cache.ts](/scripts/lib/generated-assets/cache.ts)。

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { present } from '../../../src/shared/at.ts';
import { LANGUAGE_CODES, type LanguageCode, shownName } from '../../../src/shared/languages.ts';
import { NAME_FONT_SIZES, nameFontFile, pixelLanguage } from '../../../src/shared/pixel-font.ts';
import type { AssetGenerator } from '../generated-assets/cache.ts';
import { snapshotCode } from '../generated-assets/code-files.ts';
import { buildPixelFont } from './build.ts';
import { openSourceFont, type SourceFont } from './source.ts';
import { sourceFile, vendorFont } from './vendor.ts';

type NameFontSize = (typeof NAME_FONT_SIZES)[number];

const ROOT = fileURLToPath(new URL('../../..', import.meta.url)).replace(/[/\\]$/, '');
const CODE = snapshotCode(join(ROOT, 'scripts/lib/pixel-font/names.ts'));

/** Arabixel Adventure 的像素字号只有 13 一种。 */
const ARABIC = { file: 'assets/arabixel/Arabixel Adventure.ttf', size: 13 };

/** 语言列表里名字以外的字：译了百分之几的数字和括号、没有审校的星号。 */
const AROUND = ' ()%*0123456789';

function fontOf(root: string, code: LanguageCode, size: NameFontSize): SourceFont {
  if (code === 'ar') {
    return openSourceFont(readFileSync(join(root, ARABIC.file)), ARABIC.size);
  }
  const variant = pixelLanguage(code)?.variant ?? 'latin';
  return vendorFont(root, variant, variant === 'hebrew' ? 9 : size);
}

/** 字体里要放的每个字，和它取自哪个源字体。几个名字都有的字按语言表里靠前的那个取。 */
export function nameGlyphs(root: string, size: NameFontSize): Map<string, SourceFont> {
  const chars = new Map<string, SourceFont>();
  const add = (text: string, font: SourceFont) => {
    for (const char of text) {
      if (!chars.has(char)) chars.set(char, font);
    }
  };
  add(AROUND, fontOf(root, 'en', size));
  for (const code of LANGUAGE_CODES) {
    add(shownName(code), fontOf(root, code, size));
  }
  return chars;
}

export function buildNameFont(root: string, size: NameFontSize): Buffer {
  const chars = nameGlyphs(root, size);
  const fontFor = (code: number) => present(chars.get(String.fromCodePoint(code)), '名字里的字');
  const combined: SourceFont = {
    ...fontOf(root, 'en', size),
    has: (code) => fontFor(code).has(code),
    glyph: (code) => fontFor(code).glyph(code),
  };
  // 阿拉伯语的名字从右向左排，颠倒过来才是屏幕上从左到右的顺序。
  const arabic = Array.from(shownName('ar')).toReversed().join('');
  const { woff2, missing } = buildPixelFont(chars.keys(), [combined], size, size, arabic);
  if (missing.length > 0) {
    throw new Error(`语言名字的字体缺这些字：${missing.join('')}`);
  }
  return woff2;
}

export function nameFontGenerators(root = ROOT): AssetGenerator[] {
  return NAME_FONT_SIZES.map((size) => {
    const file = nameFontFile(size);
    const sources = [
      ARABIC.file,
      sourceFile('hebrew', 9),
      ...(['latin', 'zh_hant', 'ja', 'ko'] as const).map((variant) => sourceFile(variant, size)),
    ];
    return {
      name: `pixel-font-names-${size}`,
      owns: (path) => path === file,
      hashed: () => [file],
      inputs: () => sources.map((path) => join(root, path)),
      code: CODE,
      salt: `brotli ${process.versions['brotli']}`,
      generate: () => Promise.resolve(new Map([[file, buildNameFont(root, size)]])),
    };
  });
}
