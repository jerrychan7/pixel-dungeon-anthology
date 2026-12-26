// 从取数到 HTML。命令行（cli.ts）和打包插件调用它。这里不写文件。

import { LANGUAGE_CODES, LANGUAGES, type LanguageCode } from '@shared/languages';
import { type Messages, setLanguage } from '@shared/i18n';
import { pixelLanguage } from '@shared/pixel-font';
import { pageUrl, type PageUrl, SOURCE_URL } from '@shared/project-url';
import { PREVIEW_IMAGE } from '@shared/preview-image';
import { renderDirectory, renderPage, renderShellParts } from '../layout/shell';
import { assembledPage, shellScript } from '../layout/shell-file';
import { stylesheet } from '../layout/style';
import { headingFont } from '../layout/fonts';
import { headerIcons } from '../layout/header-icons';
import { headScript } from '../layout/head-script';
import { breadcrumbList } from '../layout/breadcrumb';
import { type SeoPage, seoText } from '../layout/page-seo';
import { isIndexed, translatedLanguages } from './indexing';
import { CATEGORIES } from './categories';
import type { Category, Collected } from './category';
import { type ContentsItem, contentsOf, emphasize, headingTexts, listedOf } from './body';
import { englishGrammar } from './english';
import { common } from './draft';
import { type Draft, draftText } from './draft-format';
import { checkLinks } from './links';
import { sharedProblems } from './shared-check';
import { searchData } from './search-data';
import type { PageSeo } from './shell';
import {
  directoryPath,
  GAME,
  type PageId,
  isPage,
  PAGES,
  pageLanguage,
  pagePath,
  picturePath,
  relativeUrl,
} from './pages';
import { createPageInfo } from './page-info';
import { openScene } from './scene';
import type { SpriteAtlas } from './sprite-atlas';
import type { CategoryName, SharedData, SpriteRef } from './types';

export { digestOf } from './draft-format';
export { isIndexed, translatedLanguages } from './indexing';
export { picturePath } from './pages';
export type { SpriteAtlas } from './sprite-atlas';
export { headerIcons, headingFont, headScript };

export const STYLESHEET = 'assets/wiki-style.css';
export const ICONS_FILE = 'assets/wiki-icons.svg';
export const HEAD_SCRIPT = 'assets/wiki-head.js';
/** 浏览器脚本：源文件和产物路径。打包由调用方做。 */
export const CLIENT_ENTRY = 'src/wiki/layout/client.ts';
export const CLIENT_SCRIPT = 'assets/wiki-client.js';
const LICENCES = 'licenses/README.txt';

export interface SiteOptions {
  readonly languages: readonly { readonly code: LanguageCode; readonly messages?: Messages }[];
  /** 只生成这些分类的页面；不给时生成全部，只在本地预览的分类除外。 */
  readonly categories?: readonly string[];
  /** 哪些语言算文字译全、让搜索引擎收录；不给时按词条算。只有测试另给。 */
  readonly translated?: readonly LanguageCode[];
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
  /** 让不让搜索引擎收录。 */
  readonly indexed: boolean;
  /** 本页的完整网址。 */
  readonly url: PageUrl;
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

/** 一种语言的共用文件：页首和页面列表。 */
export function shellPath(language: LanguageCode): string {
  return `assets/wiki-shell-${language}.js`;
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
    pageIcons: Object.fromEntries(all.flatMap((part) => Object.entries(part.pageIcons ?? {}))),
  };
}

interface Build {
  readonly options: SiteOptions;
  readonly selected: readonly Category[];
  readonly collected: ReadonlyMap<CategoryName, Collected>;
  readonly shared: SharedData;
  readonly drafts: ReadonlyMap<CategoryName, Draft>;
  readonly pictures: Set<string>;
  /** wiki 的文字一条不缺的语言。 */
  readonly translated: readonly LanguageCode[];
  /** 生成过的页面里画过的图块，类名 → 图块。 */
  readonly sprites: Map<string, SpriteRef>;
  /** 各页各语言能搜到的小标题和列表项，键是“语言 页面”。 */
  readonly findable: Map<string, readonly ContentsItem[]>;
}

export const SPOILER_PAGES: ReadonlySet<PageId> = new Set(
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
    throw new Error(`${category.name} 的词条里没有 ${key}。`);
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
  const info = createPageInfo({
    language,
    page,
    shared,
    category: category.name,
    drafts,
    atlas,
    spoilers: SPOILER_PAGES,
    sprites: build.sprites,
  });
  const body = build.collected.get(category.name)?.render(page, info);
  if (body === undefined) {
    throw new Error(`${category.name} 没有取数。`);
  }
  for (const picture of info.pictures) {
    build.pictures.add(picture);
  }
  const contents = contentsOf(body);
  const findable = [...contents, ...listedOf(body)];
  build.findable.set(`${language} ${page}`, findable);
  return { body, contents, findable, info };
}

// 搜索数据要的小标题和列表项：这一页这种语言已经渲染过就用存下的。
function findableFor(build: Build, category: Category, page: PageId, language: LanguageCode) {
  return (
    build.findable.get(`${language} ${page}`) ??
    renderBody(build, category, page, language).findable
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

function shellOf(build: Build, language: LanguageCode): string {
  const { options, selected, shared, drafts } = build;
  openScene();
  const messages = options.languages.find((one) => one.code === language)?.messages;
  setLanguage(language, messages);
  const info = createPageInfo({
    language,
    page: '',
    shared,
    category: 'layout',
    drafts,
    atlas: options.atlas,
    spoilers: SPOILER_PAGES,
    sprites: build.sprites,
  });
  const all = selected.flatMap((one) => one.pages);
  const parts = renderShellParts(
    {
      language,
      iconsUrl: `~/${ICONS_FILE}`,
      searchUrl: `~/${searchPath(language)}`,
      homeUrl: `~/${pagePath('', language)}`,
      pages: all
        .filter((one) => one !== '')
        .map((one) => ({
          page: one,
          title: pageTitle(one, pageLanguage(one, language)),
          url: `~/${pagePath(one, pageLanguage(one, language))}`,
          spoiler: SPOILER_PAGES.has(one),
        })),
    },
    info,
  );
  const codes = options.languages.map(({ code }) => code);
  return shellScript({
    lang: language,
    game: `wiki/${GAME}/`,
    ...parts,
    languages: codes.map((code) => [code, LANGUAGES[code].name] as const),
    own: Object.fromEntries(
      all.flatMap((page) => {
        const own = codes.filter((code) => pageLanguage(page, code) === code);
        return own.length === codes.length ? [] : [[page === '' ? 'home' : page, own] as const];
      }),
    ),
  });
}

/** 这一页的标题结尾写的网站名。page 是 null 时是 wiki/ 下的目录页。 */
export function siteName(page: PageId | null, language: LanguageCode): string {
  return page === null ? seoText('anthology.short', language) : pageTitle('', language);
}

/** 面包屑第一项写的整个网站的名字。 */
export function rootName(language: LanguageCode): string {
  return seoText('anthology.full', language);
}

/** 除标题和描述以外每一页都一样的几项。 */
function sharedSeo(siteUrl: string, language: LanguageCode) {
  return {
    image: {
      url: pageUrl(PREVIEW_IMAGE.file, siteUrl),
      type: PREVIEW_IMAGE.type,
      width: PREVIEW_IMAGE.width,
      height: PREVIEW_IMAGE.height,
      alt: seoText('image.alt', language),
    },
  };
}

/** 一个分类页或 wiki 首页的 <head> 数据。own 是有这一页的语言。 */
function pageSeoOf(
  build: Build,
  page: PageId,
  language: LanguageCode,
  own: readonly LanguageCode[],
): PageSeo {
  const { siteUrl } = build.options;
  const { translated } = build;
  const name: SeoPage = page === '' ? 'home' : page;
  const wikiName = siteName(page, language);
  const heading = seoText(`${name}.title`, language);
  const canonical = pageUrl(pagePath(page, language), siteUrl);
  const crumbs = [
    { name: rootName(language), url: pageUrl('', siteUrl) },
    { name: wikiName, url: pageUrl(pagePath('', language), siteUrl) },
    ...(page === '' ? [] : [{ name: pageTitle(page, language), url: canonical }]),
  ];
  return {
    ...sharedSeo(siteUrl, language),
    title: page === '' ? heading : `${heading} · ${wikiName}`,
    description: seoText(`${name}.description`, language),
    canonical,
    siteName: wikiName,
    listing: isIndexed(page, language, translated)
      ? {
          indexed: true,
          alternates: own
            .filter((code) => isIndexed(page, code, translated))
            .map((code) => ({ language: code, url: pageUrl(pagePath(page, code), siteUrl) })),
          breadcrumb: breadcrumbList(crumbs),
        }
      : { indexed: false },
  };
}

function buildPage(build: Build, category: Category, page: PageId, language: LanguageCode) {
  const { options } = build;
  const { body, contents, info } = renderBody(build, category, page, language);
  const path = pagePath(page, language);
  const own = options.languages
    .map(({ code }) => code)
    .filter((code) => pageLanguage(page, code) === code);
  const title = pageTitle(page, language);
  const seo = pageSeoOf(build, page, language, own);
  const shell = {
    language,
    title,
    seo,
    stylesheet: relativeUrl(path, STYLESHEET),
    script: relativeUrl(path, CLIENT_SCRIPT),
    shellUrl: relativeUrl(path, shellPath(language)),
    headScriptUrl: relativeUrl(path, HEAD_SCRIPT),
    siteHomeUrl: relativeUrl(path, ''),
    homeUrl: relativeUrl(path, pagePath('', language)),
    licencesUrl: relativeUrl(path, LICENCES),
    languages: own.map((code) => ({
      language: code,
      url: relativeUrl(path, pagePath(page, code)),
      current: code === language,
    })),
    contents,
    spoiler: spoilerOf(category, page, language),
    body: language === 'en' ? englishGrammar(emphasize(body)) : emphasize(body),
  };
  const html = renderPage(shell, info);
  return {
    path: `${path}index.html`,
    language,
    html,
    indexed: seo.listing.indexed,
    url: seo.canonical,
    headings: headingTexts(html),
  };
}

/** wiki/ 和 wiki/<语言>/ 下列出各个游戏的 wiki 的小页面的 <head> 数据。 */
function directorySeo(build: Build, language: LanguageCode): PageSeo {
  const { siteUrl, languages } = build.options;
  const { translated } = build;
  const name = siteName(null, language);
  const title = `${seoText('directory.title', language)} · ${name}`;
  const canonical = pageUrl(directoryPath(language), siteUrl);
  return {
    ...sharedSeo(siteUrl, language),
    title,
    description: seoText('directory.description', language),
    canonical,
    siteName: name,
    listing: isIndexed(null, language, translated)
      ? {
          indexed: true,
          alternates: languages
            .filter(({ code }) => isIndexed(null, code, translated))
            .map(({ code }) => ({ language: code, url: pageUrl(directoryPath(code), siteUrl) })),
          breadcrumb: breadcrumbList([
            { name: rootName(language), url: pageUrl('', siteUrl) },
            { name: draftText(common.wiki, language), url: canonical },
          ]),
        }
      : { indexed: false },
  };
}

// wiki/ 和 wiki/<语言>/ 下列出各个游戏的 wiki 的小页面。
function directoryPage(build: Build, code: LanguageCode): PageOutput {
  const { options } = build;
  const path = directoryPath(code);
  const seo = directorySeo(build, code);
  const html = renderDirectory({
    language: code,
    title: draftText(common.wiki, code),
    seo,
    stylesheet: relativeUrl(path, STYLESHEET),
    headScriptUrl: relativeUrl(path, HEAD_SCRIPT),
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
  return {
    path: `${path}index.html`,
    language: code,
    html,
    indexed: seo.listing.indexed,
    url: seo.canonical,
    headings: headingTexts(html),
  };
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
  // 页首和页面列表里的链接在共用文件里，拼进页面以后查。
  const shown = pages.map(({ path, html }) => ({
    path,
    html: assembledPage(path, html, (file) => files.get(file), { allLanguages: true }),
  }));
  return checkLinks(shown, {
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

/** 样式表里只能指到标题字体、图块用的那张大图，和直接写在里面的几小块原版图片（layout/style/art.css）。 */
export function styleProblems(css: string, atlasPath: string): string[] {
  return [...css.matchAll(/url\(['"]?([^'")]+)/g)]
    .map((match) => match[1] ?? '')
    .filter(
      (url) =>
        url !== `../${atlasPath}` && !TITLE_FONTS.has(url) && !url.startsWith('data:image/webp;'),
    )
    .map((url) => `样式表里的 ${url} 不是标题字体、大图，也不是写在样式表里的图`);
}

/** 取一次数以后，页面可以一页一页地生成。开发服务器按请求调用，打包和命令行用 generate。 */
export interface SiteBuilder {
  /** 这种语言里没有这一页（机制说明）或没有选中它时返回 null。 */
  page(page: PageId, language: LanguageCode): PageOutput | null;
  directory(language: LanguageCode): PageOutput;
  search(language: LanguageCode): string;
  /** 这种语言的共用文件。 */
  shell(language: LanguageCode): string;
  /** 样式表。里面要有全部页面画过的图块，所以先把英文的页面都生成一遍。 */
  stylesheet(): string;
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
    sprites: new Map(),
    translated: options.translated ?? translatedLanguages(),
  };

  // 开发服务器按请求生成页面，取样式表时可能一页都还没生成过。图块和语言无关，生成一种语言的就全了。
  // 页面列表里的图块在共用文件里，也要生成一个。
  let drawn = false;
  const drawAll = (): void => {
    if (drawn) return;
    for (const category of selected) {
      for (const page of category.pages) {
        try {
          buildPage(build, category, page, pageLanguage(page, 'en'));
        } catch (error) {
          // 不往外抛：别的页面的样式不能跟着没了。
          console.warn(`取样式表时生成 ${page} 这一页出错，样式表里可能缺它用到的图块。`, error);
        }
      }
    }
    shellOf(build, 'en');
    drawn = true;
  };

  return {
    stylesheet() {
      drawAll();
      return stylesheet(options.atlas, build.sprites.values());
    },
    page(page, language) {
      const category = selected.find((one) => one.pages.includes(page));
      return category === undefined || pageLanguage(page, language) !== language
        ? null
        : buildPage(build, category, page, language);
    },
    directory: (language) => directoryPage(build, language),
    search: (language) => searchOf(build, language),
    shell: (language) => shellOf(build, language),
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
  const files = new Map<string, string>([
    [ICONS_FILE, headerIcons()],
    [HEAD_SCRIPT, headScript()],
  ]);
  for (const { code } of options.languages) {
    for (const category of selected) {
      for (const page of category.pages) {
        if (pageLanguage(page, code) === code) {
          pages.push(buildPage(build, category, page, code));
        }
      }
    }
    files.set(searchPath(code), searchOf(build, code));
    files.set(shellPath(code), shellOf(build, code));
  }
  pages.push(...options.languages.map(({ code }) => directoryPage(build, code)));
  // 全部页面生成完了，画过哪些图块才知道全。
  const css = stylesheet(options.atlas, build.sprites.values());
  files.set(STYLESHEET, css);

  const problems = linkProblems(build, pages, files);
  return {
    pages,
    files,
    pictures: build.pictures,
    problems: [
      ...problems,
      ...sharedProblems(build.shared, build.drafts),
      ...styleProblems(css, options.atlas.path),
    ],
  };
}
