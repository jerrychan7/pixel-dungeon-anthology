// 首页的像素字体的生成器：fonts/hub-语言-字号.woff2，只含首页词条用到的字。新写的。
// 接口和缓存见 [cache.ts](/scripts/lib/generated-assets/cache.ts)，切字体的办法和游戏的字体一样。

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { present } from '../../../src/shared/at.ts';
import { hubFontFile, hubPixelLanguage } from '../../../src/shared/hub-font.ts';
import { LANGUAGE_CODES } from '../../../src/shared/languages.ts';
import type { PixelLanguage } from '../../../src/shared/pixel-font.ts';
import type { AssetGenerator } from '../generated-assets/cache.ts';
import { snapshotCode } from '../generated-assets/code-files.ts';
import { defaultExport } from '../i18n/bundle.ts';
import { baseChars, charsOf } from './charset.ts';
import { inWorker, strings } from './generator.ts';
import { missingProblems, sourcesFor, type Subset } from './subsets.ts';
import { sourceFile, vendorFont } from './vendor.ts';

const ROOT = fileURLToPath(new URL('../../..', import.meta.url)).replace(/[/\\]$/, '');
const CODE = snapshotCode(
  join(ROOT, 'scripts/lib/pixel-font/hub.ts'),
  join(ROOT, 'scripts/lib/pixel-font/worker.ts'),
);

/** 移植自哪一版、游戏叫什么，会填进首页的句子里。 */
const LOCK = 'upstream.lock.json';

function translationFile(root: string, { id }: PixelLanguage): string {
  return join(root, 'src/ui/site/i18n', `${id}.ts`);
}

/**
 * 要切的字：词条里的字，加上填进句子的游戏名和版本号、页面里写的星号。阿拉伯语另加各位置的字形。
 * texts 是这种语言首页的全部词条。
 */
export function planHubSubset(
  root: string,
  language: PixelLanguage,
  texts: readonly string[],
): Subset {
  const size = present(language.sizes[0], '首页的字号');
  const sources = sourcesFor(language, size).map((one) => vendorFont(root, one.variant, one.size));
  const has = (char: string): boolean => sources.some((font) => font.has(char.codePointAt(0) ?? 0));
  const lock: unknown = JSON.parse(readFileSync(join(root, LOCK), 'utf8'));
  const ported: unknown = Reflect.get(
    Object(Reflect.get(Object(lock), 'original/pixel-dungeon')),
    'ported',
  );
  // 星号：语言列表最后解释星号的那一句，开头的星号写在页面里，不在词条里。
  const used = charsOf([...texts, `Pixel Dungeon ${String(ported)}`, '*']);
  // 阿拉伯字母按在词里的位置换字形，那些字形不在词条的字符里。
  const forms =
    language.variant === 'arabic'
      ? baseChars(language).ifPresent.filter((c) => c >= '\uFE70' && has(c))
      : [];
  const chars = new Set([...used, ...forms]);
  return {
    language,
    size,
    file: hubFontFile(language),
    chars,
    used: used.size,
    borrowed: [],
    missing: [...chars].filter((c) => !has(c)),
    ...(language.variant === 'arabic' ? { texts } : {}),
  };
}

export async function hubTexts(root: string, language: PixelLanguage): Promise<string[]> {
  return strings(await defaultExport(translationFile(root, language)));
}

export function hubFontGenerators(root = ROOT): AssetGenerator[] {
  return LANGUAGE_CODES.flatMap((code) => hubPixelLanguage(code) ?? []).map((language) => {
    const file = hubFontFile(language);
    const size = present(language.sizes[0], '首页的字号');
    return {
      name: `pixel-font-hub-${language.id}`,
      owns: (path) => path === file,
      hashed: () => [file],
      inputs: () => [
        ...sourcesFor(language, size).map((one) => join(root, sourceFile(one.variant, one.size))),
        translationFile(root, language),
        join(root, LOCK),
      ],
      code: CODE,
      salt: `brotli ${process.versions['brotli']}`,
      generate: async () => {
        const subset = planHubSubset(root, language, await hubTexts(root, language));
        const problems = missingProblems([subset]);
        if (problems.length > 0) {
          throw new Error(problems.join('\n'));
        }
        return new Map([[file, await inWorker(root, subset)]]);
      },
    };
  });
}
