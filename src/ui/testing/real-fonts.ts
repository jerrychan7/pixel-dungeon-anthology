// 在测试页面里载入项目自己的字体，文字宽度和换行才和浏览器一样。字体由 real-fonts-setup.ts 生成。新写的。

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { FONT_SHEETS } from '@shared/bitmap-font';
import type { LanguageCode } from '@shared/languages';
import {
  NAME_FONT_SIZES,
  nameFontFamily,
  pixelFontFamily,
  pixelLanguage,
} from '@shared/pixel-font';
import { bitmapFontFamily } from '../bitmap-font-css';
import { FONT_DIRECTORY } from './font-directory';

const loaded = new Map<string, FontFace>();

/** 一套字体的名字不分语言（见 pixelFontFamily），换语言时换掉上一种语言的像素字体。 */
export async function loadRealFonts(code: LanguageCode): Promise<void> {
  const language = pixelLanguage(code);
  const faces = [
    ...Object.values(FONT_SHEETS).map(({ name }) => [bitmapFontFamily(name), name] as const),
    ...NAME_FONT_SIZES.map((size) => [nameFontFamily(size), `names-${size}`] as const),
    ...(language?.sizes ?? []).map(
      (size) => [pixelFontFamily(size), `${language?.id}-${size}`] as const,
    ),
  ];
  for (const [family, file] of faces) {
    const previous = loaded.get(family);
    if (previous !== undefined && previous === loaded.get(file)) {
      continue;
    }
    let face = loaded.get(file);
    if (face === undefined) {
      const bytes = readFileSync(join(FONT_DIRECTORY, `${file}.ttf`));
      face = new FontFace(family, new Uint8Array(bytes).buffer);
      await face.load();
      loaded.set(file, face);
    }
    if (previous !== undefined) {
      document.fonts.delete(previous);
    }
    document.fonts.add(face);
    loaded.set(family, face);
  }
}
