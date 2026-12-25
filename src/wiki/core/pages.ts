// 页面和地址。页面名发布以后不改。

import { LANGUAGE_CODES, type LanguageCode } from '../../shared/languages.ts';
import type { CategoryName } from './types';

/** 游戏在地址里的编号。 */
export const GAME = 'original';

/** 现在有的各个 wiki。只有一个时 wiki/ 下的目录页不让搜索引擎收录。 */
export const WIKIS: readonly string[] = [GAME];

/** 页面名，也是地址里 wiki/original/[语言/] 后面的部分；首页是空串。 */
export const PAGES = {
  '': 'layout',
  'interface/screen': 'interface',
  'interface/controls': 'interface',
  'interface/windows': 'interface',
  heroes: 'heroes',
  weapons: 'equipment',
  armor: 'equipment',
  potions: 'potions-scrolls',
  scrolls: 'potions-scrolls',
  wands: 'wands-rings',
  rings: 'wands-rings',
  food: 'misc-items',
  'other-items': 'misc-items',
  monsters: 'monsters',
  bosses: 'bosses-characters',
  characters: 'bosses-characters',
  effects: 'effects',
  enchantments: 'enchantments',
  badges: 'badges',
  challenges: 'badges',
  floors: 'levels',
  rooms: 'levels',
  'mechanics/combat': 'mechanics/combat',
  'mechanics/hunger': 'mechanics/hunger',
  'mechanics/levelling': 'mechanics/levelling',
  'mechanics/identification': 'mechanics/identification',
  'tactics/start': 'tactics',
  'tactics/regions': 'tactics',
  'tactics/bosses': 'tactics',
  'tactics/classes': 'tactics',
  // 只在本地预览里生成，见 src/wiki/example/。
  example: 'example',
} as const satisfies Readonly<Record<string, CategoryName>>;

export type PageId = keyof typeof PAGES;

/**
 * 有机制说明和打法页正文的语言，现在是全部。以后新增的语言在八篇译好以前先从这里去掉，链接就指到
 * pageLanguage 给的那一种。scripts/lib/i18n/wiki-body.ts 用 node 直接读这个文件，所以语言表写成
 * 相对路径，不写 @shared。
 */
export const MECHANICS_LANGUAGES: readonly LanguageCode[] = LANGUAGE_CODES;

/** 这一页在这种语言里实际用哪种语言的版本。 */
export function pageLanguage(page: PageId, language: LanguageCode): LanguageCode {
  if (!/^(mechanics|tactics)\//.test(page) || MECHANICS_LANGUAGES.includes(language)) {
    return language;
  }
  return language === 'zh-Hant' ? 'zh-Hans' : 'en';
}

/** 页面所在的目录，从站点根算，以 / 结尾。 */
export function pagePath(page: PageId, language: LanguageCode): string {
  const prefix = language === 'en' ? '' : `${language}/`;
  return `wiki/${GAME}/${prefix}${page === '' ? '' : `${page}/`}`;
}

/** wiki/ 下列出各个游戏的 wiki 的小页面所在的目录。 */
export function directoryPath(language: LanguageCode): string {
  return language === 'en' ? 'wiki/' : `wiki/${language}/`;
}

/** wiki 自己的图在产物里的路径，从站点根算。名字以 wiki- 开头，不会被当成装游戏时要下载的文件。 */
export function picturePath(file: string): string {
  return `assets/wiki-${file}`;
}

export interface Route {
  /** 页面所在的目录，从站点根算，以 / 结尾。 */
  readonly path: string;
  readonly language: LanguageCode;
  /** null 是 wiki/ 下的目录页。 */
  readonly page: PageId | null;
}

/** 这些语言一共有哪些页面，不含只在本地预览里生成的示例页。 */
export function routes(languages: readonly LanguageCode[]): Route[] {
  const pages = Object.keys(PAGES)
    .filter(isPage)
    .filter((page) => page !== 'example');
  return languages.flatMap((language) => [
    { path: directoryPath(language), language, page: null },
    ...pages
      .filter((page) => pageLanguage(page, language) === language)
      .map((page) => ({ path: pagePath(page, language), language, page })),
  ]);
}

/** 从目录 from 到目录或文件 to 的相对地址。两个都从站点根算，目录以 / 结尾。 */
export function relativeUrl(from: string, to: string): string {
  const a = from.split('/').slice(0, -1);
  const b = to.split('/');
  let same = 0;
  while (same < a.length && same < b.length - 1 && a[same] === b[same]) {
    same += 1;
  }
  const url = '../'.repeat(a.length - same) + b.slice(same).join('/');
  return url === '' ? './' : url;
}

export function isPage(name: string): name is PageId {
  return Object.hasOwn(PAGES, name);
}
