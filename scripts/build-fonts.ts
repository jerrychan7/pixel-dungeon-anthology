// 生成 public/fonts/ 下的像素字体：有译文的每种语言、每个像素字号一个文件。译文更新以后跑一次，结果提交。
// 源字体是缝合像素字体发布页的 `…-proportional-otf.woff2-…zip`，8、10、12 像素的三个包分别解压到
// pd.ignore/fusion-pixel-font/ 下的 px8、px10、px12；放在别处时用环境变量 FUSION_PIXEL_DIR 指。
// 退出码：0 生成好了；1 缺源字体，或者有字哪个源字体都没有。

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { present } from '../src/shared/at.ts';
import {
  type PixelLanguage,
  pixelFontFile,
  pixelLanguage,
  type PixelSize,
} from '../src/shared/pixel-font.ts';
import { buildPixelFont } from './lib/pixel-font/build.ts';
import { baseChars, charsOf, translationTexts } from './lib/pixel-font/charset.ts';
import { openSourceFont, type SourceFont } from './lib/pixel-font/source.ts';

const root = process.cwd();
const sourceDir = process.env['FUSION_PIXEL_DIR'] ?? join(root, 'pd.ignore/fusion-pixel-font');
const opened = new Map<string, SourceFont>();

function source(variant: PixelLanguage['variant'], size: PixelSize): SourceFont {
  const file = join(
    sourceDir,
    `px${size}`,
    `fusion-pixel-${size}px-proportional-${variant}.otf.woff2`,
  );
  let font = opened.get(file);
  if (font === undefined) {
    if (!existsSync(file)) {
      console.error(`fonts：没有源字体 ${file}。怎样取见 scripts/build-fonts.ts 开头。`);
      process.exit(1);
    }
    font = openSourceFont(readFileSync(file), size);
    opened.set(file, font);
  }
  return font;
}

let failed = false;
for (const [id, texts] of await translationTexts(join(root, 'src'))) {
  const language = present(pixelLanguage(id), id);
  const used = charsOf(texts);
  const { always, ifPresent } = baseChars(language);
  for (const size of language.sizes) {
    // 缺字时借更大的字号：大一两个像素，仍然读得出来。
    const sources = language.sizes.filter((s) => s >= size).map((s) => source(language.variant, s));
    const main = present(sources[0], '源字体');
    const extra = ifPresent.filter((c) => main.has(c.codePointAt(0) ?? 0));
    const { woff2, borrowed, missing } = buildPixelFont(
      new Set([...always, ...extra, ...used]),
      sources,
      size,
    );
    const file = join('public', pixelFontFile(language, size));
    mkdirSync(dirname(join(root, file)), { recursive: true });
    writeFileSync(join(root, file), woff2);
    console.log(`${file}  ${woff2.length} 字节，词条用字 ${used.size} 个`);
    if (borrowed.length > 0) {
      console.log(`  这个字号没有、借了大一号的字：${borrowed.join('')}`);
    }
    if (missing.length > 0) {
      console.error(`  哪个字号都没有，要改译文或换字体：${missing.join('')}`);
      failed = true;
    }
  }
}
process.exit(failed ? 1 : 0);
