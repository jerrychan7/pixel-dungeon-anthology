// 核对提交进版本库的像素字体装得下现在的全部词条。不需要源字体。新写的。

import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pixelFontFile, pixelLanguage } from '../../../src/shared/pixel-font.ts';
import { present } from '../../../src/shared/at.ts';
import { charsOf, translationTexts } from './charset.ts';
import { readCmap, woff2Tables } from './source.ts';

/** root 是项目根目录。返回每个问题一行；没有问题时是空数组。 */
export async function checkPixelFonts(root: string): Promise<string[]> {
  const problems: string[] = [];
  for (const [id, texts] of await translationTexts(join(root, 'src'))) {
    const language = present(pixelLanguage(id), id);
    const chars = charsOf(texts);
    for (const size of language.sizes) {
      const file = join('public', pixelFontFile(language, size));
      if (!existsSync(join(root, file))) {
        problems.push(`没有 ${file}，跑 pnpm run fonts 生成。`);
        continue;
      }
      const tables = woff2Tables(readFileSync(join(root, file)));
      const cmap = readCmap(present(tables.get('cmap'), `${file} 的 cmap 表`));
      const missing = [...chars].filter((c) => !cmap.has(c.codePointAt(0) ?? 0));
      if (missing.length > 0) {
        problems.push(
          `${file} 缺 ${missing.length} 个字：${missing.join('')}。跑 pnpm run fonts。`,
        );
      }
    }
  }
  return problems;
}
