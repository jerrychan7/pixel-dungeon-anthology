// 打包后读每一个 HTML 文件和 sitemap.xml，查给搜索引擎和链接预览看的东西。新写的。
// 规则、依据和原因见 docs/architecture/wiki-seo.md；规则名和例外在 rules.ts。页面清单由 manifest.ts
// 从生成页面的代码取，所以新页面不用任何人记得就在检查范围里。

import { LANGUAGE_CODES, LANGUAGES } from '../../src/shared/languages.ts';
import { assembledPage, SHELL_FILE } from '../../src/wiki/layout/shell-file.ts';
import { type Document, type Element, parseHtml, textOf, upwards } from './html.ts';
import { normalize } from '../wiki/normalize.ts';
import { type Condition, EXCEPTIONS, type Exception } from './rules.ts';
import { SITEMAP_FILE } from './sitemap.ts';
import {
  type Expected,
  type Files,
  type Problem,
  type Page,
  type Report,
  type Context,
  named,
  metas,
  links,
  urlOfFile,
  fileOfUrl,
  targetOf,
  canonicalOf,
} from './page.ts';
import {
  checkTitle,
  checkDescription,
  checkPlaceholders,
  checkLanguage,
  checkTranslated,
  checkSpoiler,
  checkUnique,
} from './check-text.ts';
import { checkBreadcrumb, checkShare } from './check-share.ts';

export interface CheckOptions {
  /** 返回一页的结构问题。测试里给缓存过结果的版本。 */
  readonly validate: (html: string) => Promise<readonly string[]>;
  readonly parse?: (html: string) => Document;
  readonly exceptions?: readonly Exception[];
}

/** 各家爬虫认的 <meta name>：写在任何一个里的 noindex 都能让页面不被收录。 */
const CRAWLERS: ReadonlySet<string> = new Set(
  'robots googlebot googlebot-news bingbot msnbot yandex yandexbot baiduspider naverbot yeti seznambot slurp duckduckbot'.split(
    ' ',
  ),
);

function directivesOf(document: Document): { name: string; content: string }[] {
  return named(document, 'meta')
    .map((one) => ({
      name: one.attributes.get('name')?.toLowerCase() ?? '',
      content: one.attributes.get('content') ?? '',
    }))
    .filter((one) => CRAWLERS.has(one.name));
}

/** Search Console 验证网站归属用的文件，放在部署根下，不是页面。文件名和内容都要是那种样子。 */
function isVerification(files: Files, name: string): boolean {
  return (
    /^google[0-9a-f]{16}\.html$/.test(name) &&
    files.read(name).toString('utf8').startsWith('google-site-verification:')
  );
}

const isPageFile = (files: Files, name: string): boolean =>
  /\.html?$/i.test(name) && !isVerification(files, name);

function checkList({ expected, files, report }: Context): void {
  const listed = new Set(expected.pages.map((one) => one.file));
  for (const file of listed) {
    if (!files.names.has(file)) report('page-missing', 'file', file, '清单里有这一页，产物里没有');
  }
  for (const file of files.names) {
    if (isPageFile(files, file) && !listed.has(file)) {
      const condition = /^google[^/]*\.html$/.test(file)
        ? 'verification'
        : file.endsWith('.html')
          ? 'html'
          : 'htm';
      report('page-extra', condition, file, '清单里没有这一页');
    }
    if (file === 'robots.txt') {
      report('no-robots-txt', 'file', file, '部署在子路径下，这个文件没有用');
    }
  }
}

const LISTED_FILE = 'scripts/seo/indexed-languages.ts';

/** 译全的语言和版本库里写的收录语言要一致。 */
function checkIndexedLanguages({ expected: { translated, listed }, report }: Context): void {
  for (const code of translated.filter((one) => !listed.includes(one))) {
    report(
      'indexed-languages',
      'unlisted',
      LISTED_FILE,
      `${code} 的 wiki 文字已经译全，页面会被收录，表里没有它。看过译文以后，把 '${code}' 加进这个文件的 INDEXED_LANGUAGES。`,
    );
  }
  for (const code of listed.filter((one) => !translated.includes(one))) {
    report(
      'indexed-languages',
      'incomplete',
      LISTED_FILE,
      `${code} 在表里，但 wiki 文字没译全，整个语言会退出收录。用 pnpm run i18n 找出缺的词条补上；确实不再收录时，把 '${code}' 从 INDEXED_LANGUAGES 里删掉。`,
    );
  }
}

function checkAddress(page: Page, siteUrl: string, report: Report): void {
  const { file, document } = page;
  const all = links(document, 'canonical').map((one) => one.attributes.get('href') ?? '');
  const [canonical] = all;
  const wanted = urlOfFile(siteUrl, file);
  if (all.length !== 1 || canonical !== wanted) {
    report(
      'canonical',
      all.length === 1 ? 'value' : 'count',
      file,
      `规范网址应当是 ${wanted}，实际是 ${all.join('、') || '没有'}`,
    );
  }
  if (canonical !== undefined) checkForm(page, canonical, report);
  const shared = metas(document, 'og:url')[0];
  if (shared !== undefined && shared !== canonical) {
    report('og-url', 'value', file, `og:url 是 ${shared}`);
  }
}

function checkForm({ file }: Page, canonical: string, report: Report): void {
  const wrong = (condition: Condition<'canonical-form'>): void => {
    report('canonical-form', condition, file, `要是以 / 结尾的 https 完整网址：${canonical}`);
  };
  if (!canonical.startsWith('https://')) wrong('https');
  if (/[?#]/.test(canonical)) wrong('query');
  else if (!canonical.endsWith('/')) wrong('slash');
}

function checkRobots(page: Page, report: Report): void {
  const all = directivesOf(page.document);
  const robots = all.filter((one) => one.name === 'robots');
  const others = all.filter((one) => one.name !== 'robots');
  const listed = all.map((one) => `${one.name}=${one.content}`).join('、');
  if (!page.indexed) {
    if (robots.length !== 1 || robots[0]?.content !== 'noindex') {
      report('noindex', 'missing', page.file, '不该收录的页面要正好有一个 noindex');
    }
    if (others.length > 0) report('noindex', 'other-crawler', page.file, `多了 ${listed}`);
  } else {
    if (robots.length > 0) report('robots-absent', 'robots', page.file, `该收录的页面有 ${listed}`);
    if (others.length > 0) {
      report('robots-absent', 'other-crawler', page.file, `该收录的页面有 ${listed}`);
    }
  }
  if (!page.core) return;
  if (all.length > 0) report('core-indexed', 'robots', page.file, '这一页一定要收录');
  if (!page.indexed) report('core-indexed', 'not-indexed', page.file, '这一页一定要收录');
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
    if (listed.length > 0) report('alternates-none', 'listed', file, '这一页不该有语言列表');
    return;
  }
  const languages = listed.filter((one) => one.language !== 'x-default');
  checkCodes(
    page,
    languages.map((one) => one.language),
    report,
  );
  const wanted = pages
    .filter((one) => one.group === page.group && one.indexed)
    .map((one) => `${one.language} ${urlOfFile(siteUrl, one.file)}`)
    .toSorted();
  const found = languages.map((one) => `${one.language} ${one.url}`).toSorted();
  if (wanted.join('\n') !== found.join('\n')) {
    report(
      'alternates-complete',
      'list',
      file,
      `应当列出 ${wanted.join('、')}，实际是 ${found.join('、')}`,
    );
  }
  const english = languages.find((one) => one.language === 'en');
  const fallbacks = listed.filter((one) => one.language === 'x-default');
  if (fallbacks.length !== 1 || fallbacks[0]?.url !== english?.url) {
    report(
      'alternates-default',
      fallbacks.length === 1 ? 'target' : 'count',
      file,
      'x-default 要正好一个，指到英文版',
    );
  }
  checkTargets(page, languages, context);
}

function checkCodes({ file }: Page, codes: readonly string[], report: Report): void {
  const detail = `语言代码不认识或重复：${codes.join('、')}`;
  if (codes.some((code) => !isLanguage(code))) {
    report('alternates-code', 'unknown', file, detail);
  }
  if (new Set(codes).size !== codes.length) report('alternates-code', 'duplicate', file, detail);
}

/** 列出的每个网址都指到收录的页面，那一页也列了本页。 */
function checkTargets(page: Page, languages: readonly Alternate[], context: Context): void {
  const { expected, byFile, report } = context;
  const { siteUrl } = expected;
  const self = urlOfFile(siteUrl, page.file);
  for (const { url } of languages) {
    const target = byFile.get(fileOfUrl(siteUrl, url) ?? '');
    if (target?.indexed !== true) {
      report('alternates-target', 'indexed', page.file, `${url} 不存在或不收录`);
    } else if (canonicalOf(target.document) !== url) {
      report('alternates-target', 'canonical', page.file, `${url} 的规范网址不是它自己`);
    } else if (!alternatesOf(target.document).some((one) => one.url === self)) {
      report('alternates-reciprocal', 'back', page.file, `${target.file} 没有列本页`);
    }
  }
}

function checkScripts({ file, source }: Page, report: Report): void {
  const count = (pattern: RegExp): number => [...source.matchAll(pattern)].length;
  if (count(/<script\b/gi) !== count(/<\/script>/gi)) {
    report('script-balance', 'count', file, '<script 和 </script> 的个数不同');
  }
}

const DEV_ADDRESSES: readonly (readonly [Condition<'dev-address'>, RegExp])[] = [
  ['localhost', /localhost/],
  ['ipv4', /127\.0\.0\.1/],
  ['ipv6', /\[::1\]/],
  ['any-address', /0\.0\.0\.0/],
];

function checkBody(page: Page, report: Report): void {
  const { file, document, language } = page;
  const [root] = named(document, 'html');
  const { direction } = LANGUAGES[language];
  const wrongRoot = (condition: Condition<'language-attributes'>): void => {
    report(
      'language-attributes',
      condition,
      file,
      `<html> 应当是 lang="${language}" dir="${direction}"`,
    );
  };
  if (root?.attributes.get('lang') !== language) wrongRoot('lang');
  if ((root?.attributes.get('dir') ?? 'ltr') !== direction) wrongRoot('dir');
  const headings = named(document, 'h1');
  if (headings.length !== 1) {
    report('heading-single', 'count', file, `<h1> 有 ${headings.length} 个`);
  } else if (headings.every((one) => textOf(one).trim() === '')) {
    report('heading-single', 'empty', file, '<h1> 是空的');
  }
  checkHead(page, report);
  checkDevAddresses(file, page.source, report);
}

function checkDevAddresses(file: string, source: string, report: Report): void {
  for (const [condition, pattern] of DEV_ADDRESSES) {
    if (pattern.test(source)) {
      report('dev-address', condition, file, `有开发用的地址 ${pattern.source}`);
    }
  }
}

function checkHead({ file, document, source }: Page, report: Report): void {
  const charset = /<meta\s+charset=/i.exec(source);
  if (charset === null) {
    report('charset-viewport', 'charset', file, '没有 <meta charset>');
  } else if (Buffer.byteLength(source.slice(0, charset.index)) > 1000) {
    report('charset-viewport', 'charset-late', file, 'charset 要在前 1024 个字节里');
  }
  const [viewport] = metas(document, 'viewport');
  if (viewport === undefined) {
    report('charset-viewport', 'viewport', file, '没有 viewport');
  } else if (!viewport.includes('width=device-width')) {
    report('charset-viewport', 'viewport-width', file, `viewport 是 ${viewport}`);
  }
  if (named(document, 'base').length > 0) {
    report('no-base-refresh', 'base', file, '不能有 <base>');
  }
  if (
    named(document, 'meta').some(
      (one) => one.attributes.get('http-equiv')?.toLowerCase() === 'refresh',
    )
  ) {
    report('no-base-refresh', 'refresh', file, '不能有自动跳转的 <meta>');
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
  const wrong = (condition: Condition<'nosnippet'>): void => {
    report('nosnippet', condition, page.file, '含剧透的内容要在 data-nosnippet 里面');
  };
  if (contents.length !== 1) wrong('contents');
  // 页首画面里的图带着条目的名字。
  const pictures = document.elements.filter(
    (one) => one.attributes.get('class') === 'cast-spoiler',
  );
  if (![...contents, ...pictures].every(hidden)) wrong('content');
  if (!named(document, 'section').every(hidden)) wrong('section');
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

/** 页面要取来才能显示的文件。 */
interface Resource {
  readonly condition: Condition<'resources'>;
  readonly url: string;
}

const FETCHED_LINKS = /^(stylesheet|icon|apple-touch-icon|manifest|preload|modulepreload)$/i;

const cssUrls = (css: string): string[] =>
  [...css.matchAll(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)"'\s]+))\s*\)/g)].map(
    ([, double, single, bare]) => double ?? single ?? bare ?? '',
  );

function resourcesOf(element: Element): Resource[] {
  const { name, attributes } = element;
  const src = attributes.get('src');
  const found: Resource[] = [];
  if (name === 'link' && FETCHED_LINKS.test(attributes.get('rel') ?? '')) {
    found.push({ condition: 'link', url: attributes.get('href') ?? '' });
  }
  if ((name === 'img' || name === 'script') && src !== undefined) {
    found.push({ condition: name, url: src });
  }
  const href = attributes.get('href');
  // SVG 里引用别的文件里的图形。
  if (name === 'use' && href !== undefined && !href.startsWith('#')) {
    found.push({ condition: 'use', url: href });
  }
  const css = name === 'style' ? textOf(element) : (attributes.get('style') ?? '');
  found.push(...cssUrls(css).map((url): Resource => ({ condition: 'style-url', url })));
  return found;
}

function checkResource(from: string, { condition, url }: Resource, context: Context): void {
  const { expected, files, report } = context;
  const target = targetOf(expected.siteUrl, from, url);
  if (target !== null && (target.file === null || !files.names.has(target.file))) {
    report('resources', condition, from, `${url} 指到的文件不存在`);
  }
}

/** 页面和样式表里写的图片、样式表、脚本、字体都在产物里。 */
function checkResources(context: Context): void {
  const { pages, files } = context;
  for (const page of pages) {
    for (const resource of page.shown.elements.flatMap(resourcesOf)) {
      checkResource(page.file, resource, context);
    }
  }
  for (const file of files.names) {
    if (!file.endsWith('.css')) continue;
    for (const url of cssUrls(files.read(file).toString('utf8'))) {
      checkResource(file, { condition: 'css-url', url }, context);
    }
  }
}

/** 查读者看到的页面里的链接。 */
function checkLinks(page: Page, context: Context): void {
  const { expected, files, byFile, report } = context;
  const { file } = page;
  for (const link of named(page.shown, 'a')) {
    const href = link.attributes.get('href');
    if (href === undefined) continue;
    if (nameOfLink(link) === '') {
      report('link-name', 'empty', file, `链接 ${href} 没有文字`);
    }
    const target = targetOf(expected.siteUrl, file, href);
    if (target === null) continue;
    if (target.file === null || !files.names.has(target.file)) {
      report('links', 'missing', file, `${href} 指到的文件不存在`);
      continue;
    }
    if (/(^|\/)index\.html([?#]|$)/.test(href)) {
      report('links', 'index-html', file, `${href} 指到了 index.html`);
    }
    const found = byFile.get(target.file);
    if (found === undefined) continue;
    const { hash } = target;
    // 手写的首页和游戏页上的锚点由脚本生成，不查。
    if (
      hash !== '' &&
      found.kind === 'wiki' &&
      !found.document.elements.some((one) => one.attributes.get('id') === hash)
    ) {
      report('links', 'anchor', file, `${href} 指到的锚点不存在`);
    }
  }
}

// 页面文件里写着的链接指到哪些页面。脚本插进去的链接不算：搜索引擎不运行脚本时看不到，算上的话
// 「从首页走得到」这一条总能通过。
function reachedFrom(page: Page, { expected, byFile }: Context): string[] {
  return named(page.document, 'a').flatMap((link) => {
    const href = link.attributes.get('href');
    const target = href === undefined ? null : targetOf(expected.siteUrl, page.file, href);
    const file = target?.file ?? '';
    return byFile.has(file) ? [file] : [];
  });
}

// 只沿收录的页面往下走：搜索引擎对不收录的页面里的链接迟早不再看。
function checkReachable(context: Context, graph: ReadonlyMap<string, readonly string[]>): void {
  // Set 在遍历中加进去的项也会遍历到。
  const reached = new Set(['index.html']);
  for (const file of reached) {
    if (context.byFile.get(file)?.indexed !== true) continue;
    for (const next of graph.get(file) ?? []) reached.add(next);
  }
  for (const page of context.pages) {
    if (page.indexed && !reached.has(page.file)) {
      context.report('reachable', 'unreached', page.file, '从首页沿收录的页面走不到');
    }
  }
}

const SITEMAP =
  /^<\?xml version="1\.0" encoding="UTF-8"\?>\s*<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">\s*((?:<url>\s*<loc>(?:[^<&]|&(?:amp|lt|gt|quot|apos);)*<\/loc>\s*<\/url>\s*)*)<\/urlset>\s*$/;

function checkSitemap({ expected, files, pages, report }: Context): void {
  if (!files.names.has(SITEMAP_FILE)) {
    report('sitemap-pages', 'no-file', SITEMAP_FILE, '没有站点地图');
    return;
  }
  const bytes = files.read(SITEMAP_FILE);
  const body = SITEMAP.exec(bytes.toString('utf8'))?.[1];
  if (body === undefined) {
    report('sitemap-xml', 'format', SITEMAP_FILE, '不是合法的站点地图，或写了 <loc> 以外的东西');
    return;
  }
  const listed = [...body.matchAll(/<loc>([^<]*)<\/loc>/g)].map((match) =>
    (match[1] ?? '').replaceAll('&lt;', '<').replaceAll('&amp;', '&'),
  );
  const size = `${listed.length} 个网址，${bytes.length} 字节`;
  if (listed.length > 50_000) report('sitemap-size', 'urls', SITEMAP_FILE, size);
  if (bytes.length > 50 * 1024 * 1024) report('sitemap-size', 'bytes', SITEMAP_FILE, size);
  compareSitemap(listed, { expected, files, pages, report });
}

function compareSitemap(
  listed: readonly string[],
  { expected, pages, report }: Pick<Context, 'expected' | 'files' | 'pages' | 'report'>,
): void {
  const indexed = pages.filter((one) => one.indexed);
  const wanted = new Map(indexed.map((one) => [urlOfFile(expected.siteUrl, one.file), one]));
  const seen = new Set<string>();
  for (const url of listed) {
    if (!wanted.has(url)) report('sitemap-pages', 'extra', SITEMAP_FILE, `多了网址 ${url}`);
    if (seen.has(url)) report('sitemap-pages', 'duplicate', SITEMAP_FILE, `重复的网址 ${url}`);
    seen.add(url);
  }
  for (const [url, page] of wanted) {
    if (!seen.has(url)) report('sitemap-pages', 'missing', page.file, '站点地图里没有这一页');
    const canonical = canonicalOf(page.document);
    if (canonical !== undefined && seen.has(url) && canonical !== url) {
      report(
        'sitemap-canonical',
        'differs',
        page.file,
        `站点地图写 ${url}，规范网址是 ${canonical}`,
      );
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
  const report: Report = (rule, condition, page, detail) =>
    found.push({ rule, condition, page, detail });
  const read = (file: string): string | undefined =>
    files.names.has(file) ? files.read(file).toString('utf8') : undefined;
  const pages = expected.pages
    .filter((one) => files.names.has(one.file))
    .map((one) => {
      const source = files.read(one.file).toString('utf8');
      const html = normalize(source);
      const shown = assembledPage(one.file, html, read);
      return { ...one, source, document: parse(html), shown: parse(shown) };
    });
  const context: Context = {
    expected,
    files,
    pages,
    byFile: new Map(pages.map((one) => [one.file, one])),
    report,
  };
  checkList(context);
  checkIndexedLanguages(context);
  const graph = new Map<string, readonly string[]>();
  for (const page of pages) {
    checkTitle(page, report);
    checkDescription(page, report);
    checkPlaceholders(page, report);
    checkLanguage(page, report);
    checkSpoiler(page, report);
    checkAddress(page, expected.siteUrl, report);
    checkRobots(page, report);
    checkAlternates(page, context);
    checkBreadcrumb(page, context);
    checkShare(page, context);
    checkScripts(page, report);
    checkBody(page, report);
    checkHidden(page, report);
    checkLinks(page, context);
    graph.set(page.file, reachedFrom(page, context));
  }
  for (const file of files.names) {
    if (SHELL_FILE.test(file)) checkDevAddresses(file, read(file) ?? '', report);
  }
  checkUnique(context);
  checkTranslated(context);
  checkResources(context);
  checkReachable(context, graph);
  checkSitemap(context);
  for (const file of files.names) {
    if (!isPageFile(files, file)) continue;
    // 页面文件和脚本插完以后的页面各查一次：重复的 id 要拼起来才看得出。
    const html = files.read(file).toString('utf8');
    const shown = assembledPage(file, normalize(html), read);
    for (const source of new Set([html, shown])) {
      for (const problem of await validate(source)) {
        report('html-validate', 'structure', file, problem);
      }
    }
  }
  return applyExceptions(found, exceptions, context);
}

function applyExceptions(
  found: readonly Problem[],
  exceptions: readonly Exception[],
  { byFile }: Context,
): Problem[] {
  const covers = (exception: Exception, one: Problem): boolean => {
    const page = byFile.get(one.page);
    return (
      one.page === exception.page &&
      one.rule === exception.rule &&
      page !== undefined &&
      exception.holds(page.document)
    );
  };
  const stale = exceptions
    .filter((exception) => byFile.has(exception.page))
    .filter(
      (exception) =>
        !found.some((one) => one.page === exception.page && one.rule === exception.rule),
    )
    .map((exception): Problem => ({
      rule: 'stale-exception',
      condition: 'unused',
      page: exception.page,
      detail: `${exception.rule} 的例外用不上了（原因写的是：${exception.reason}）`,
    }));
  return [
    ...found.filter((one) => !exceptions.some((exception) => covers(exception, one))),
    ...stale,
  ];
}
