// 查打包产物里的 wiki：页面齐不齐、链接和锚点指到的东西在不在、有没有用到游戏的文件、离线清单里有没有
// wiki 的文件、大小有没有超出上限。只读文件，不开浏览器。新写的。

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { LANGUAGE_CODES } from '../../src/shared/languages.ts';
import { SITE_URL } from '../../src/shared/project-url.ts';
import { routes } from '../../src/wiki/core/pages.ts';

/**
 * 字节数上限。现在 wiki 一共约 22 MB，最大的一页约 90 KB，最大的字体约 35 KB。超出时先看是什么变大了，
 * 有理由再改这里。
 */
export const LIMITS = {
  total: 40 * 1024 * 1024,
  page: 200 * 1024,
  font: 80 * 1024,
} as const;

/** wiki 自己的文件（从部署根起）。 */
export const WIKI_FILE = /^(wiki\/|(assets|fonts)\/wiki-)/;

// 只用来解析相对地址。子路径放在里面，写成 / 开头的地址或向上走出部署根的地址就解析到别处去了。
const ROOT = 'http://built.invalid/sub/';

interface Reference {
  readonly url: string;
  /** 页面要取来才能显示的文件，和读者点了才去的链接。 */
  readonly kind: 'resource' | 'link';
}

function references(html: string): Reference[] {
  const found = html.matchAll(
    /<a\s[^>]*?href="([^"]*)"|<link rel="stylesheet" href="([^"]*)"|\ssrc="([^"]*)"|url\(['"]?([^'")]*)|data-(?:url|home)="([^"]*)"/g,
  );
  return [...found].map(([, link, style, src, image, data]) =>
    link === undefined
      ? { url: style ?? src ?? image ?? data ?? '', kind: 'resource' }
      : { url: link, kind: 'link' },
  );
}

function idsOf(html: string): Set<string> {
  return new Set([...html.matchAll(/ id="([^"]+)"/g)].map((match) => match[1] ?? ''));
}

interface Site {
  readonly directory: string;
  /** 从部署根起的全部文件。 */
  readonly files: ReadonlySet<string>;
  readonly read: (path: string) => string;
}

function openSite(directory: string): Site {
  const files = new Set(
    readdirSync(directory, { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map((entry) => relative(directory, join(entry.parentPath, entry.name)).split(sep).join('/')),
  );
  const cache = new Map<string, string>();
  return {
    directory,
    files,
    read(path) {
      const known = cache.get(path) ?? readFileSync(join(directory, path), 'utf8');
      cache.set(path, known);
      return known;
    },
  };
}

/** 一处引用有什么问题，没有问题时返回 null。from 是引用它的文件。 */
function problemOf(site: Site, from: string, { url, kind }: Reference): string | null {
  if (/^https?:\/\//.test(url)) {
    return kind === 'link' ? null : `要从别的网站取 ${url}`;
  }
  const target = new URL(url, ROOT + from);
  if (!target.href.startsWith(ROOT)) {
    return `${url} 指到了部署根外面`;
  }
  let path = decodeURIComponent(target.href.slice(ROOT.length).replace(/[?#].*$/, ''));
  if (path === '' || path.endsWith('/')) {
    path += 'index.html';
  }
  if (!site.files.has(path)) {
    return `${url} 指到的文件不存在`;
  }
  if (kind === 'resource' && !WIKI_FILE.test(path)) {
    return `${url} 用到了不属于 wiki 的文件`;
  }
  // 网站首页不归 wiki 生成，它的锚点不查。
  if (
    target.hash !== '' &&
    WIKI_FILE.test(path) &&
    !idsOf(site.read(path)).has(target.hash.slice(1))
  ) {
    return `${url} 指到的锚点不存在`;
  }
  return null;
}

function addressProblems(site: Site, path: string, html: string): string[] {
  const problems: string[] = [];
  const directory = path.slice(0, -'index.html'.length);
  const canonical = /<link rel="canonical" href="([^"]*)"/.exec(html)?.[1];
  if (canonical !== SITE_URL + directory) {
    problems.push(`canonical 是 ${canonical ?? '（没有）'}`);
  }
  for (const [, url = ''] of html.matchAll(
    /<link rel="alternate" hreflang="[^"]+" href="([^"]*)"/g,
  )) {
    if (!url.startsWith(SITE_URL) || !site.files.has(`${url.slice(SITE_URL.length)}index.html`)) {
      problems.push(`hreflang 指到了 ${url}`);
    }
  }
  // 装成应用以后 iOS 上没有后退按钮，每页都要能回网站首页。
  const home = `${'../'.repeat(directory.split('/').length - 1)}`;
  if (!html.includes(`href="${home}"`)) {
    problems.push('没有回网站首页的链接');
  }
  return problems;
}

function pageProblems(site: Site): string[] {
  const expected = routes(LANGUAGE_CODES).map(({ path }) => `${path}index.html`);
  const problems = expected.filter((path) => !site.files.has(path)).map((path) => `缺 ${path}`);
  const known = new Set(expected);
  for (const path of site.files) {
    if (!path.startsWith('wiki/')) {
      continue;
    }
    if (!known.has(path)) {
      problems.push(`多出了 ${path}`);
      continue;
    }
    const html = site.read(path);
    problems.push(
      ...[
        ...references(html).map((one) => problemOf(site, path, one)),
        ...addressProblems(site, path, html),
      ]
        .filter((problem) => problem !== null)
        .map((problem) => `${path}：${problem}`),
    );
  }
  return problems;
}

// 搜索数据的每一项是 [名字, 英文名, 地址]，有别的叫法时后面再有一个数组，见 src/wiki/core/search-data.ts。
function searchAddresses(data: unknown): string[] {
  const entries: unknown[] = Array.isArray(data) ? data : [];
  return entries.map((entry) => (Array.isArray(entry) ? String(entry[2]) : ''));
}

// 样式表里指到的字体和图片，和各语言搜索数据里的地址。
function dataProblems(site: Site): string[] {
  const problems: string[] = [];
  for (const path of site.files) {
    if (!path.startsWith('assets/wiki-')) {
      continue;
    }
    if (path.endsWith('.css')) {
      problems.push(
        ...references(site.read(path))
          .map((one) => problemOf(site, path, one))
          .filter((problem) => problem !== null)
          .map((problem) => `${path}：${problem}`),
      );
    }
    const code = /^assets\/wiki-search-(.+)\.[0-9a-f]{10}\.json$/.exec(path)?.[1];
    if (code === undefined) {
      continue;
    }
    const home = `wiki/original/${code === 'en' ? '' : `${code}/`}`;
    problems.push(
      ...searchAddresses(JSON.parse(site.read(path)))
        .map((url) => problemOf(site, home, { url, kind: 'link' }))
        .filter((problem) => problem !== null)
        .map((problem) => `${path}：${problem}`),
    );
  }
  return problems;
}

function sizeProblems(site: Site): string[] {
  const problems: string[] = [];
  let total = 0;
  for (const path of site.files) {
    if (!WIKI_FILE.test(path)) {
      continue;
    }
    const { size } = statSync(join(site.directory, path));
    total += size;
    const limit = path.endsWith('.html')
      ? LIMITS.page
      : path.startsWith('fonts/')
        ? LIMITS.font
        : LIMITS.total;
    if (size > limit) {
      problems.push(`${path} 有 ${size} 字节，上限是 ${limit}`);
    }
  }
  if (total > LIMITS.total) {
    problems.push(`wiki 一共 ${total} 字节，上限是 ${LIMITS.total}`);
  }
  return problems;
}

function offlineProblems(site: Site): string[] {
  if (!site.files.has('sw.js')) {
    return [];
  }
  const listed = [...site.read('sw.js').matchAll(/"path":"([^"]+)"/g)].map(
    (match) => match[1] ?? '',
  );
  return listed.filter((path) => WIKI_FILE.test(path)).map((path) => `sw.js 的清单里有 ${path}`);
}

/** directory 是打包产物的目录。返回发现的问题，没有问题时是空的。 */
export function wikiProblems(directory: string): string[] {
  if (!existsSync(directory)) {
    return [`没有 ${directory}`];
  }
  const site = openSite(directory);
  return [
    ...pageProblems(site),
    ...dataProblems(site),
    ...sizeProblems(site),
    ...offlineProblems(site),
  ];
}
