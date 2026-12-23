// 像素字体的生成器：按现在的词条从版本库里的源字体切出页面取的 fonts/语言-字号.woff2。新写的。
// 接口和缓存见 [cache.ts](/scripts/lib/generated-assets/cache.ts)。每种语言一个生成器：改了一种语言的
// 译文只重新生成它，开发服务器也只生成页面要的那种语言。

import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LANGUAGE_CODES } from '../../../src/shared/languages.ts';
import { type PixelLanguage, pixelLanguage } from '../../../src/shared/pixel-font.ts';
import type { AssetGenerator } from '../generated-assets/cache.ts';
import { defaultExport } from '../i18n/bundle.ts';
import { i18nDirs } from '../i18n/tables.ts';
import { buildSubset, missingProblems, planSubsets, sizesFor, type Subset } from './subsets.ts';
import { sourceFile } from './vendor.ts';

const ROOT = fileURLToPath(new URL('../../..', import.meta.url)).replace(/[/\\]$/, '');

// 改了这些文件里任何一个，字体都可能变。
const CODE = [
  'scripts/lib/bitmap-font/woff2.ts',
  'scripts/lib/pixel-font/build.ts',
  'scripts/lib/pixel-font/charset.ts',
  'scripts/lib/pixel-font/generator.ts',
  'scripts/lib/pixel-font/latin-punctuation.ts',
  'scripts/lib/pixel-font/source.ts',
  'scripts/lib/pixel-font/subsets.ts',
  'scripts/lib/pixel-font/vendor.ts',
  'src/shared/languages.ts',
  'src/shared/pixel-font.ts',
];

/** 要用像素字体的语言。有没有译文不在这里管：没有时生成器什么也不给。 */
export const PIXEL_LANGUAGES: readonly PixelLanguage[] = LANGUAGE_CODES.flatMap(
  (code) => pixelLanguage(code) ?? [],
);

/** 这种语言的词条文件，绝对路径。 */
export function translationFiles({ id }: PixelLanguage, root = ROOT): string[] {
  return i18nDirs(root)
    .map((dir) => join(root, dir, `${id}.ts`))
    .filter((file) => existsSync(file));
}

function strings(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  return typeof value === 'object' && value !== null ? Object.values(value).flatMap(strings) : [];
}

/** 这种语言现在要切出的字体；没有译文时是空的。 */
export async function plannedSubsets(language: PixelLanguage, root = ROOT): Promise<Subset[]> {
  const files = translationFiles(language, root);
  if (files.length === 0) return [];
  const texts = await Promise.all(files.map(async (file) => strings(await defaultExport(file))));
  return planSubsets(root, language, texts.flat());
}

export function pixelFontGenerator(language: PixelLanguage, root = ROOT): AssetGenerator {
  const owned = new RegExp(`^fonts/${language.id}-(?:8|10|12)\\.woff2$`);
  return {
    name: `pixel-fonts-${language.id}`,
    owns: (path) => owned.test(path),
    inputs: () => {
      const sources = language.sizes.flatMap((size) =>
        sizesFor(language, size).map((s) => sourceFile(language.variant, s)),
      );
      return [
        ...[...CODE, ...new Set(sources)].map((path) => join(root, path)),
        ...translationFiles(language, root),
      ];
    },
    salt: `brotli ${process.versions['brotli']}`,
    generate: async () => {
      const subsets = await plannedSubsets(language, root);
      const problems = missingProblems(subsets);
      if (problems.length > 0) {
        throw new Error(problems.join('\n'));
      }
      return new Map(subsets.map((subset) => [subset.file, buildSubset(root, subset)]));
    },
  };
}
