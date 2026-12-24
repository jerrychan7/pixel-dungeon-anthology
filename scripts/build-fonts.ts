// 报告现在的词条会切出哪些像素字体、各多大、哪些字要借大一号的字号或者缺。只看结果用：打包和开发
// 服务器自己生成字体，不用先跑它。
// 退出码：0 没有缺字；1 有字哪个源字体都没有。

import { join } from 'node:path';
import { createAssetCache } from './lib/generated-assets/cache.ts';
import {
  PIXEL_LANGUAGES,
  pixelFontGenerators,
  plannedSubsets,
} from './lib/pixel-font/generator.ts';
import { nameFontGenerators } from './lib/pixel-font/names.ts';

const outputs = createAssetCache(join(process.cwd(), 'node_modules/.cache/generated-assets'));
let total = 0;
let failed = false;
for (const language of PIXEL_LANGUAGES) {
  const subsets = await plannedSubsets(language);
  if (subsets.length === 0) continue;
  // 有缺字时生成器抛错，只报缺哪些。
  const complete = subsets.every((subset) => subset.missing.length === 0);
  const built = complete ? await Promise.all(pixelFontGenerators(language).map(outputs)) : [];
  const fonts = new Map(built.flatMap((one) => [...one]));
  failed ||= !complete;
  for (const { file, used, borrowed, missing } of subsets) {
    const length = fonts.get(file)?.length;
    total += length ?? 0;
    console.log(
      `${file}  ${length === undefined ? '没有生成' : `${length} 字节`}，词条用字 ${used} 个`,
    );
    if (borrowed.length > 0) console.log(`  这个字号没有、借了大一号的字：${borrowed.join('')}`);
    if (missing.length > 0) {
      console.error(`  哪个字号都没有，要改译文或换字体：${missing.join('')}`);
    }
  }
}
for (const built of await Promise.all(nameFontGenerators().map(outputs))) {
  for (const [file, font] of built) {
    total += font.length;
    console.log(`${file}  ${font.length} 字节，语言名字用`);
  }
}
console.log(`共 ${total} 字节`);
process.exit(failed ? 1 : 0);
