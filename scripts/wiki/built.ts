// 查打包产物里的 wiki：页面齐不齐，每页的语言、网址、样式表和脚本对不对，链接和锚点指到的东西在不在，
// 有没有用到游戏的文件（图标和那张大图除外）、空文件和没人引用的文件，页面里的每个图块是不是从大图里它
// 那张原图的范围内切的，搜索数据全不全，离线清单里有没有 wiki 的文件，大小有没有超出上限。只读文件，不开
// 浏览器。新写的。

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { type AtlasManifest, parseAtlasManifest } from '../../src/shared/atlas.ts';
import { LANGUAGE_CODES } from '../../src/shared/languages.ts';
import { SITE_URL } from '../../src/shared/project-url.ts';
import { ASSET_PATH } from '../../src/ui/asset-path.ts';
import { ANCHORS } from '../../src/wiki/core/anchors.ts';
import { type Route, routes } from '../../src/wiki/core/pages.ts';

/**
 * 字节数上限。现在 wiki 一共约 22 MB，最大的一页约 90 KB，最大的字体约 35 KB。超出时先看是什么变大了，
 * 有理由再改这里。
 */
export const LIMITS = {
  total: 40 * 1024 * 1024,
  page: 200 * 1024,
  font: 80 * 1024,
  /** 讲地牢画面的那两张图，现在每张约 6 KB。 */
  picture: 20 * 1024,
} as const;

/** wiki 自己的文件（从部署根起）。 */
export const WIKI_FILE = /^(wiki\/|(assets|fonts)\/wiki-)/;

// 只用来解析相对地址。子路径放在里面，写成 / 开头的地址或向上走出部署根的地址就解析到别处去了。
const ROOT = 'http://built.invalid/sub/';

interface Reference {
  readonly url: string;
  /** 页面要取来才能显示的文件、网站的图标，和读者点了才去的链接。 */
  readonly kind: 'resource' | 'icon' | 'link';
}

// 直接写在样式表里的图（data: 网址）不是引用。
function references(html: string): Reference[] {
  const found = html.matchAll(
    /<a\s[^>]*?href="([^"]*)"|<link\s+rel="icon"[^>]*?href="([^"]*)"|<link\s+rel="stylesheet"\s+href="([^"]*)"|\ssrc="([^"]*)"|url\(['"]?(?!data:)([^'")]*)|data-(?:url|home)="([^"]*)"/g,
  );
  return [...found].map(([, link, icon, style, src, image, data]) => {
    if (link !== undefined) return { url: link, kind: 'link' };
    if (icon !== undefined) return { url: icon, kind: 'icon' };
    return { url: style ?? src ?? image ?? data ?? '', kind: 'resource' };
  });
}

/** 打包后的脚本还要引入的别的脚本。 */
function imports(script: string): Reference[] {
  const found = script.matchAll(/(?:\bfrom|\bimport)\s*\(?\s*["'`]([^"'`]+)["'`]/g);
  return [...found].map(([, url = '']) => ({ url, kind: 'resource' }));
}

/** 一个文件里写着的全部地址。 */
function referencesIn(site: Site, path: string): Reference[] {
  if (path.endsWith('.js')) return imports(site.read(path));
  return path.endsWith('.html') || path.endsWith('.css') ? references(site.read(path)) : [];
}

function idsOf(html: string): Set<string> {
  return new Set([...html.matchAll(/ id="([^"]+)"/g)].map((match) => match[1] ?? ''));
}

/** from 里写的 url 指到部署根下的哪个文件；指到部署根外面时返回 null。 */
function targetOf(from: string, url: string): { path: string; hash: string } | null {
  const target = new URL(url, ROOT + from);
  if (!target.href.startsWith(ROOT)) {
    return null;
  }
  const path = decodeURIComponent(target.href.slice(ROOT.length).replace(/[?#].*$/, ''));
  return {
    path: path === '' || path.endsWith('/') ? `${path}index.html` : path,
    hash: target.hash.slice(1),
  };
}

interface Site {
  readonly directory: string;
  /** 从部署根起的全部文件。 */
  readonly files: ReadonlySet<string>;
  readonly read: (path: string) => string;
  /** 产物里的图片坐标表，没有时是 null。 */
  readonly atlas: AtlasManifest | null;
}

// 产物里的坐标表，文件名带哈希。
const MANIFEST = new RegExp(`^${ASSET_PATH}atlas\\.[0-9a-f]{10}\\.json$`);

function openSite(directory: string): Site {
  const files = new Set(
    readdirSync(directory, { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map((entry) => relative(directory, join(entry.parentPath, entry.name)).split(sep).join('/')),
  );
  const cache = new Map<string, string>();
  const read = (path: string): string => {
    const known = cache.get(path) ?? readFileSync(join(directory, path), 'utf8');
    cache.set(path, known);
    return known;
  };
  const manifest = [...files].find((path) => MANIFEST.test(path));
  return {
    directory,
    files,
    read,
    atlas: manifest === undefined ? null : parseAtlasManifest(JSON.parse(read(manifest))),
  };
}

/** 一处引用有什么问题，没有问题时返回 null。from 是引用它的文件。 */
function problemOf(site: Site, from: string, { url, kind }: Reference): string | null {
  if (/^https?:\/\//.test(url)) {
    return kind === 'link' ? null : `要从别的网站取 ${url}`;
  }
  const target = targetOf(from, url);
  if (target === null) {
    return `${url} 指到了部署根外面`;
  }
  const { path, hash } = target;
  if (!site.files.has(path)) {
    return `${url} 指到的文件不存在`;
  }
  if (statSync(join(site.directory, path)).size === 0) {
    return `${url} 指到的是空文件`;
  }
  const image = site.atlas === null ? null : `${ASSET_PATH}${site.atlas.image}`;
  if (kind === 'resource' && path !== image && !WIKI_FILE.test(path)) {
    return `${url} 用到了不属于 wiki 的文件`;
  }
  if (kind === 'icon' && !path.startsWith('icons/')) {
    return `图标指到了 ${url}`;
  }
  // 网站首页不归 wiki 生成，它的锚点不查。
  if (hash !== '' && WIKI_FILE.test(path) && !idsOf(site.read(path)).has(hash)) {
    return `${url} 指到的锚点不存在`;
  }
  return null;
}

// 页面里的图块：切的是哪张原图、大小、大图的地址、背景位置和背景大小。
const SPRITE =
  /<span\s+class="sprite"\s+data-sheet="([^"]*)"[^>]*?style="width:(\d+)px;height:(\d+)px;background-image:url\(([^)]*)\);background-position:-(\d+)px -(\d+)px;background-size:(\d+)px (\d+)px"/g;

/** 一个图块有什么问题，没有问题时返回 null。 */
function spriteProblem(
  atlas: AtlasManifest,
  from: string,
  [, sheet = '', width, height, url = '', x, y, fullWidth, fullHeight]: RegExpExecArray,
): string | null {
  const path = targetOf(from, url)?.path;
  if (path !== `${ASSET_PATH}${atlas.image}`) {
    return `图块的背景是 ${url}，不是大图`;
  }
  const scale = Number(fullWidth) / atlas.width;
  if (!Number.isInteger(scale) || scale < 1 || Number(fullHeight) !== atlas.height * scale) {
    return `图块的背景大小 ${fullWidth}×${fullHeight} 不是大图的整数倍`;
  }
  const rect = atlas.images[sheet];
  if (rect === undefined) {
    return `大图里没有 ${sheet}`;
  }
  const [left, top, sheetWidth, sheetHeight] = rect;
  const [cellX, cellY] = [Number(x) / scale - left, Number(y) / scale - top];
  const inside =
    [cellX, cellY].every((value) => Number.isInteger(value) && value >= 0) &&
    cellX + Number(width) / scale <= sheetWidth &&
    cellY + Number(height) / scale <= sheetHeight;
  return inside ? null : `图块超出了 ${sheet}：背景位置 -${x}px -${y}px，大小 ${width}×${height}`;
}

function spriteProblems(site: Site): string[] {
  const problems: string[] = [];
  for (const path of site.files) {
    if (!path.startsWith('wiki/') || !path.endsWith('.html')) {
      continue;
    }
    const html = site.read(path);
    const found = [...html.matchAll(SPRITE)];
    // 页面里的图块都要认得出来，否则下面的检查漏掉它。
    const written = countOf(html, /class="sprite"/g);
    if (found.length !== written) {
      problems.push(`${path}：有 ${written} 个图块，认得出的只有 ${found.length} 个`);
    }
    const { atlas } = site;
    if (atlas === null) {
      if (written > 0) problems.push(`${path}：产物里没有图片坐标表`);
      continue;
    }
    problems.push(
      ...found
        .map((match) => spriteProblem(atlas, path, match))
        .filter((problem) => problem !== null)
        .map((problem) => `${path}：${problem}`),
    );
  }
  return problems;
}

// 原版图片不另带一份，页面里从大图上切。不是原版图片的图（例如界面截图 assets/wiki-screen-*.webp）可以带。
function imageProblems(site: Site): string[] {
  // 坐标表里的键是原图的文件名。
  const originals = new Set(
    Object.keys(site.atlas?.images ?? {}).map((name) => name.replace(/\.png$/, '')),
  );
  return [...site.files]
    .filter((path) => {
      const name = /^assets\/wiki-([^/]+?)(\.[0-9a-f]{10})?\.(png|webp|gif|jpe?g)$/.exec(path)?.[1];
      return name !== undefined && originals.has(name);
    })
    .map((path) => `wiki 不应当带原版图片的副本 ${path}`);
}

// 一页应当列出的各语言网址：有这一页的每种语言，加上指英文页的 x-default。每项是「语言 网址」。
function alternatesOf(route: Route): string[] {
  const same = routes(LANGUAGE_CODES).filter((one) => one.page === route.page);
  return same
    .flatMap(({ language, path }) => [
      `${language} ${SITE_URL}${path}`,
      ...(language === 'en' ? [`x-default ${SITE_URL}${path}`] : []),
    ])
    .toSorted();
}

function countOf(html: string, pattern: RegExp): number {
  return [...html.matchAll(pattern)].length;
}

function headProblems(route: Route, html: string): string[] {
  const problems: string[] = [];
  const language = /<html lang="([^"]*)"/.exec(html)?.[1];
  if (language !== route.language) {
    problems.push(`页面的语言是 ${language ?? '（没有）'}，地址里是 ${route.language}`);
  }
  const canonical = /<link\s+rel="canonical"\s+href="([^"]*)"/.exec(html)?.[1];
  if (canonical !== SITE_URL + route.path) {
    problems.push(`canonical 是 ${canonical ?? '（没有）'}`);
  }
  const listed = [
    ...html.matchAll(/<link\s+rel="alternate"\s+hreflang="([^"]+)"\s+href="([^"]*)"/g),
  ]
    .map(([, code, url]) => `${code} ${url}`)
    .toSorted();
  if (listed.join('\n') !== alternatesOf(route).join('\n')) {
    problems.push('hreflang 列的语言和网址不对');
  }
  const counted = [
    ['样式表', /<link\s+rel="stylesheet"/g, 1],
    // 目录页没有搜索，不带脚本。
    ['脚本', /<script\s[^>]*src=/g, route.page === null ? 0 : 1],
    ['图标', /<link\s+rel="icon"/g, 1],
  ] as const;
  for (const [name, pattern, wanted] of counted) {
    const found = countOf(html, pattern);
    if (found !== wanted) {
      problems.push(`${name}有 ${found} 个，应当是 ${wanted} 个`);
    }
  }
  // 页面是用 Solid 的组件生成的，但读者的浏览器里不运行它，不能留下它给浏览器用的编号、注释和脚本。
  const left = /\s_hk=|<!--|_\$HY/.exec(html);
  if (left !== null) {
    problems.push(`留下了 Solid 给浏览器用的 ${left[0].trim()}`);
  }
  // 装成应用以后 iOS 上没有后退按钮，每页都要能回网站首页。
  const home = '../'.repeat(route.path.split('/').length - 1);
  if (!html.includes(`href="${home}"`)) {
    problems.push('没有回网站首页的链接');
  }
  return problems;
}

function pageProblems(site: Site): string[] {
  const expected = new Map(
    routes(LANGUAGE_CODES).map((route) => [`${route.path}index.html`, route]),
  );
  const problems = [...expected.keys()]
    .filter((path) => !site.files.has(path))
    .map((path) => `缺 ${path}`);
  for (const path of site.files) {
    const route = expected.get(path);
    if (route !== undefined) {
      problems.push(...headProblems(route, site.read(path)).map((one) => `${path}：${one}`));
    } else if (path.startsWith('wiki/')) {
      problems.push(`多出了 ${path}`);
    }
  }
  return problems;
}

// 页面、样式表、脚本里写的地址都要指得到；wiki 的样式表、脚本、图片、字体和搜索数据都要有人引用。
function referenceProblems(site: Site): string[] {
  const problems: string[] = [];
  const used = new Set<string>();
  for (const from of site.files) {
    if (!WIKI_FILE.test(from)) {
      continue;
    }
    for (const reference of referencesIn(site, from)) {
      const problem = problemOf(site, from, reference);
      if (problem !== null) {
        problems.push(`${from}：${problem}`);
      }
      used.add(targetOf(from, reference.url)?.path ?? '');
    }
  }
  for (const path of site.files) {
    if (WIKI_FILE.test(path) && !path.startsWith('wiki/') && !used.has(path)) {
      problems.push(`没有页面用到 ${path}`);
    }
  }
  return problems;
}

// 搜索数据的每一项是 [名字, 英文名, 地址]，有别的叫法时后面再有一个数组，见 src/wiki/core/search-data.ts。
function searchAddresses(data: unknown): string[] {
  const entries: unknown[] = Array.isArray(data) ? data : [];
  return entries.map((entry) => (Array.isArray(entry) ? String(entry[2]) : ''));
}

// 各语言搜索数据里的地址，相对那种语言的 wiki 首页。
function searchProblems(site: Site): string[] {
  const problems: string[] = [];
  // 搜索数据里除了小节标题，至少有全部条目。
  const entries = Object.keys(ANCHORS).length;
  for (const path of site.files) {
    const code = /^assets\/wiki-search-(.+)\.[0-9a-f]{10}\.json$/.exec(path)?.[1];
    if (code === undefined) {
      continue;
    }
    const home = `wiki/original/${code === 'en' ? '' : `${code}/`}`;
    const addresses = searchAddresses(JSON.parse(site.read(path)));
    if (addresses.length < entries) {
      problems.push(`${path}：只有 ${addresses.length} 项，条目有 ${entries} 个`);
    }
    problems.push(
      ...addresses
        .map((url) => problemOf(site, home, { url, kind: 'link' }))
        .filter((problem) => problem !== null)
        .map((problem) => `${path}：${problem}`),
    );
  }
  return problems;
}

function limitOf(path: string): number {
  if (path.endsWith('.html')) return LIMITS.page;
  if (path.startsWith('fonts/')) return LIMITS.font;
  return path.startsWith('assets/wiki-screen-') ? LIMITS.picture : LIMITS.total;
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
    const limit = limitOf(path);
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
    ...referenceProblems(site),
    ...spriteProblems(site),
    ...imageProblems(site),
    ...searchProblems(site),
    ...sizeProblems(site),
    ...offlineProblems(site),
  ];
}
