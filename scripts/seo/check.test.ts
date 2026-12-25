// 打包后的检查本身查得出问题吗：用真的生成器生成一个小网站（两种收录的语言、一种不收录的，加首页、
// 游戏页和 404.html），原样应当没有问题；然后每条规则弄坏一处，检查必须报出那条规则和那一页。
// DAMAGES 以规则名为键，加了规则没写弄坏的办法时编译不过。

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { beforeAll, describe, expect, test } from 'vitest';
import type { LanguageCode } from '../../src/shared/languages.ts';
import { SITE_URL } from '../../src/shared/project-url.ts';
import { insertVersions, readVersions } from '../hub-page.plugin.ts';
import { fillSite } from '../lib/site-address.ts';
import { importWiki, loadSite, wikiLanguages } from '../wiki/load.ts';
import { type Expected, type Files, seoProblems } from './check.ts';
import { type Document, parseHtml } from './html.ts';
import { expectedPages } from './manifest.ts';
import type { RuleName } from './rules.ts';
import { sitemapXml } from './sitemap.ts';
import { validateHtml } from './validate.ts';

const root = join(import.meta.dirname, '../..');
// 繁体中文没译时页面显示英文，标题长度等规则不能按中文查它。
const LANGUAGES: readonly LanguageCode[] = ['en', 'zh-Hans', 'zh-Hant', 'ja'];
// 指定收录哪两种，日语译完以后这里也还有一种不收录的语言。
const TRANSLATED: readonly LanguageCode[] = ['en', 'zh-Hans'];

const good = new Map<string, Buffer>();
let expected: Expected;

// 同样内容的页面只读一次、只查一次结构：每个用例只改一页。
const parsed = new Map<string, Document>();
const validated = new Map<string, Promise<readonly string[]>>();
const cached = <T>(store: Map<string, T>, key: string, make: (key: string) => T): T => {
  const known = store.get(key) ?? make(key);
  store.set(key, known);
  return known;
};

async function problemsOf(files: ReadonlyMap<string, Buffer>) {
  const view: Files = {
    names: new Set(files.keys()),
    read: (name) => files.get(name) ?? Buffer.alloc(0),
  };
  return seoProblems(view, expected, {
    parse: (html) => cached(parsed, html, parseHtml),
    validate: (html) => cached(validated, html, validateHtml),
  });
}

beforeAll(async () => {
  const module = await loadSite(root);
  const testing = await importWiki<typeof import('../../src/wiki/core/testing.ts')>(
    root,
    'src/wiki/core/testing.ts',
  );
  const site = module.generateSite({
    languages: await wikiLanguages(root, LANGUAGES),
    translated: TRANSLATED,
    siteUrl: SITE_URL,
    atlas: testing.TEST_ATLAS,
    collect: testing.storedCollect,
  });
  const put = (name: string, content: string | Buffer): void => {
    good.set(name, Buffer.from(content));
  };
  for (const { path, html } of site.pages) put(path, html);
  const versions = readVersions(root);
  const read = (file: string): string => readFileSync(join(root, file), 'utf8');
  for (const file of ['index.html', 'original/index.html']) {
    put(file, insertVersions(fillSite(read(file)), versions));
  }
  put('404.html', fillSite(read('public/404.html')));
  put('preview.webp', readFileSync(join(root, 'public/preview.webp')));
  put('sitemap.xml', sitemapXml(site.pages));
  put('licenses/README.txt', 'licences');
  put('licenses/GPL-3.0.txt', 'licence');
  expected = expectedPages(module, LANGUAGES, TRANSLATED);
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
const MAP = 'sitemap.xml';

type Site = Map<string, Buffer>;

interface Damage {
  /** 应当在哪一页报出来。 */
  readonly page: string;
  readonly break: (site: Site) => void;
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

const add = (file: string, page = file): Damage => ({
  page,
  break: (site) => {
    site.set(file, Buffer.from('x'));
  },
});

/** 把 file 里匹配 pattern 的那一段换成 other 里匹配到的那一段。 */
const copy = (file: string, other: string, pattern: RegExp): Damage => ({
  page: file,
  break: (site) => {
    change(site, file, pattern, pattern.exec(textIn(site, other))?.[0] ?? '');
  },
});

const TITLE = /<title>[^<]*<\/title>/;
const DESCRIPTION = /<meta name="description" content="[^"]*"\s*\/?>/;
const addToHead = (file: string, tags: string): Damage => edit(file, '</head>', `${tags}</head>`);
const addToBody = (file: string, html: string): Damage => edit(file, '</body>', `${html}</body>`);
const describeAs = (file: string, text: string): Damage =>
  edit(file, DESCRIPTION, `<meta name="description" content="${text}">`);

const DAMAGES: Readonly<Record<RuleName, Damage>> = {
  'page-missing': {
    page: JA,
    break: (site) => {
      site.delete(JA);
    },
  },
  'page-extra': add('wiki/extra.html'),
  'core-indexed': addToHead(HOME, '<meta name="robots" content="noindex">'),
  'no-robots-txt': add('robots.txt'),
  'title-single': edit(POTIONS, TITLE, ''),
  'title-frame': edit(POTIONS, '<title>', '<title>All '),
  'title-width': edit(POTIONS, '</title>', `${' more'.repeat(20)}</title>`),
  'title-unique': copy(POTIONS, WEAPONS, TITLE),
  'description-single': edit(POTIONS, DESCRIPTION, ''),
  'description-width': describeAs(POTIONS, 'Potions.'),
  'description-unique': copy(POTIONS, WEAPONS, DESCRIPTION),
  'text-placeholder': edit(POTIONS, 'content="What each', 'content="{n} What each'),
  'text-language': describeAs(
    ZH,
    'Only English words here, long enough to pass the width rule.'.repeat(2),
  ),
  'text-untranslated': copy(ZH, POTIONS, DESCRIPTION),
  'text-spoiler': edit(BOSSES, '<title>Bosses', '<title>Bosses Goo'),
  canonical: edit(POTIONS, 'rel="canonical" href="', 'rel="canonical" href="https://else.test/'),
  'canonical-form': edit(POTIONS, /(rel="canonical" href="[^"]*)\//, '$1/?a'),
  'og-url': edit(POTIONS, 'property="og:url" content="', 'property="og:url" content="x'),
  noindex: edit(JA, '<meta name="robots" content="noindex">', ''),
  'robots-absent': addToHead(POTIONS, '<meta name="robots" content="nofollow">'),
  'alternates-complete': edit(POTIONS, /<link rel="alternate" hreflang="zh-Hans"[^>]*>/, ''),
  'alternates-reciprocal': edit(POTIONS, /<link rel="alternate" hreflang="zh-Hans"[^>]*>/, '', ZH),
  'alternates-default': edit(POTIONS, /<link rel="alternate" hreflang="x-default"[^>]*>/, ''),
  'alternates-target': addToHead(
    POTIONS,
    `<link rel="alternate" hreflang="ja" href="${SITE_URL}wiki/original/ja/potions/">`,
  ),
  'alternates-code': edit(POTIONS, 'hreflang="zh-Hans" href', 'hreflang="cn" href'),
  'alternates-none': addToHead(JA, `<link rel="alternate" hreflang="ja" href="${SITE_URL}">`),
  'sitemap-pages': edit(
    MAP,
    `<url><loc>${SITE_URL}wiki/original/potions/</loc></url>`,
    '',
    POTIONS,
  ),
  'sitemap-canonical': edit(
    POTIONS,
    'rel="canonical" href="',
    'rel="canonical" href="https://else.test/',
  ),
  'sitemap-xml': edit(MAP, '</loc>', '</loc><lastmod>2026-01-01</lastmod>'),
  'sitemap-size': edit(MAP, '</urlset>', `${'<url><loc>a</loc></url>\n'.repeat(50_001)}</urlset>`),
  'breadcrumb-single': edit(POTIONS, 'application/ld+json', 'application/json'),
  'breadcrumb-items': edit(POTIONS, '"position":2', '"position":5'),
  'breadcrumb-names': edit(POTIONS, /"name":"[^"]*"/, '"name":"Home"'),
  'breadcrumb-urls': edit(POTIONS, '"url":"', '"url":"x'),
  'breadcrumb-heading': edit(POTIONS, '"name":"Potions"', '"name":"Potion list"'),
  'script-balance': edit(POTIONS, '"name":"Potions"', '"name":"<script"'),
  'breadcrumb-none': addToHead(
    JA,
    '<script type="application/ld+json">{"@type":"BreadcrumbList"}</script>',
  ),
  'share-tags': edit(POTIONS, /<meta property="og:type"[^>]*>/, ''),
  'share-same': edit(POTIONS, 'property="og:title" content="', 'property="og:title" content="x'),
  'image-file': edit(POTIONS, `content="${SITE_URL}preview.webp"`, 'content="preview.webp"'),
  'image-size': {
    page: HUB,
    // 只留文件头：宽高还对，字节数太少。
    break: (site) =>
      site.set('preview.webp', site.get('preview.webp')?.subarray(0, 100) ?? Buffer.alloc(0)),
  },
  'language-attributes': edit(POTIONS, '<html lang="en"', '<html lang="ko"'),
  'heading-single': addToBody(POTIONS, '<h1>again</h1>'),
  'charset-viewport': edit(POTIONS, /<meta name="viewport"[^>]*>/, ''),
  'no-base-refresh': addToHead(POTIONS, '<base href="/">'),
  links: addToBody(POTIONS, '<a href="../nowhere/">x</a>'),
  reachable: edit(HUB, 'href="wiki/original/"', 'href="original/"', HOME),
  'link-name': addToBody(POTIONS, '<a href="../"></a>'),
  'dev-address': addToBody(POTIONS, '<p>http://localhost:5173/</p>'),
  nosnippet: edit(BOSSES, ' data-nosnippet', ''),
  'html-validate': addToBody(POTIONS, '<p><ul><li>a</li></ul></p>'),
  'stale-exception': addToBody(GAME, '<h1>Pixel Dungeon</h1>'),
};

describe('弄坏一处', () => {
  test.each(Object.entries(DAMAGES))('%s', async (rule, damage) => {
    const site = new Map(good);
    damage.break(site);
    const found = (await problemsOf(site)).map((one) => `${one.rule} ${one.page}`);
    expect(found).toContain(`${rule} ${damage.page}`);
  });
});
