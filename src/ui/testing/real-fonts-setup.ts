// 开跑文字检查以前生成一次项目的字体：和页面用同一套生成器，写成 ttf（这个引擎不收 woff2）。
// 语言表里标为完整、要用像素字体的语言都生成。新写的。

import { mkdirSync, renameSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { createAssetCache } from '../../../scripts/lib/generated-assets/cache.ts';
import { uiFonts } from '../../../scripts/lib/generated-assets/original.ts';
import { pixelFontGenerators } from '../../../scripts/lib/pixel-font/generator.ts';
import { nameFontGenerators } from '../../../scripts/lib/pixel-font/names.ts';
import { LANGUAGE_CODES, languageInfo } from '../../shared/languages.ts';
import { pixelLanguage } from '../../shared/pixel-font.ts';
import { FONT_DIRECTORY } from './font-directory.ts';
import { woff2ToTtf } from './woff2-to-ttf.ts';

export default async function setup(): Promise<void> {
  const outputs = createAssetCache(join(FONT_DIRECTORY, 'woff2'));
  const complete = LANGUAGE_CODES.filter((c) => languageInfo(c).complete);
  const generators = [
    uiFonts(),
    ...nameFontGenerators(),
    ...complete.flatMap((code) => {
      const language = pixelLanguage(code);
      return language === null ? [] : pixelFontGenerators(language);
    }),
  ];
  mkdirSync(FONT_DIRECTORY, { recursive: true });
  await Promise.all(
    generators.map(async (generator) => {
      for (const [path, woff2] of await outputs(generator)) {
        // 先写临时文件再改名：两个测试进程同时跑时读不到写了一半的字体。
        const file = join(FONT_DIRECTORY, basename(path, '.woff2') + '.ttf');
        const temporary = `${file}.${process.pid}`;
        writeFileSync(temporary, woff2ToTtf(woff2));
        renameSync(temporary, file);
      }
    }),
  );
}
