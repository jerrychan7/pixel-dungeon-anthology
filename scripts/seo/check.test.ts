// 打包后的检查本身查得出问题吗：用真的生成器生成一个小网站（两种收录的语言、一种不收录的，加首页、
// 游戏页和 404.html），原样应当没有问题；然后每条规则的每种情形弄坏一处，检查必须报出那条规则、那种情形
// 和那一页。DAMAGES 的键由 rules.ts 的 CONDITIONS 决定，那边加了规则或情形而这里没写弄坏的办法时编译不过。

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { beforeAll, describe, expect, test } from 'vitest';
import type { LanguageCode } from '../../src/shared/languages.ts';
import { SITE_URL } from '../../src/shared/project-url.ts';
import { assembledPage } from '../../src/wiki/layout/shell-file.ts';
import { insertVersions, readVersions } from '../hub-page.plugin.ts';
import { fillSite } from '../lib/site-address.ts';
import { importWiki, loadSite, wikiLanguages } from '../wiki/load.ts';
import { seoProblems } from './check.ts';
import type { Expected, Files } from './page.ts';
import { type Document, parseHtml } from './html.ts';
import { expectedPages } from './manifest.ts';
import type { Condition, RuleName } from './rules.ts';
import { sitemapXml } from './sitemap.ts';
import { validateHtml } from './validate.ts';

const root = join(import.meta.dirname, '../..');
// 繁体中文没译时页面显示英文，标题长度等规则不能按中文查它。
const LANGUAGES: readonly LanguageCode[] = ['en', 'zh-Hans', 'zh-Hant', 'ja'];
// 指定收录哪两种，收录语言表也照这两种：这里要有不收录的语言，实际上各种语言都已经译全。
const TRANSLATED: readonly LanguageCode[] = ['en', 'zh-Hans'];

const good = new Map<string, Buffer>();
let expected: Expected;

/** 页面引用的样式表里再引用的那个字体。 */
const FONT = 'fonts/wiki-test.woff2';

/** 给页面引用的每个文件放一个占位的。 */
function putResources(
  good: ReadonlyMap<string, Buffer>,
  put: (name: string, content: string) => void,
): void {
  for (const [name, html] of good) {
    const found = html
      .toString()
      .matchAll(
        /<(?:link|script|img|use)\b[^>]*?(?:href|src)="([^":#]*)(?:#[^"]*)?"|url\(([^)'":]*)\)/g,
      );
    for (const [, address, url] of found) {
      const wanted = new URL(address ?? url ?? '', `http://built.invalid/${name}`).pathname.slice(
        1,
      );
      if (wanted === '' || wanted.endsWith('/') || good.has(wanted)) continue;
      put(wanted, wanted.endsWith('.css') ? `a{background:url(../${FONT})}` : 'x');
    }
  }
  put(FONT, 'x');
}

// 同样内容的页面只读一次、只查一次结构：每个用例只改一页。
const parsed = new Map<string, Document>();
const validated = new Map<string, Promise<readonly string[]>>();
const cached = <T>(store: Map<string, T>, key: string, make: (key: string) => T): T => {
  const known = store.get(key) ?? make(key);
  store.set(key, known);
  return known;
};

async function problemsOf(files: ReadonlyMap<string, Buffer>, against: Expected = expected) {
  const view: Files = {
    names: new Set(files.keys()),
    read: (name) => files.get(name) ?? Buffer.alloc(0),
  };
  return seoProblems(view, against, {
    parse: (html) => cached(parsed, html, parseHtml),
    validate: (html) => cached(validated, html, validateHtml),
  });
}

/** 用生成器生成一个小网站放进 good，返回检查拿来对照的数据。 */
async function makeSite(
  good: Map<string, Buffer>,
  languages: readonly LanguageCode[],
  translated: readonly LanguageCode[],
): Promise<Expected> {
  const module = await loadSite(root);
  const testing = await importWiki<typeof import('../../src/wiki/core/testing.ts')>(
    root,
    'src/wiki/core/testing.ts',
  );
  const site = module.generateSite({
    languages: await wikiLanguages(root, languages),
    translated,
    siteUrl: SITE_URL,
    atlas: testing.TEST_ATLAS,
    collect: testing.storedCollect,
  });
  const put = (name: string, content: string | Buffer): void => {
    good.set(name, Buffer.from(content));
  };
  for (const { path, html } of site.pages) put(path, html);
  // 样式表另放占位的，见 putResources。共用文件引用的图标和搜索数据也在这些文件里。
  for (const [path, text] of site.files) {
    if (!path.endsWith('.css')) put(path, text);
  }
  // 手写的页面里指向源码的地址，打包时会换成产物里的文件；这里换成占位的文件。
  const versions = readVersions(root);
  const read = (file: string): string => readFileSync(join(root, file), 'utf8');
  for (const [file, prefix] of [
    ['index.html', ''],
    ['original/index.html', '../'],
  ] as const) {
    const built = read(file)
      .replaceAll(/src="\/src\/[^"]*"/g, `src="${prefix}assets/entry.js"`)
      .replaceAll('href="/manifest.webmanifest"', `href="${prefix}manifest.webmanifest"`);
    put(file, insertVersions(fillSite(built), versions));
  }
  putResources(good, put);
  put('404.html', fillSite(read('public/404.html')));
  put('preview.webp', readFileSync(join(root, 'public/preview.webp')));
  put('sitemap.xml', sitemapXml(site.pages));
  put('licenses/README.txt', 'licences');
  put('licenses/GPL-3.0.txt', 'licence');
  return expectedPages(module, languages, translated, translated);
}

beforeAll(async () => {
  expected = await makeSite(good, LANGUAGES, TRANSLATED);
  // 要载入生成器、生成四种语言的全部页面；和别的测试文件同时跑时超过默认的 30 秒。
}, 180_000);

test('生成器生成的小网站没有问题', async () => {
  expect(await problemsOf(good)).toEqual([]);
});

test('Search Console 的验证文件不当页面查', async () => {
  const site = new Map(good);
  site.set('google0123456789abcdef.html', Buffer.from('google-site-verification: x'));
  expect(await problemsOf(site)).toEqual([]);
});

const HOME = 'wiki/original/index.html';
const POTIONS = 'wiki/original/potions/index.html';
const ZH = 'wiki/original/zh-Hans/potions/index.html';
const JA = 'wiki/original/ja/potions/index.html';
const BOSSES = 'wiki/original/bosses/index.html';
const WEAPONS = 'wiki/original/weapons/index.html';
const HUB = 'index.html';
const GAME = 'original/index.html';
const NOT_FOUND = '404.html';
const MAP = 'sitemap.xml';
const LISTED = 'scripts/seo/indexed-languages.ts';
const PREVIEW = 'preview.webp';

type Site = Map<string, Buffer>;

interface Damage {
  /** 应当在哪一页报出来。 */
  readonly page: string;
  readonly break?: (site: Site) => void;
  /** 改检查拿来对照的数据。 */
  readonly expect?: (before: Expected) => Expected;
}

const textIn = (site: Site, file: string): string => (site.get(file) ?? Buffer.alloc(0)).toString();

/** 把 file 里的 from 换成 to；什么也没换到时用例失败。 */
function change(site: Site, file: string, from: string | RegExp, to: string): void {
  const before = textIn(site, file);
  const after = before.replace(from, to);
  expect(after, `${file} 里没有 ${String(from)}`).not.toBe(before);
  site.set(file, Buffer.from(after));
}

const edit = (file: string, from: string | RegExp, to: string, page = file): Damage => ({
  page,
  break: (site) => {
    change(site, file, from, to);
  },
});

const put = (file: string, content: string | Buffer, page = file): Damage => ({
  page,
  break: (site) => {
    site.set(file, Buffer.from(content));
  },
});

/** 删掉 file，应当在引用它的 page 上报出来。 */
const remove = (file: () => string, page: string): Damage => ({
  page,
  break: (site) => {
    expect(site.delete(file()), `没有 ${file()}`).toBe(true);
  },
});

/** 小网站里名字匹配 pattern 的文件。 */
const fileLike = (pattern: RegExp) => (): string =>
  [...good.keys()].find((name) => pattern.test(name)) ?? String(pattern);

/** 把 file 里匹配 pattern 的那一段换成 other 里匹配到的那一段。 */
const copy = (file: string, other: string, pattern: RegExp): Damage => ({
  page: file,
  break: (site) => {
    change(site, file, pattern, pattern.exec(textIn(site, other))?.[0] ?? '');
  },
});

const TITLE = /<title>[^<]*<\/title>/;
const DESCRIPTION = /<meta name="description" content="[^"]*"\s*\/?>/;
const CANONICAL = /<link rel="canonical"[^>]*>/;
const JSON_LD = /(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/;
const addToHead = (file: string, tags: string): Damage => edit(file, '</head>', `${tags}</head>`);
const addToBody = (file: string, html: string): Damage => edit(file, '</body>', `${html}</body>`);
const describeAs = (file: string, text: string): Damage =>
  edit(file, DESCRIPTION, `<meta name="description" content="${text}">`);
const inDescription = (text: string): Damage =>
  edit(POTIONS, 'content="What each', `content="${text} What each`);

type Json = Record<string, unknown>;

/** 改药剂页的结构化数据。change 拿到整段数据和面包屑的各项。 */
const crumbs = (file: string, alter: (data: Json, items: Json[]) => void): Damage => ({
  page: file,
  break: (site) => {
    const json = JSON_LD.exec(textIn(site, file))?.[2] ?? '{}';
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    const data = JSON.parse(json) as Json;
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    alter(data, data['itemListElement'] as Json[]);
    change(site, file, JSON_LD, `$1${JSON.stringify(data)}$3`);
  },
});

const itemAt = (index: number, fields: Json): Damage =>
  crumbs(POTIONS, (_data, items) => Object.assign(items[index] ?? {}, fields));

const pointAt = (index: number, path: string): Damage =>
  itemAt(index, { item: `${SITE_URL}${path}`, url: `${SITE_URL}${path}` });

/** 只有文件头是真的无损 WebP：写着给定的宽高，一共 length 个字节。 */
function webp(width: number, height: number, length: number): Buffer {
  const bytes = Buffer.alloc(length);
  bytes.write('RIFF', 0, 'latin1');
  bytes.write('WEBPVP8L', 8, 'latin1');
  bytes[20] = 0x2f;
  bytes.writeUInt32LE((width - 1) | ((height - 1) << 14), 21);
  return bytes;
}

const picture = (width: number, height: number, length: number): Damage =>
  put(PREVIEW, webp(width, height, length), HUB);

const listing = (listed: readonly LanguageCode[]): Damage => ({
  page: LISTED,
  expect: (before) => ({ ...before, listed }),
});

const DAMAGES: { readonly [R in RuleName]: Readonly<Record<Condition<R>, Damage>> } = {
  'page-missing': { file: remove(() => JA, JA) },
  'page-extra': {
    html: put('wiki/extra.html', 'x'),
    htm: put('wiki/extra.htm', 'x'),
    verification: put('googleabc.html', '<p>x</p>'),
  },
  'core-indexed': {
    robots: addToHead(HOME, '<meta name="robots" content="noindex">'),
    'not-indexed': {
      page: HOME,
      expect: (before) => ({
        ...before,
        pages: before.pages.map((one) => (one.file === HOME ? { ...one, indexed: false } : one)),
      }),
    },
  },
  'indexed-languages': {
    unlisted: listing(['en']),
    incomplete: listing([...TRANSLATED, 'ja']),
  },
  'no-robots-txt': { file: put('robots.txt', 'x') },
  'title-single': {
    count: edit(POTIONS, TITLE, ''),
    empty: edit(POTIONS, TITLE, '<title> </title>'),
  },
  'title-frame': {
    home: edit(HOME, '<title>', '<title>All '),
    start: edit(POTIONS, '<title>', '<title>All '),
    end: edit(POTIONS, '</title>', ' x</title>'),
    repeated: {
      page: POTIONS,
      break: (site) => {
        const name = expected.pages.find((one) => one.file === POTIONS)?.siteName ?? '';
        change(site, POTIONS, '</title>', ` · ${name}</title>`);
      },
    },
  },
  'title-width': {
    chinese: edit(ZH, '</title>', `${'长'.repeat(40)}</title>`),
    other: edit(POTIONS, '</title>', `${' more'.repeat(20)}</title>`),
  },
  'title-unique': { same: copy(POTIONS, WEAPONS, TITLE) },
  'description-single': {
    count: edit(POTIONS, DESCRIPTION, ''),
    empty: describeAs(POTIONS, ' '),
    'line-break': describeAs(POTIONS, 'What each potion does.\nHow to tell them apart.'),
    tag: describeAs(POTIONS, 'What <b>each</b> potion does.'),
  },
  'description-width': {
    short: describeAs(POTIONS, 'Potions.'),
    long: describeAs(POTIONS, 'potion '.repeat(40)),
  },
  'description-unique': {
    same: copy(POTIONS, WEAPONS, DESCRIPTION),
    title: {
      page: POTIONS,
      break: (site) => {
        const title = /<title>([^<]*)/.exec(textIn(site, POTIONS))?.[1] ?? '';
        change(site, POTIONS, DESCRIPTION, `<meta name="description" content="${title}">`);
      },
    },
  },
  'text-placeholder': {
    braces: inDescription('{n}'),
    underscores: inDescription('__SITE_URL__'),
    undefined: inDescription('undefined'),
    null: inDescription('null'),
    object: inDescription('[object Object]'),
    escaped: inDescription('&amp;amp;'),
  },
  'text-language': {
    chinese: describeAs(
      ZH,
      'Only English words here, long enough to pass the width rule.'.repeat(2),
    ),
    english: describeAs(POTIONS, '每一种药水的效果和辨认办法。'.repeat(3)),
  },
  'text-untranslated': {
    title: copy(ZH, POTIONS, TITLE),
    description: copy(ZH, POTIONS, DESCRIPTION),
  },
  'text-spoiler': { name: edit(BOSSES, '<title>Bosses', '<title>Bosses Goo') },
  canonical: {
    count: edit(POTIONS, CANONICAL, ''),
    value: edit(POTIONS, 'rel="canonical" href="', 'rel="canonical" href="https://else.test/'),
  },
  'canonical-form': {
    https: edit(POTIONS, 'rel="canonical" href="https', 'rel="canonical" href="http'),
    slash: edit(POTIONS, /(rel="canonical" href="[^"]*)\/"/, '$1"'),
    query: edit(POTIONS, /(rel="canonical" href="[^"]*)"/, '$1?a"'),
  },
  'og-url': { value: edit(POTIONS, 'property="og:url" content="', 'property="og:url" content="x') },
  noindex: {
    missing: edit(JA, '<meta name="robots" content="noindex">', ''),
    'other-crawler': addToHead(JA, '<meta name="googlebot" content="all">'),
  },
  'robots-absent': {
    robots: addToHead(POTIONS, '<meta name="robots" content="nofollow">'),
    'other-crawler': addToHead(POTIONS, '<meta name="googlebot" content="noindex">'),
  },
  'alternates-complete': {
    list: edit(POTIONS, /<link rel="alternate" hreflang="zh-Hans"[^>]*>/, ''),
  },
  'alternates-reciprocal': {
    back: edit(POTIONS, /<link rel="alternate" hreflang="zh-Hans"[^>]*>/, '', ZH),
  },
  'alternates-default': {
    count: edit(POTIONS, /<link rel="alternate" hreflang="x-default"[^>]*>/, ''),
    target: edit(POTIONS, /(hreflang="x-default" href="[^"]*original\/)/, '$1zh-Hans/'),
  },
  'alternates-target': {
    indexed: addToHead(
      POTIONS,
      `<link rel="alternate" hreflang="ja" href="${SITE_URL}wiki/original/ja/potions/">`,
    ),
    canonical: edit(
      ZH,
      'rel="canonical" href="',
      'rel="canonical" href="https://else.test/',
      POTIONS,
    ),
  },
  'alternates-code': {
    unknown: edit(POTIONS, 'hreflang="zh-Hans" href', 'hreflang="cn" href'),
    duplicate: edit(POTIONS, /(<link rel="alternate" hreflang="zh-Hans"[^>]*>)/, '$1$1'),
  },
  'alternates-none': {
    listed: addToHead(JA, `<link rel="alternate" hreflang="ja" href="${SITE_URL}">`),
  },
  'sitemap-pages': {
    'no-file': remove(() => MAP, MAP),
    extra: edit(
      MAP,
      '</urlset>',
      `<url><loc>${SITE_URL}wiki/original/ja/potions/</loc></url></urlset>`,
    ),
    duplicate: edit(MAP, '</urlset>', `<url><loc>${SITE_URL}</loc></url></urlset>`),
    missing: edit(MAP, `<url><loc>${SITE_URL}wiki/original/potions/</loc></url>`, '', POTIONS),
  },
  'sitemap-canonical': {
    differs: edit(POTIONS, 'rel="canonical" href="', 'rel="canonical" href="https://else.test/'),
  },
  'sitemap-xml': { format: edit(MAP, '</loc>', '</loc><lastmod>2026-01-01</lastmod>') },
  'sitemap-size': {
    urls: edit(MAP, '</urlset>', `${'<url><loc>a</loc></url>\n'.repeat(50_001)}</urlset>`),
    bytes: edit(MAP, '</urlset>', `${' '.repeat(50 * 1024 * 1024)}</urlset>`),
  },
  'breadcrumb-single': {
    count: edit(POTIONS, 'application/ld+json', 'application/json'),
    json: edit(POTIONS, JSON_LD, '$1{$2$3'),
    context: crumbs(POTIONS, (data) => (data['@context'] = 'https://example.com')),
    type: crumbs(POTIONS, (data) => (data['@type'] = 'ItemList')),
    'item-type': itemAt(1, { '@type': 'Thing' }),
  },
  'breadcrumb-items': {
    length: crumbs(POTIONS, (_data, items) => items.splice(1, 1)),
    position: itemAt(1, { position: 5 }),
  },
  'breadcrumb-names': {
    root: itemAt(0, { name: 'Start' }),
    wiki: itemAt(1, { name: '像素地牢 wiki' }),
  },
  'breadcrumb-urls': {
    root: pointAt(0, 'original/'),
    wiki: pointAt(1, 'wiki/original/weapons/'),
    self: pointAt(2, 'wiki/original/weapons/'),
    'item-url': itemAt(2, { url: SITE_URL }),
  },
  'breadcrumb-heading': { differs: itemAt(2, { name: 'Potion list' }) },
  'script-balance': { count: edit(POTIONS, '"name":"Potions"', '"name":"<script"') },
  'breadcrumb-none': {
    'not-indexed': addToHead(
      JA,
      '<script type="application/ld+json">{"@type":"BreadcrumbList"}</script>',
    ),
    'not-wiki': addToHead(HUB, '<script type="application/ld+json">{bad</script>'),
  },
  'share-tags': {
    missing: edit(POTIONS, /<meta property="og:type"[^>]*>/, ''),
    duplicate: edit(POTIONS, /(<meta property="og:type"[^>]*>)/, '$1$1'),
    empty: edit(POTIONS, /(property="og:type" content=")[^"]*/, '$1'),
  },
  'share-same': {
    title: edit(POTIONS, 'property="og:title" content="', 'property="og:title" content="x'),
    description: edit(
      POTIONS,
      'property="og:description" content="',
      'property="og:description" content="x',
    ),
    'site-name': edit(
      POTIONS,
      'property="og:site_name" content="',
      'property="og:site_name" content="x',
    ),
    card: edit(POTIONS, 'content="summary_large_image"', 'content="summary"'),
  },
  'image-file': {
    url: edit(POTIONS, `content="${SITE_URL}${PREVIEW}"`, `content="${PREVIEW}"`),
    missing: edit(POTIONS, `content="${SITE_URL}${PREVIEW}"`, `content="${SITE_URL}no.webp"`),
    type: edit(POTIONS, 'content="image/webp"', 'content="image/png"'),
    format: put(PREVIEW, Buffer.alloc(6000), HUB),
    size: edit(POTIONS, 'og:image:width" content="1200"', 'og:image:width" content="1000"'),
  },
  'image-size': {
    width: picture(1000, 630, 6000),
    height: picture(1200, 600, 6000),
    bytes: picture(1200, 630, 100),
    wide: picture(2000, 630, 6000),
    tall: picture(1200, 3700, 6000),
  },
  'language-attributes': {
    lang: edit(POTIONS, '<html lang="en"', '<html lang="ko"'),
    dir: edit(POTIONS, /(<html[^>]*)>/, '$1 dir="rtl">'),
  },
  'heading-single': {
    count: addToBody(POTIONS, '<h1>again</h1>'),
    empty: edit(POTIONS, /(<h1[^>]*>)[\s\S]*?<\/h1>/, '$1</h1>'),
  },
  'charset-viewport': {
    charset: edit(POTIONS, /<meta charset="utf-8"\s*\/?>/i, ''),
    'charset-late': edit(POTIONS, '<head>', `<head><!--${'x'.repeat(2000)}-->`),
    viewport: edit(POTIONS, /<meta name="viewport"[^>]*>/, ''),
    'viewport-width': edit(POTIONS, 'width=device-width', 'width=1024'),
  },
  'no-base-refresh': {
    base: addToHead(POTIONS, '<base href="/">'),
    refresh: addToHead(POTIONS, '<meta http-equiv="Refresh" content="0; url=../">'),
  },
  links: {
    missing: addToBody(POTIONS, '<a href="../nowhere/">x</a>'),
    'index-html': addToBody(POTIONS, '<a href="index.html">x</a>'),
    anchor: addToBody(POTIONS, '<a href="#nowhere">x</a>'),
  },
  resources: {
    link: remove(fileLike(/^assets\/wiki-.*\.css$/), POTIONS),
    img: addToBody(POTIONS, '<img src="nowhere.png" alt="">'),
    script: remove(fileLike(/^assets\/wiki-.*\.js$/), POTIONS),
    use: addToBody(POTIONS, '<svg aria-hidden="true"><use href="nowhere.svg#a"></use></svg>'),
    'style-url': addToBody(POTIONS, '<span style="background:url(nowhere.png)"></span>'),
    'css-url': {
      get page() {
        return fileLike(/\.css$/)();
      },
      break: (site) => site.delete(FONT),
    },
  },
  reachable: { unreached: edit(HUB, 'href="wiki/original/"', 'href="original/"', HOME) },
  'link-name': { empty: addToBody(POTIONS, '<a href="../"></a>') },
  'dev-address': {
    localhost: addToBody(POTIONS, '<p>http://localhost:5173/</p>'),
    ipv4: addToBody(POTIONS, '<p>http://127.0.0.1/</p>'),
    ipv6: addToBody(POTIONS, '<p>http://[::1]/</p>'),
    'any-address': addToBody(POTIONS, '<p>http://0.0.0.0/</p>'),
  },
  nosnippet: {
    contents: edit(BOSSES, 'class="spoiler-content"', 'class="other"'),
    content: edit(BOSSES, 'class="spoiler-content" data-nosnippet', 'class="spoiler-content"'),
    section: addToBody(BOSSES, '<section><h2>x</h2></section>'),
  },
  'html-validate': { structure: addToBody(POTIONS, '<p><ul><li>a</li></ul></p>') },
  'stale-exception': { unused: addToBody(GAME, '<h1>Pixel Dungeon</h1>') },
};

/** 审核时发现查不出的写法，和上面的表没有写到的样子。第二项是应当报出的规则和情形。 */
const MUTATIONS: readonly (readonly [string, string, Damage])[] = [
  [
    '数据里混进 </script>',
    'script-balance:count',
    edit(POTIONS, '"name":"Potions"', '"name":"</script>"'),
  ],
  [
    '共用文件里有开发用的地址',
    'dev-address:localhost',
    edit('assets/wiki-shell-en.js', 'installShell(DATA);', 'installShell(DATA); // localhost'),
  ],
  [
    '页首画面里的剧透图没有挡住摘录',
    'nosnippet:content',
    edit(BOSSES, 'class="cast-spoiler" data-nosnippet', 'class="cast-spoiler"'),
  ],
  [
    'bingbot 的 noindex',
    'robots-absent:other-crawler',
    addToHead(POTIONS, '<meta name="bingbot" content="noindex">'),
  ],
  [
    '大写的 Robots',
    'robots-absent:robots',
    addToHead(POTIONS, '<meta name="Robots" content="noindex">'),
  ],
  [
    '404 页写了指到首页的规范网址',
    'canonical:value',
    addToHead(NOT_FOUND, `<link rel="canonical" href="${SITE_URL}">`),
  ],
  ['游戏页有两个 h1', 'heading-single:count', addToBody(GAME, '<h1>a</h1><h1>b</h1>')],
  ['小写的剧透名字', 'text-spoiler:name', edit(BOSSES, '<title>Bosses', '<title>Bosses goo')],
  [
    'og: 标签写成 name=',
    'share-tags:missing',
    edit(POTIONS, 'property="og:type"', 'name="og:type"'),
  ],
  [
    '中文页的图片说明是英文',
    'text-language:chinese',
    edit(ZH, /(property="og:image:alt" content=")[^"]*/, '$1Heroes and monsters'),
  ],
  [
    '只剩不收录的页面链到药剂页',
    'reachable:unreached',
    {
      page: POTIONS,
      break: (site) => {
        for (const { file, indexed } of expected.pages) {
          if (!indexed) continue;
          const html = textIn(site, file).replaceAll(/href="[^"]*potions\/(#[^"]*)?"/g, 'href=""');
          site.set(file, Buffer.from(html));
        }
      },
    },
  ],
];

async function expectFound(found: string, damage: Damage): Promise<void> {
  const site = new Map(good);
  damage.break?.(site);
  const problems = await problemsOf(site, damage.expect?.(expected) ?? expected);
  expect(problems.map((one) => `${one.rule}:${one.condition} ${one.page}`)).toContain(
    `${found} ${damage.page}`,
  );
}

const CASES = Object.entries(DAMAGES).flatMap(([rule, conditions]) =>
  Object.entries<Damage>(conditions).map(
    ([condition, damage]) => [`${rule}:${condition}`, damage] as const,
  ),
);

describe('弄坏一处', () => {
  test.each(CASES)('%s', async (found, damage) => {
    await expectFound(found, damage);
  });

  test.each(MUTATIONS)('%s', async (_name, found, damage) => {
    await expectFound(found, damage);
  });
});

// 上面那个小网站有不收录的语言，分类页的 hreflang 和语言列表不相同，列表在插入页首时写全。这里另生成
// 一个两种语言都收录的，分类页的列表留给浏览器脚本按 hreflang 生成，页面文件里只有 wiki 首页写着链接。
describe('各语言都收录时，分类页的语言列表是空的', () => {
  const both = new Map<string, Buffer>();
  let against: Expected;

  beforeAll(async () => {
    against = await makeSite(both, TRANSLATED, TRANSLATED);
  }, 180_000);

  test('没有问题，分类页里确实是空列表，wiki 首页是静态列表', async () => {
    const shown = (file: string): string =>
      assembledPage(file, textIn(both, file), (name) => textIn(both, name));
    expect(shown(POTIONS)).toContain('<ul class="languages" data-from-head></ul>');
    expect(shown(ZH)).toContain('<ul class="languages" data-from-head></ul>');
    expect(textIn(both, POTIONS)).not.toContain('data-language');
    expect(shown(HOME)).not.toContain('data-from-head');
    expect(textIn(both, HOME)).toContain('data-language');
    expect(await problemsOf(both, against)).toEqual([]);
  });

  test('去掉 wiki 首页里的语言链接，另一种语言走不到', async () => {
    const site = new Map(both);
    change(site, HOME, /<ul class="languages">[\s\S]*?<\/ul>/, '');
    const problems = await problemsOf(site, against);
    expect(problems.map((one) => `${one.rule}:${one.condition} ${one.page}`)).toContain(
      `reachable:unreached ${ZH}`,
    );
  });
});
