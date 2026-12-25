// 打包后应当有哪些页面、每一页应当是什么样：从生成页面的代码取，不手写清单。新写的。

import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { LANGUAGE_CODES, type LanguageCode } from '../../src/shared/languages.ts';
import { SITE_URL } from '../../src/shared/project-url.ts';
import { routes } from '../../src/wiki/core/pages.ts';
import { PAGES } from '../pages.plugin.ts';
import type { SiteModule } from '../wiki/load.ts';
import type { Expected, ExpectedPage, Files } from './check.ts';

/** languages 是生成了哪些语言的 wiki，打包时是全部语言。 */
export function expectedPages(
  module: SiteModule,
  languages: readonly LanguageCode[] = LANGUAGE_CODES,
  translated: readonly LanguageCode[] = module.translatedLanguages(),
): Expected {
  const wiki = routes(languages).map(({ path, language, page }): ExpectedPage => ({
    file: `${path}index.html`,
    kind: 'wiki',
    language,
    indexed: module.isIndexed(page, language, translated),
    group: page === null ? '(directory)' : page,
    siteName: module.siteName(page, language),
    wikiHome: page === '',
    core: page === '' && (language === 'en' || language === 'zh-Hans'),
    spoiler: page !== null && module.SPOILER_PAGES.has(page),
  }));
  const handWritten = { language: 'en', group: null, siteName: '', wikiHome: false } as const;
  return {
    siteUrl: SITE_URL,
    pages: [
      ...wiki,
      ...Object.values(PAGES).map((file): ExpectedPage => ({
        ...handWritten,
        file,
        kind: 'site',
        indexed: true,
        core: true,
        spoiler: false,
      })),
      {
        ...handWritten,
        file: '404.html',
        kind: 'not-found',
        indexed: false,
        core: false,
        spoiler: false,
      },
    ],
  };
}

/** 磁盘上的打包产物。 */
export function filesIn(directory: string): Files {
  const names = new Set(
    readdirSync(directory, { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map((entry) => relative(directory, join(entry.parentPath, entry.name)).split(sep).join('/')),
  );
  return { names, read: (name) => readFileSync(join(directory, name)) };
}
