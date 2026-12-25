// 从取数到 HTML。命令行（cli.ts）和打包插件调用它。这里不写文件。

import { LANGUAGE_CODES, type LanguageCode } from '@shared/languages';
import { type Messages, setLanguage } from '@shared/i18n';
import { pixelLanguage } from '@shared/pixel-font';
import { SOURCE_URL } from '@shared/project-url';
import { renderDirectory, renderPage, stylesheet } from '../layout/shell';
import { CATEGORIES } from './categories';
import type { Category, Collected } from './category';
import {
  type ContentsItem,
  contentsOf,
  listedOf,
  createContext,
  type SpriteAtlas,
  picturePath,
} from './context';
import { englishGrammar } from './english';
import { emphasize, plainText, trustedHtml } from './html';
import { common } from './draft';
import { type Draft, draftText } from './draft-format';
import { checkLinks } from './links';
import { headingFont } from '../layout/fonts';
import { sharedProblems } from './shared-check';
import { searchData } from './search-data';
import {
  directoryPath,
  GAME,
  type PageId,
  isPage,
  PAGES,
  pageLanguage,
  pagePath,
  relativeUrl,
} from './pages';
import { openScene } from './scene';
import type { CategoryName, SharedData } from './types';

export { digestOf } from './draft-format';
export type { SpriteAtlas } from './context';
export { picturePath };
export { headingFont, stylesheet };

export const STYLESHEET = 'assets/wiki-style.css';
/** 浏览器脚本：源文件和产物路径。打包由调用方做。 */
export const CLIENT_ENTRY = 'src/wiki/layout/client.ts';
export const CLIENT_SCRIPT = 'assets/wiki-client.js';
const LICENCES = 'licenses/README.txt';

export interface SiteOptions {
  readonly languages: readonly { readonly code: LanguageCode; readonly messages?: Messages }[];
  /** 只生成这些分类的页面；不给时生成全部，只在本地预览的分类除外。 */
  readonly categories?: readonly string[];
  /** 站点的正式网址，以 / 结尾。hreflang 和 canonical 要写完整地址。 */
  readonly siteUrl: string;
  /** 页面里的图从哪张大图上切。 */
  readonly atlas: SpriteAtlas;
  /** 怎样得到一个分类的取数结果；不给时现取。测试用存下的结果。 */
  readonly collect?: (category: Category) => Collected;
}

export interface PageOutput {
  /** 从站点根算的文件路径。 */
  readonly path: string;
  readonly language: LanguageCode;
  readonly html: string;
  /** 本页 h1–h6 的文字，用来切字体子集和查缺字。 */
  readonly headings: readonly string[];
}

export interface Site {
  readonly pages: readonly PageOutput[];
  /** 页面以外要写的文本文件：样式表和各语言的搜索数据。 */
  readonly files: ReadonlyMap<string, string>;
  /** 用到的 wiki 自己的图，src/wiki/interface/ 下的文件名。 */
  readonly pictures: ReadonlySet<string>;
  /** 死链接等问题，空数组表示没有。 */
  readonly problems: readonly string[];
}

export function searchPath(language: LanguageCode): string {
  return `assets/wiki-search-${language}.json`;
}

function mergeShared(all: readonly Partial<SharedData>[]): SharedData {
  return {
    drops: all.flatMap((part) => part.drops ?? []),
    found: all.flatMap((part) => part.found ?? []),
    foundRuns: Math.max(0, ...all.map((part) => part.foundRuns ?? 0)),
    buffSources: all.flatMap((part) => part.buffSources ?? []),
  };
}

interface Build {
  readonly options: SiteOptions;
  readonly selected: readonly Category[];
  readonly collected: ReadonlyMap<CategoryName, Collected>;
  readonly shared: SharedData;
  readonly drafts: ReadonlyMap<CategoryName, Draft>;
  readonly pictures: Set<string>;
  /** 各页各语言能搜到的小标题和列表项，键是“语言 页面”。 */
  readonly findable: Map<string, readonly ContentsItem[]>;
}

const SPOILER_PAGES: ReadonlySet<PageId> = new Set(
  CATEGORIES.flatMap((one) => Object.keys(one.spoilers).filter(isPage)),
);

// 含剧透的页面上提示读者会透露什么的那句话。
function spoilerOf(category: Category, page: PageId, language: LanguageCode) {
  const key = category.spoilers[page];
  if (key === undefined) {
    return undefined;
  }
  const entry = category.draft[key];
  if (entry === undefined) {
    throw new Error(`${category.name} 的草稿里没有 ${key}。`);
  }
  return { page, kind: draftText(entry, language) };
}

function pageTitle(page: PageId, language: LanguageCode): string {
  return draftText(common[`page.${page === '' ? 'home' : page}`], language);
}

function renderBody(build: Build, category: Category, page: PageId, language: LanguageCode) {
  const { options, shared, drafts } = build;
  openScene();
  const messages = options.languages.find((one) => one.code === language)?.messages;
  setLanguage(language, messages);
  const { atlas } = options;
  const ctx = createContext({
    language,
    page,
    shared,
    category: category.name,
    drafts,
    atlas,
    spoilers: SPOILER_PAGES,
  });
  const body = build.collected.get(category.name)?.render(page, ctx);
  if (body === undefined) {
    throw new Error(`${category.name} 没有取数。`);
  }
  for (const picture of ctx.pictures) {
    build.pictures.add(picture);
  }
  const contents = contentsOf(body);
  const findable = [...contents, ...listedOf(body)];
  build.findable.set(`${language} ${page}`, findable);
  return { body, contents, findable };
}

// 搜索数据要的小标题和列表项：这一页这种语言已经渲染过就用存下的。
function findableFor(build: Build, category: Category, page: PageId, language: LanguageCode) {
  return (
    build.findable.get(`${language} ${page}`) ??
    renderBody(build, category, page, language).findable
  );
}

/**
 * 页面里用标题字体显示的文字。从最后的 HTML 里取，不经 ctx.heading 直接写的标题也算得到。
 * 标签之间和属性里的 < 都转义过，不会把别处当成标题。
 */
export function headingTexts(html: string): string[] {
  return [...html.matchAll(/<(h[1-6])\b[^>]*>([\s\S]*?)<\/\1>/g)].map((match) =>
    // 不断行空格按空格画。
    plainText(trustedHtml((match[2] ?? '').replaceAll('&nbsp;', ' '))),
  );
}

function searchOf(build: Build, code: LanguageCode): string {
  return searchData({
    language: code,
    messages: build.options.languages.find((one) => one.code === code)?.messages,
    selected: build.selected,
    contentsOf: (category, page, language) => findableFor(build, category, page, language),
  });
}

function buildPage(build: Build, category: Category, page: PageId, language: LanguageCode) {
  const { options, selected } = build;
  const { body, contents } = renderBody(build, category, page, language);
  const path = pagePath(page, language);
  const own = options.languages
    .map(({ code }) => code)
    .filter((code) => pageLanguage(page, code) === code);
  const title = pageTitle(page, language);
  const pages = selected
    .flatMap((one) => one.pages)
    .filter((one) => one !== '')
    .map((one) => ({
      page: one,
      title: pageTitle(one, pageLanguage(one, language)),
      url: relativeUrl(path, pagePath(one, pageLanguage(one, language))),
      current: one === page,
      spoiler: SPOILER_PAGES.has(one),
    }));
  const html = renderPage({
    language,
    title,
    canonical: options.siteUrl + path,
    alternates: own.map((code) => ({
      language: code,
      url: options.siteUrl + pagePath(page, code),
    })),
    stylesheet: relativeUrl(path, STYLESHEET),
    script: relativeUrl(path, CLIENT_SCRIPT),
    siteHomeUrl: relativeUrl(path, ''),
    homeUrl: relativeUrl(path, pagePath('', language)),
    licencesUrl: relativeUrl(path, LICENCES),
    searchUrl: relativeUrl(path, searchPath(language)),
    pages,
    languages: own.map((code) => ({
      language: code,
      url: relativeUrl(path, pagePath(page, code)),
      current: code === language,
    })),
    contents,
    spoiler: spoilerOf(category, page, language),
    body: language === 'en' ? englishGrammar(emphasize(body)) : emphasize(body),
  });
  return { path: `${path}index.html`, language, html, headings: headingTexts(html) };
}

// wiki/ 和 wiki/<语言>/ 下列出各个游戏的 wiki 的小页面。
function directoryPage(options: SiteOptions, code: LanguageCode): PageOutput {
  const path = directoryPath(code);
  const title = draftText(common.wiki, code);
  const html = renderDirectory({
    language: code,
    title,
    canonical: options.siteUrl + path,
    stylesheet: relativeUrl(path, STYLESHEET),
    siteHomeUrl: relativeUrl(path, ''),
    wikis: [
      {
        url: relativeUrl(path, pagePath('', code)),
        title: draftText(common['page.home'], code),
      },
    ],
    languages: options.languages.map((one) => ({
      language: one.code,
      url: relativeUrl(path, directoryPath(one.code)),
      current: one.code === code,
    })),
  });
  return { path: `${path}index.html`, language: code, html, headings: headingTexts(html) };
}

function linkProblems(
  build: Build,
  pages: readonly PageOutput[],
  files: ReadonlyMap<string, string>,
): string[] {
  const { options, selected } = build;
  // 还没做完的分类和没有选中的分类，页面上没有条目，指到它们的锚点不查。
  const all = Object.keys(PAGES).filter(isPage);
  const unfinished = all.filter(
    (page) => !selected.some((one) => one.implemented && one.pages.includes(page)),
  );
  const skip = new Set(
    options.languages.flatMap(({ code }) => unfinished.map((page) => pagePath(page, code))),
  );
  const generated = new Set(selected.flatMap((one) => one.pages));
  const absent = all.filter((page) => !generated.has(page));
  return checkLinks(pages, {
    game: `wiki/${GAME}/`,
    unfinished: skip,
    absent: new Set(LANGUAGE_CODES.flatMap((code) => absent.map((page) => pagePath(page, code)))),
    files: new Set([
      ...files.keys(),
      options.atlas.path,
      ...[...build.pictures].map(picturePath),
      LICENCES,
      CLIENT_SCRIPT,
      // 网站首页不归 wiki 生成。
      '',
    ]),
    source: SOURCE_URL,
  });
}

// 标题字体的地址：每种有像素字体的语言一份，加英文的。字体文件由打包那一步生成。
const TITLE_FONTS: ReadonlySet<string> = new Set(
  ['en', ...LANGUAGE_CODES.flatMap((code) => pixelLanguage(code)?.id ?? [])].map(
    (id) => `../fonts/wiki-title-${id}.woff2`,
  ),
);

/** 样式表里只能指到标题字体。样式表里不用图片。 */
export function styleProblems(css: string): string[] {
  return [...css.matchAll(/url\(['"]?([^'")]+)/g)]
    .map((match) => match[1] ?? '')
    .filter((url) => !TITLE_FONTS.has(url))
    .map((url) => `样式表里的 ${url} 不是标题字体`);
}

/** 取一次数以后，页面可以一页一页地生成。开发服务器按请求调用，打包和命令行用 generate。 */
export interface SiteBuilder {
  /** 这种语言里没有这一页（机制说明）或没有选中它时返回 null。 */
  page(page: PageId, language: LanguageCode): PageOutput | null;
  directory(language: LanguageCode): PageOutput;
  search(language: LanguageCode): string;
  /** 用到的 wiki 自己的图，src/wiki/interface/ 下的文件名。 */
  readonly pictures: ReadonlySet<string>;
  generate(): Site;
}

export function createSite(options: SiteOptions): SiteBuilder {
  const { categories } = options;
  const unknown = categories?.filter((name) => !CATEGORIES.some((one) => one.name === name));
  if (unknown !== undefined && unknown.length > 0) {
    throw new Error(`没有这些分类：${unknown.join('、')}`);
  }
  const selected = CATEGORIES.filter((one) =>
    categories === undefined ? !one.previewOnly : categories.includes(one.name),
  );
  // 反查数据要全部分类的，所以只生成一个分类时别的分类也取数。
  setLanguage('en');
  const collected = new Map(
    CATEGORIES.filter((one) => !one.previewOnly || selected.includes(one)).map((one) => [
      one.name,
      options.collect?.(one) ?? one.collect(),
    ]),
  );
  const build: Build = {
    options,
    selected,
    collected,
    shared: mergeShared([...collected.values()].map(({ shared }) => shared)),
    drafts: new Map(CATEGORIES.map((one) => [one.name, one.draft])),
    pictures: new Set(),
    findable: new Map(),
  };

  return {
    page(page, language) {
      const category = selected.find((one) => one.pages.includes(page));
      return category === undefined || pageLanguage(page, language) !== language
        ? null
        : buildPage(build, category, page, language);
    },
    directory: (language) => directoryPage(options, language),
    search: (language) => searchOf(build, language),
    pictures: build.pictures,
    generate: () => generateAll(build),
  };
}

export function generateSite(options: SiteOptions): Site {
  return createSite(options).generate();
}

function generateAll(build: Build): Site {
  const { options, selected } = build;
  const pages: PageOutput[] = [];
  const files = new Map<string, string>([[STYLESHEET, stylesheet()]]);
  for (const { code } of options.languages) {
    for (const category of selected) {
      for (const page of category.pages) {
        if (pageLanguage(page, code) === code) {
          pages.push(buildPage(build, category, page, code));
        }
      }
    }
    files.set(searchPath(code), searchOf(build, code));
  }
  pages.push(...options.languages.map(({ code }) => directoryPage(options, code)));

  const problems = linkProblems(build, pages, files);
  return {
    pages,
    files,
    pictures: build.pictures,
    problems: [
      ...problems,
      ...sharedProblems(build.shared, build.drafts),
      ...styleProblems(stylesheet()),
    ],
  };
}
