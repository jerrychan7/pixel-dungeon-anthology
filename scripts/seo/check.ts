// 打包后读每一个 HTML 文件和 sitemap.xml，查给搜索引擎和链接预览看的东西。新写的。
// 规则、依据和原因见 docs/architecture/wiki-seo.md；规则名和例外在 rules.ts。页面清单由 manifest.ts
// 从生成页面的代码取，所以新页面不用任何人记得就在检查范围里。

import { LANGUAGE_CODES, LANGUAGES, type LanguageCode } from '../../src/shared/languages.ts';
import { PREVIEW_IMAGE } from '../../src/shared/preview-image.ts';
import { type Document, type Element, parseHtml, textOf, upwards } from './html.ts';
import { EXCEPTIONS, type Exception, type RuleName, WIDTH } from './rules.ts';
import { textWidth } from '../lib/i18n/wiki.ts';
import { SITEMAP_FILE } from './sitemap.ts';

export interface ExpectedPage {
  /** 产物里的文件名，从部署根起。 */
  readonly file: string;
  /** wiki 生成的页面、手写的首页和游戏页、404 页面。 */
  readonly kind: 'wiki' | 'site' | 'not-found';
  readonly language: LanguageCode;
  readonly indexed: boolean;
  /** 同一个页面的各语言版本相同；手写的页面没有语言版本。 */
  readonly group: string | null;
  /** 标题结尾的网站名，只对 wiki 页面有用。 */
  readonly siteName: string;
  /** 是 wiki 首页：标题以网站名开头。 */
  readonly wikiHome: boolean;
  /** 一定要收录的页面。 */
  readonly core: boolean;
  readonly spoiler: boolean;
}

export interface Expected {
  /** 网站的正式网址，以 / 结尾。 */
  readonly siteUrl: string;
  readonly pages: readonly ExpectedPage[];
}

/** 打包产物：从部署根起的文件名，和读文件。 */
export interface Files {
  readonly names: ReadonlySet<string>;
  readonly read: (name: string) => Buffer;
}

export interface Problem {
  readonly rule: RuleName;
  /** 哪一页或哪个文件。 */
  readonly page: string;
  readonly detail: string;
}

export interface CheckOptions {
  /** 返回一页的结构问题。测试里给缓存过结果的版本。 */
  readonly validate: (html: string) => Promise<readonly string[]>;
  readonly parse?: (html: string) => Document;
  readonly exceptions?: readonly Exception[];
}

interface Page extends ExpectedPage {
  readonly document: Document;
}

type Report = (rule: RuleName, page: string, detail: string) => void;

interface Context {
  readonly expected: Expected;
  readonly files: Files;
  readonly pages: readonly Page[];
  readonly byFile: ReadonlyMap<string, Page>;
  readonly report: Report;
}

const named = (document: Document, name: string): Element[] =>
  document.elements.filter((one) => one.name === name);

/** <meta> 里 name 或 property 是 key 的各项的 content。 */
function metas(document: Document, key: string): string[] {
  return named(document, 'meta')
    .filter((one) => (one.attributes.get('name') ?? one.attributes.get('property')) === key)
    .map((one) => one.attributes.get('content') ?? '');
}

function links(document: Document, rel: string): Element[] {
  return named(document, 'link').filter((one) => one.attributes.get('rel') === rel);
}

const titleOf = (document: Document): string | undefined => named(document, 'title').map(textOf)[0];
const descriptionOf = (document: Document): string | undefined => metas(document, 'description')[0];
const headingOf = (document: Document): string | undefined => named(document, 'h1').map(textOf)[0];
const canonicalOf = (document: Document): string | undefined =>
  links(document, 'canonical')[0]?.attributes.get('href');

const urlOfFile = (siteUrl: string, file: string): string =>
  siteUrl + file.replace(/(^|\/)index\.html$/, '$1');

/** 本站网址指到的文件名，不是本站的网址时是 null。 */
function fileOfUrl(siteUrl: string, url: string): string | null {
  if (!url.startsWith(siteUrl)) return null;
  const path = url.slice(siteUrl.length);
  return path === '' || path.endsWith('/') ? `${path}index.html` : path;
}

/** Search Console 验证网站归属用的文件，放在部署根下，不是页面。 */
const VERIFICATION = /^google[0-9a-f]+\.html$/;

const isPageFile = (file: string): boolean => file.endsWith('.html') && !VERIFICATION.test(file);

function checkList({ expected, files, report }: Context): void {
  const listed = new Set(expected.pages.map((one) => one.file));
  for (const file of listed) {
    if (!files.names.has(file)) report('page-missing', file, '清单里有这一页，产物里没有');
  }
  for (const file of files.names) {
    if (isPageFile(file) && !listed.has(file)) {
      report('page-extra', file, '清单里没有这一页');
    }
    if (file === 'robots.txt') {
      report('no-robots-txt', file, '部署在子路径下，这个文件没有用');
    }
  }
}

function checkTitle(page: Page, report: Report): void {
  const titles = named(page.document, 'title').map(textOf);
  const [title = ''] = titles;
  if (titles.length !== 1 || title.trim() === '') {
    report('title-single', page.file, `<title> 有 ${titles.length} 个`);
    return;
  }
  // 还没译的繁体中文页显示英文，按英文的长度查。
  const chinese = page.language.startsWith('zh') && /\p{Script=Han}/u.test(title);
  const limit = chinese ? WIDTH.titleChinese : WIDTH.title;
  if (textWidth(title) > limit) {
    report('title-width', page.file, `标题宽 ${textWidth(title)}，最多 ${limit}：${title}`);
  }
  if (page.kind !== 'wiki') return;
  const heading = headingOf(page.document) ?? '';
  const framed = page.wikiHome
    ? title.startsWith(heading)
    : title.startsWith(heading) &&
      title.endsWith(page.siteName) &&
      title.split(page.siteName).length === 2;
  if (!framed) {
    report('title-frame', page.file, `标题要以「${heading}」开头、以网站名结尾：${title}`);
  }
}

function checkDescription(page: Page, report: Report): void {
  const all = metas(page.document, 'description');
  const [text = ''] = all;
  if (all.length !== 1 || text.trim() === '' || /[\n\r]|<\w/.test(text)) {
    report('description-single', page.file, `描述有 ${all.length} 个，或为空、换行、带标签`);
    return;
  }
  const width = textWidth(text);
  if (width < WIDTH.descriptionMin || width > WIDTH.descriptionMax) {
    report('description-width', page.file, `描述宽 ${width}：${text}`);
  }
}

function breadcrumbsOf(document: Document): string[] {
  return named(document, 'script')
    .filter((one) => one.attributes.get('type') === 'application/ld+json')
    .map(textOf);
}

const isRecord = (value: unknown): value is Readonly<Record<string, unknown>> =>
  typeof value === 'object' && value !== null;

/** 结构化数据里的面包屑各项；解析不了或类型不对时是 null。 */
function itemsOf(json: string): Readonly<Record<string, unknown>>[] | null {
  let data: unknown;
  try {
    data = JSON.parse(json);
  } catch {
    return null;
  }
  if (!isRecord(data) || data['@type'] !== 'BreadcrumbList') return null;
  const items: unknown = data['itemListElement'];
  return Array.isArray(items) && items.every(isRecord) ? items : null;
}

/** 页面里给读者看、也给链接预览用的文字。 */
function shownTexts(page: Page): string[] {
  const { document } = page;
  return [
    titleOf(document) ?? '',
    ...metas(document, 'description'),
    ...metas(document, 'og:title'),
    ...metas(document, 'og:description'),
    ...metas(document, 'og:image:alt'),
    ...breadcrumbsOf(document).flatMap((json) =>
      (itemsOf(json) ?? []).map((item) => String(item['name'])),
    ),
  ];
}

/** 含剧透页面上条目的名字：带锚点的标题，和带锚点的一节的第一个标题。 */
function entryNames(document: Document): string[] {
  const hidden = document.elements.filter((one) =>
    [...upwards(one)].some((up) => up.attributes.get('class') === 'spoiler-content'),
  );
  return hidden
    .filter(
      (one) =>
        (/^h[2-4]$/.test(one.name) && one.attributes.has('id')) ||
        // 条目是带锚点的一节，名字是它的 <h2>；里面的小标题（例如“掉落”）不是条目的名字。
        (one.name === 'h2' && one.parent?.name === 'section' && one.parent.attributes.has('id')),
    )
    .map((one) => textOf(one).trim())
    .filter((name) => name !== '');
}

function checkPlaceholders(page: Page, report: Report): void {
  for (const text of shownTexts(page)) {
    if (/[{}]|__|\bundefined\b|\bnull\b|\[object|&(?:amp|lt|gt|quot|#\d+);/.test(text)) {
      report('text-placeholder', page.file, `有没填的占位符或转义了两次的字符：${text}`);
    }
  }
}

/** 中文页的标题和描述里要有汉字，英文页的不能有。别的语言没收录时显示的是英文，不查。 */
function checkLanguage(page: Page, report: Report): void {
  const { language } = page;
  if (page.kind === 'not-found') return;
  const own = [titleOf(page.document) ?? '', descriptionOf(page.document) ?? ''];
  const han = own.map((text) => /\p{Script=Han}/u.test(text));
  const chinese = language.startsWith('zh') && (page.indexed || language === 'zh-Hans');
  if ((chinese && han.includes(false)) || (language === 'en' && han.includes(true))) {
    report('text-language', page.file, `标题或描述不是 ${language} 的：${own.join(' / ')}`);
  }
}

function checkTranslated(page: Page, english: Page | undefined, report: Report): void {
  const description = descriptionOf(page.document);
  if (!page.indexed || english === undefined || english === page || description === undefined) {
    return;
  }
  if (description === descriptionOf(english.document)) {
    report('text-untranslated', page.file, `描述和英文页相同：${description}`);
  }
}

function checkSpoiler(page: Page, report: Report): void {
  if (!page.spoiler) return;
  const names = entryNames(page.document);
  for (const text of shownTexts(page)) {
    const told = names.find((name) => text.includes(name));
    if (told !== undefined) {
      report('text-spoiler', page.file, `搜索结果会先说出「${told}」：${text}`);
    }
  }
}

function checkUnique({ pages, report }: Context): void {
  const titles = new Map<string, string>();
  const descriptions = new Map<string, string>();
  for (const page of pages.filter((one) => one.indexed)) {
    const title = titleOf(page.document);
    const description = descriptionOf(page.document);
    for (const [rule, seen, text] of [
      ['title-unique', titles, title],
      ['description-unique', descriptions, description],
    ] as const) {
      if (text === undefined) continue;
      const key = `${page.language} ${text}`;
      const other = seen.get(key);
      if (other !== undefined) report(rule, page.file, `和 ${other} 相同：${text}`);
      seen.set(key, page.file);
    }
    if (description !== undefined && description === title) {
      report('description-unique', page.file, `和标题相同：${description}`);
    }
  }
}

function checkAddress(page: Page, siteUrl: string, report: Report): void {
  const { file, document } = page;
  const all = links(document, 'canonical').map((one) => one.attributes.get('href') ?? '');
  const [canonical] = all;
  const wanted = urlOfFile(siteUrl, file);
  if (all.length !== 1 || canonical !== wanted) {
    report('canonical', file, `规范网址应当是 ${wanted}，实际是 ${all.join('、') || '没有'}`);
  }
  if (canonical !== undefined && !/^https:\/\/[^?#]*\/$/.test(canonical)) {
    report('canonical-form', file, `要是以 / 结尾的 https 完整网址：${canonical}`);
  }
  const shared = metas(document, 'og:url')[0];
  if (shared !== undefined && shared !== canonical) {
    report('og-url', file, `og:url 是 ${shared}`);
  }
}

function checkRobots(page: Page, report: Report): void {
  const robots = metas(page.document, 'robots');
  if (!page.indexed && !(robots.length === 1 && robots[0] === 'noindex')) {
    report('noindex', page.file, '不该收录的页面要正好有一个 noindex');
  }
  if (page.indexed && robots.length > 0) {
    report('robots-absent', page.file, `该收录的页面有 robots 标签：${robots.join('、')}`);
  }
  if (page.core && (robots.length > 0 || !page.indexed)) {
    report('core-indexed', page.file, '这一页一定要收录');
  }
}

interface Alternate {
  readonly language: string;
  readonly url: string;
}

function alternatesOf(document: Document): Alternate[] {
  return links(document, 'alternate')
    .filter((one) => one.attributes.has('hreflang'))
    .map((one) => ({
      language: one.attributes.get('hreflang') ?? '',
      url: one.attributes.get('href') ?? '',
    }));
}

const isLanguage = (code: string): boolean => LANGUAGE_CODES.some((one) => one === code);

function checkAlternates(page: Page, context: Context): void {
  const { expected, pages, report } = context;
  const { siteUrl } = expected;
  const { file } = page;
  const listed = alternatesOf(page.document);
  if (!page.indexed || page.group === null) {
    if (listed.length > 0) report('alternates-none', file, '这一页不该有语言列表');
    return;
  }
  const languages = listed.filter((one) => one.language !== 'x-default');
  const codes = languages.map((one) => one.language);
  if (codes.some((code) => !isLanguage(code)) || new Set(codes).size !== codes.length) {
    report('alternates-code', file, `语言代码不认识或重复：${codes.join('、')}`);
  }
  const wanted = pages
    .filter((one) => one.group === page.group && one.indexed)
    .map((one) => `${one.language} ${urlOfFile(siteUrl, one.file)}`)
    .toSorted();
  const found = languages.map((one) => `${one.language} ${one.url}`).toSorted();
  if (wanted.join('\n') !== found.join('\n')) {
    report(
      'alternates-complete',
      file,
      `应当列出 ${wanted.join('、')}，实际是 ${found.join('、')}`,
    );
  }
  const english = languages.find((one) => one.language === 'en');
  const fallbacks = listed.filter((one) => one.language === 'x-default');
  if (fallbacks.length !== 1 || fallbacks[0]?.url !== english?.url) {
    report('alternates-default', file, 'x-default 要正好一个，指到英文版');
  }
  checkTargets(page, languages, context);
}

/** 列出的每个网址都指到收录的页面，那一页也列了本页。 */
function checkTargets(page: Page, languages: readonly Alternate[], context: Context): void {
  const { expected, byFile, report } = context;
  const { siteUrl } = expected;
  const self = urlOfFile(siteUrl, page.file);
  for (const { url } of languages) {
    const target = byFile.get(fileOfUrl(siteUrl, url) ?? '');
    if (target?.indexed !== true || canonicalOf(target.document) !== url) {
      report('alternates-target', page.file, `${url} 不存在、不收录或规范网址不是它自己`);
    } else if (!alternatesOf(target.document).some((one) => one.url === self)) {
      report('alternates-reciprocal', page.file, `${target.file} 没有列本页`);
    }
  }
}

function checkScripts({ file, document }: Page, report: Report): void {
  const count = (pattern: RegExp): number => [...document.source.matchAll(pattern)].length;
  if (count(/<script\b/gi) !== count(/<\/script>/gi)) {
    report('script-balance', file, '<script 和 </script> 的个数不同');
  }
}

/** 每项的 item 和 url 相同，是收录页面的规范网址，最后一项是本页。 */
function breadcrumbUrlsRight(
  items: readonly Readonly<Record<string, unknown>>[],
  page: Page,
  { expected, byFile }: Context,
): boolean {
  const indexed = items.every((item) => {
    const url = item['item'];
    if (typeof url !== 'string' || item['url'] !== url) return false;
    const target = byFile.get(fileOfUrl(expected.siteUrl, url) ?? '');
    return target?.indexed === true && canonicalOf(target.document) === url;
  });
  return indexed && items.at(-1)?.['item'] === urlOfFile(expected.siteUrl, page.file);
}

function checkBreadcrumb(page: Page, context: Context): void {
  const { report } = context;
  const { file, document } = page;
  const all = breadcrumbsOf(document);
  if (!page.indexed) {
    if (all.length > 0) report('breadcrumb-none', file, '不收录的页面不写结构化数据');
    return;
  }
  if (page.kind !== 'wiki') return;
  const items = all.length === 1 ? itemsOf(all[0] ?? '') : null;
  if (items === null) {
    report('breadcrumb-single', file, '要正好有一段能解析的 BreadcrumbList');
    return;
  }
  const numbered = items.every((item, index) => item['position'] === index + 1);
  if (items.length < 2 || items.length > 3 || !numbered) {
    report('breadcrumb-items', file, '要有 2 到 3 项，position 从 1 起连续');
  }
  const names = items.map((item) => (typeof item['name'] === 'string' ? item['name'] : ''));
  if (names.some((name) => name.trim() === '') || /^(首页|Home)$/.test(names[0] ?? '')) {
    report('breadcrumb-names', file, `名字不能空，第一项写网站名：${names.join(' › ')}`);
  }
  if (!breadcrumbUrlsRight(items, page, context)) {
    report('breadcrumb-urls', file, '每项的 item 和 url 要是收录页面的规范网址，最后一项是本页');
  }
  if (names.at(-1) !== headingOf(document)) {
    report('breadcrumb-heading', file, `最后一项「${names.at(-1)}」和 <h1> 不同`);
  }
}

const SHARE_TAGS = [
  'og:type',
  'og:site_name',
  'og:title',
  'og:description',
  'og:url',
  'og:image',
  'og:image:type',
  'og:image:width',
  'og:image:height',
  'og:image:alt',
  'twitter:card',
] as const;

/** 无损 WebP 文件头里的宽和高；不是这种文件时是 null。 */
function webpSize(bytes: Buffer): { width: number; height: number } | null {
  const tag = (from: number, to: number): string => bytes.toString('latin1', from, to);
  if (bytes.length < 25 || tag(0, 4) !== 'RIFF' || tag(8, 16) !== 'WEBPVP8L') return null;
  // 第 21 字节起的 28 位：宽减一占低 14 位，高减一占接下来的 14 位。
  const bits = bytes.readUInt32LE(21);
  return { width: (bits & 0x3fff) + 1, height: ((bits >>> 14) & 0x3fff) + 1 };
}

function checkShare(page: Page, context: Context): void {
  const { report } = context;
  const { file, document } = page;
  const missing = SHARE_TAGS.filter((tag) => {
    const all = metas(document, tag);
    return all.length !== 1 || all[0]?.trim() === '';
  });
  if (missing.length > 0) {
    report('share-tags', file, `要各正好一个且不空：${missing.join('、')}`);
  }
  const same = (tag: string, wanted: string | undefined): boolean => {
    const [found] = metas(document, tag);
    return found === undefined || found === wanted;
  };
  if (!same('og:title', titleOf(document)) || !same('og:description', descriptionOf(document))) {
    report('share-same', file, 'og:title 和 og:description 要和标题、描述相同');
  }
  checkPreview(page, context);
}

/** 分享时显示的那张图。 */
function checkPreview(page: Page, context: Context): void {
  const { expected, files, report } = context;
  const { file, document } = page;
  const [url] = metas(document, 'og:image');
  if (url === undefined) return;
  const name = fileOfUrl(expected.siteUrl, url);
  if (name === null || !files.names.has(name)) {
    report('image-file', file, `预览图要是完整网址、文件在产物里：${url}`);
    return;
  }
  const bytes = files.read(name);
  const size = webpSize(bytes);
  const [type = PREVIEW_IMAGE.type] = metas(document, 'og:image:type');
  if (type !== PREVIEW_IMAGE.type) {
    report('image-file', file, `og:image:type 要是 ${PREVIEW_IMAGE.type}`);
  }
  const written = [metas(document, 'og:image:width')[0], metas(document, 'og:image:height')[0]];
  if (size === null || written[0] !== String(size.width) || written[1] !== String(size.height)) {
    report('image-file', file, `写的宽高和图的真实宽高不同：${written.join('×')}`);
    return;
  }
  if (
    size.width < PREVIEW_IMAGE.width ||
    size.height < PREVIEW_IMAGE.height ||
    bytes.length < 5000 ||
    size.width > size.height * 3 ||
    size.height > size.width * 3
  ) {
    report('image-size', file, `预览图 ${size.width}×${size.height}，${bytes.length} 字节`);
  }
}

function checkBody(page: Page, report: Report): void {
  const { file, document, language } = page;
  const [root] = named(document, 'html');
  const { direction } = LANGUAGES[language];
  if (
    root?.attributes.get('lang') !== language ||
    (root.attributes.get('dir') ?? 'ltr') !== direction
  ) {
    report('language-attributes', file, `<html> 应当是 lang="${language}" dir="${direction}"`);
  }
  const headings = named(document, 'h1');
  const [heading] = headings;
  if (headings.length !== 1 || heading === undefined || textOf(heading).trim() === '') {
    report('heading-single', file, `<h1> 有 ${headings.length} 个或是空的`);
  }
  const charset = /<meta\s+charset=/i.exec(document.source);
  if (
    charset === null ||
    Buffer.byteLength(document.source.slice(0, charset.index)) > 1000 ||
    metas(document, 'viewport').length === 0
  ) {
    report('charset-viewport', file, '要在前 1024 个字节里有 charset，并有 viewport');
  }
  if (
    named(document, 'base').length > 0 ||
    named(document, 'meta').some((one) => one.attributes.get('http-equiv') === 'refresh')
  ) {
    report('no-base-refresh', file, '不能有 <base> 和自动跳转的 <meta>');
  }
  const address = /localhost|127\.0\.0\.1|\[::1\]|0\.0\.0\.0/.exec(document.source);
  if (address !== null) {
    report('dev-address', file, `有开发用的地址 ${address[0]}`);
  }
}

function checkHidden(page: Page, report: Report): void {
  if (!page.spoiler) return;
  const { document } = page;
  const hidden = (one: Element): boolean =>
    [...upwards(one)].some((up) => up.attributes.has('data-nosnippet'));
  const contents = document.elements.filter(
    (one) => one.attributes.get('class') === 'spoiler-content',
  );
  const loose = named(document, 'section').filter((one) => !hidden(one));
  if (contents.length !== 1 || !contents.every(hidden) || loose.length > 0) {
    report('nosnippet', page.file, '含剧透的内容要在 data-nosnippet 里面');
  }
}

/** 一个链接的朗读名字：文字、aria-label、title，或里面图的替代文字。 */
function nameOfLink(element: Element): string {
  const own = ['aria-label', 'title', 'alt']
    .map((name) => element.attributes.get(name) ?? '')
    .join('');
  const inside = element.children
    .map((child) => (typeof child === 'string' ? child : nameOfLink(child)))
    .join('');
  return (own + inside).trim();
}

// 只用来解析相对地址。子路径放在里面，写成 / 开头的地址或向上走出部署根的地址就解析到别处去了。
const ROOT = 'http://built.invalid/sub/';

/** 检查页面里的链接，返回它们指到的页面。 */
function checkLinks(page: Page, context: Context): string[] {
  const { expected, files, byFile, report } = context;
  const { file, document } = page;
  const reached: string[] = [];
  for (const link of named(document, 'a')) {
    const href = link.attributes.get('href');
    if (href === undefined) continue;
    if (nameOfLink(link) === '') {
      report('link-name', file, `链接 ${href} 没有文字`);
    }
    const local = href.startsWith(expected.siteUrl)
      ? ROOT + href.slice(expected.siteUrl.length)
      : href;
    const target = new URL(local, ROOT + file);
    if (target.host !== 'built.invalid') continue;
    const path = decodeURIComponent(target.pathname);
    const prefix = new URL(ROOT).pathname;
    const name = path.slice(prefix.length);
    const wanted = name === '' || name.endsWith('/') ? `${name}index.html` : name;
    if (!path.startsWith(prefix) || !files.names.has(wanted)) {
      report('links', file, `${href} 指到的文件不存在`);
      continue;
    }
    if (/(^|\/)index\.html([?#]|$)/.test(href)) {
      report('links', file, `${href} 指到了 index.html`);
    }
    const found = byFile.get(wanted);
    if (found === undefined) continue;
    reached.push(wanted);
    const hash = decodeURIComponent(target.hash.slice(1));
    // 手写的首页和游戏页上的锚点由脚本生成，不查。
    if (
      hash !== '' &&
      found.kind === 'wiki' &&
      !found.document.elements.some((one) => one.attributes.get('id') === hash)
    ) {
      report('links', file, `${href} 指到的锚点不存在`);
    }
  }
  return reached;
}

function checkReachable(context: Context, graph: ReadonlyMap<string, readonly string[]>): void {
  // Set 在遍历中加进去的项也会遍历到。
  const reached = new Set(['index.html']);
  for (const file of reached) {
    for (const next of graph.get(file) ?? []) reached.add(next);
  }
  for (const page of context.pages) {
    if (page.indexed && !reached.has(page.file)) {
      context.report('reachable', page.file, '从首页沿链接走不到');
    }
  }
}

const SITEMAP =
  /^<\?xml version="1\.0" encoding="UTF-8"\?>\s*<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">\s*((?:<url>\s*<loc>(?:[^<&]|&(?:amp|lt|gt|quot|apos);)*<\/loc>\s*<\/url>\s*)*)<\/urlset>\s*$/;

function checkSitemap({ expected, files, pages, report }: Context): void {
  if (!files.names.has(SITEMAP_FILE)) {
    report('sitemap-pages', SITEMAP_FILE, '没有站点地图');
    return;
  }
  const bytes = files.read(SITEMAP_FILE);
  const body = SITEMAP.exec(bytes.toString('utf8'))?.[1];
  if (body === undefined) {
    report('sitemap-xml', SITEMAP_FILE, '不是合法的站点地图，或写了 <loc> 以外的东西');
    return;
  }
  const listed = [...body.matchAll(/<loc>([^<]*)<\/loc>/g)].map((match) =>
    (match[1] ?? '').replaceAll('&lt;', '<').replaceAll('&amp;', '&'),
  );
  if (listed.length > 50_000 || bytes.length > 50 * 1024 * 1024) {
    report('sitemap-size', SITEMAP_FILE, `${listed.length} 个网址，${bytes.length} 字节`);
  }
  const indexed = pages.filter((one) => one.indexed);
  const wanted = new Map(indexed.map((one) => [urlOfFile(expected.siteUrl, one.file), one]));
  const seen = new Set<string>();
  for (const url of listed) {
    if (!wanted.has(url) || seen.has(url)) {
      report('sitemap-pages', SITEMAP_FILE, `多了或重复的网址 ${url}`);
    }
    seen.add(url);
  }
  for (const [url, page] of wanted) {
    if (!seen.has(url)) report('sitemap-pages', page.file, '站点地图里没有这一页');
    const canonical = canonicalOf(page.document);
    if (canonical !== undefined && seen.has(url) && canonical !== url) {
      report('sitemap-canonical', page.file, `站点地图写 ${url}，规范网址是 ${canonical}`);
    }
  }
}

/** 返回全部问题，没有问题时是空的。 */
export async function seoProblems(
  files: Files,
  expected: Expected,
  options: CheckOptions,
): Promise<Problem[]> {
  const { validate, parse = parseHtml, exceptions = EXCEPTIONS } = options;
  const found: Problem[] = [];
  const report: Report = (rule, page, detail) => found.push({ rule, page, detail });
  const pages = expected.pages
    .filter((one) => files.names.has(one.file))
    .map((one) => ({ ...one, document: parse(files.read(one.file).toString('utf8')) }));
  const context: Context = {
    expected,
    files,
    pages,
    byFile: new Map(pages.map((one) => [one.file, one])),
    report,
  };
  checkList(context);
  const graph = new Map<string, readonly string[]>();
  const english = new Map(
    pages.filter((one) => one.language === 'en').map((one) => [one.group, one]),
  );
  for (const page of pages) {
    checkTitle(page, report);
    checkDescription(page, report);
    checkPlaceholders(page, report);
    checkLanguage(page, report);
    checkTranslated(page, page.group === null ? undefined : english.get(page.group), report);
    checkSpoiler(page, report);
    checkAddress(page, expected.siteUrl, report);
    checkRobots(page, report);
    checkAlternates(page, context);
    checkBreadcrumb(page, context);
    checkShare(page, context);
    checkScripts(page, report);
    checkBody(page, report);
    checkHidden(page, report);
    graph.set(page.file, checkLinks(page, context));
  }
  checkUnique(context);
  checkReachable(context, graph);
  checkSitemap(context);
  for (const file of files.names) {
    if (!isPageFile(file)) continue;
    for (const problem of await validate(files.read(file).toString('utf8'))) {
      report('html-validate', file, problem);
    }
  }
  return applyExceptions(found, exceptions, context);
}

function applyExceptions(
  found: readonly Problem[],
  exceptions: readonly Exception[],
  { byFile }: Context,
): Problem[] {
  const matches = (one: Problem, exception: Exception): boolean =>
    one.page === exception.page && one.rule === exception.rule;
  const stale = exceptions
    .filter((exception) => byFile.has(exception.page))
    .filter((exception) => !found.some((one) => matches(one, exception)))
    .map((exception): Problem => ({
      rule: 'stale-exception',
      page: exception.page,
      detail: `${exception.rule} 的例外用不上了（原因写的是：${exception.reason}）`,
    }));
  return [
    ...found.filter((one) => !exceptions.some((exception) => matches(one, exception))),
    ...stale,
  ];
}
