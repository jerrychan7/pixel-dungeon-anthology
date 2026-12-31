// 查打包产物里的 wiki：页面齐不齐，每页的语言、网址、样式表和脚本对不对，链接和锚点指到的东西在不在，
// 有没有用到游戏的文件（图标和那张大图除外）、空文件和没人引用的文件，页面里的每个图块在样式表里有没有规则、
// 规则切的是不是大图里它那张原图的范围内，搜索数据全不全，离线清单里有没有 wiki 的文件，大小有没有超出上限。只读文件，不开
// 浏览器。新写的。

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { type AtlasManifest, parseAtlasManifest } from '../../src/shared/atlas.ts';
import { LANGUAGE_CODES } from '../../src/shared/languages.ts';
import { WIKI_MANIFEST } from '../../src/shared/wiki-path.ts';
import { ASSET_PATH } from '../../src/ui/asset-path.ts';
import { ANCHORS } from '../../src/wiki/core/anchors.ts';
import {
  isPage,
  PAGES,
  pageLanguage,
  pagePath,
  type Route,
  routes,
} from '../../src/wiki/core/pages.ts';
import { SPOILER_CALL } from '../../src/wiki/layout/head-script.ts';
import {
  assembledPage,
  SHELL_CALL,
  SHELL_FILE,
  shellOfPage,
} from '../../src/wiki/layout/shell-file.ts';
import { normalize } from './normalize.ts';

/**
 * 字节数上限。26 种语言各 30 页都齐时，wiki 一共约 24 MB，最大的一页约 82 KB，页面外壳最大约 8.5 KB，
 * 最大的共用文件约 11.5 KB，最大的字体约 35 KB。超出时先看是什么变大了，有理由再改这里。总大小和单页两项
 * 在打包时省结束标签和引号整个失效时也会超。
 */
export const LIMITS = {
  total: 24 * 1024 * 1024,
  page: 88 * 1024,
  /** 页面里 <main> 以外的部分：<head>、两个链接、页脚。语言列表变回每页写全时会超。 */
  shell: 9 * 1024,
  font: 80 * 1024,
  /** 讲地牢画面的那两张图，现在每张约 6 KB。 */
  picture: 20 * 1024,
  /** 每种语言一个的共用文件（页首和页面列表）。 */
  shellFile: 12 * 1024,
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
    /<a\s[^>]*?href="([^"]*)"|<use\s+href="([^"]*)"|<link\s+rel="icon"[^>]*?href="([^"]*)"|<link\s+rel="stylesheet"\s+href="([^"]*)"|\ssrc="([^"]*)"|url\(['"]?(?!data:)([^'")]*)|data-(?:url|home)="([^"]*)"/g,
  );
  return [...found].map(([, link, shape, icon, style, src, image, data]) => {
    if (link !== undefined) return { url: link, kind: 'link' };
    if (shape !== undefined) return { url: shape, kind: 'resource' };
    if (icon !== undefined) return { url: icon, kind: 'icon' };
    return { url: style ?? src ?? image ?? data ?? '', kind: 'resource' };
  });
}

/** 打包后的脚本还要引入的别的脚本。 */
function imports(script: string): Reference[] {
  const found = script.matchAll(/(?:\bfrom|\bimport)\s*\(?\s*["'`]([^"'`]+)["'`]/g);
  return [...found].map(([, url = '']) => ({ url, kind: 'resource' }));
}

/** 一个文件里写着的全部地址。页面按脚本插完页首和页面列表以后的样子查。 */
function referencesIn(site: Site, path: string): Reference[] {
  // 共用文件里是页面的数据，里面的文字不当成引入别的脚本；它写的地址在拼好的页面里查。
  if (SHELL_FILE.test(path)) return [];
  if (path.endsWith('.js')) return imports(site.read(path));
  if (path.endsWith('.html')) return references(site.shown(path));
  return path.endsWith('.css') ? references(site.read(path)) : [];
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
  /** 文件内容；页面里省掉的结束标签和引号已经补齐。 */
  readonly read: (path: string) => string;
  /** 页面在脚本插入页首和页面列表以后的样子。 */
  readonly shown: (path: string) => string;
  /** 产物里的图片坐标表，没有时是 null。 */
  readonly atlas: AtlasManifest | null;
}

// 产物里的坐标表，文件名带哈希。
const MANIFEST = new RegExp(`^${ASSET_PATH}atlas\\.[0-9a-f]{10}\\.json$`);

function readText(directory: string, path: string): string {
  const text = readFileSync(join(directory, path), 'utf8');
  return path.endsWith('.html') ? normalize(text) : text;
}

function openSite(directory: string): Site {
  const files = new Set(
    readdirSync(directory, { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map((entry) => relative(directory, join(entry.parentPath, entry.name)).split(sep).join('/')),
  );
  const cache = new Map<string, string>();
  const read = (path: string): string => {
    const known = cache.get(path) ?? readText(directory, path);
    cache.set(path, known);
    return known;
  };
  const shownCache = new Map<string, string>();
  const shown = (path: string): string => {
    const known =
      shownCache.get(path) ??
      assembledPage(path, read(path), (file) => (files.has(file) ? read(file) : undefined));
    shownCache.set(path, known);
    return known;
  };
  const manifest = [...files].find((path) => MANIFEST.test(path));
  return {
    directory,
    files,
    read,
    shown,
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

// 样式表里和图块有关的规则，写法见 src/wiki/layout/style/sprites.ts：.sprite 这一条写大图的地址、尺寸和
// 换算公式；每张原图一条，写它在大图里左上角的位置和从它上面切的图块；每种图块一条，写在原图里的位置。
const BASE_RULE =
  /^\.sprite\{--s:2;--x:0;--y:0;--w:16;--h:16;width:calc\(var\(--w\)\*var\(--s\)\*1px\)!important;height:calc\(var\(--h\)\*var\(--s\)\*1px\)!important;background-image:url\(([^)]*)\)!important;background-position:calc\(\(var\(--l\) \+ var\(--x\)\)\*var\(--s\)\*-1px\) calc\(\(var\(--t\) \+ var\(--y\)\)\*var\(--s\)\*-1px\)!important;background-size:calc\((\d+)px\*var\(--s\)\) calc\((\d+)px\*var\(--s\)\)!important\}$/;
const SCALE_RULE = /^\.sprite\.x(\d+)\{--s:(\d+)\}$/;
const SHEET_RULE = /^\.a-(\w+)((?:,\.[a-z0-9-]+)+)\{--l:(\d+);--t:(\d+)\}$/;
const SPRITE_RULE = /^\.([a-z][a-z0-9-]*)\{--x:(\d+);--y:(\d+)(?:;--w:(\d+))?(?:;--h:(\d+))?\}$/;

/** 一种图块：切哪张原图、它在大图里左上角的位置、图块在原图里的位置和大小。 */
export interface SpriteRule {
  readonly sheet: string;
  readonly left: number;
  readonly top: number;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

export interface SpriteStyle {
  /** 写着换算公式的那一条里的大图地址和尺寸；没有或写法不对时是 null。 */
  readonly image: { url: string; width: number; height: number } | null;
  readonly scales: ReadonlySet<number>;
  /** 类名 → 图块。只有既写了位置、又归在某张原图下的才在里面。 */
  readonly rules: ReadonlyMap<string, SpriteRule>;
  readonly problems: readonly string[];
}

interface Reading {
  image: SpriteStyle['image'];
  readonly scales: Set<number>;
  /** 类名 → 它归在哪张原图下。 */
  readonly sheets: Map<string, { sheet: string; left: number; top: number }>;
  /** 类名 → 在原图里的位置和大小。 */
  readonly places: Map<string, Pick<SpriteRule, 'x' | 'y' | 'width' | 'height'>>;
  readonly problems: string[];
}

// 样式表里图块的每种规则占一整行，按写法认。
const READERS: readonly (readonly [RegExp, (into: Reading, found: RegExpExecArray) => void])[] = [
  [
    BASE_RULE,
    (into, [, url = '', width, height]) => {
      into.image = { url, width: Number(width), height: Number(height) };
    },
  ],
  [
    SCALE_RULE,
    (into, [, name, value]) => {
      if (name !== value) into.problems.push(`放大 ${name} 倍的规则写的是 ${value} 倍`);
      into.scales.add(Number(name));
    },
  ],
  [
    SHEET_RULE,
    (into, [, stem = '', names = '', left, top]) => {
      for (const name of names.slice(2).split(',.')) {
        if (into.sheets.has(name)) into.problems.push(`图块 ${name} 归在了两张原图下`);
        into.sheets.set(name, { sheet: `${stem}.png`, left: Number(left), top: Number(top) });
      }
    },
  ],
  [
    SPRITE_RULE,
    (into, [, name = '', x, y, width = '16', height = '16']) => {
      if (into.places.has(name)) into.problems.push(`图块 ${name} 有两条规则`);
      const place = { x: Number(x), y: Number(y), width: Number(width), height: Number(height) };
      into.places.set(name, place);
    },
  ],
];

// 读一行，不是图块的规则时返回 false。
function readRule(into: Reading, line: string): boolean {
  return READERS.some(([pattern, take]) => {
    const found = pattern.exec(line);
    if (found !== null) take(into, found);
    return found !== null;
  });
}

// 两种规则合起来才知道一种图块切哪里。
function joinRules({ sheets, places, problems }: Reading): Map<string, SpriteRule> {
  const rules = new Map<string, SpriteRule>();
  for (const name of new Set([...sheets.keys(), ...places.keys()])) {
    const sheet = sheets.get(name);
    const place = places.get(name);
    if (sheet === undefined) problems.push(`图块 ${name} 没有写切哪张原图`);
    else if (place === undefined) problems.push(`图块 ${name} 没有写切哪一块`);
    else rules.set(name, { ...sheet, ...place });
  }
  return rules;
}

/** 图块以外的规则留在 rest 里。 */
function readSpriteStyle(css: string): SpriteStyle & { readonly rest: string } {
  const reading: Reading = {
    image: null,
    scales: new Set([2]),
    sheets: new Map(),
    places: new Map(),
    problems: [],
  };
  const rest = css.split('\n').filter((line) => !readRule(reading, line));
  const rules = joinRules(reading);
  const { image, scales, problems } = reading;
  return { image, scales, rules, problems, rest: rest.join('\n') };
}

/** 样式表里的每个声明和包着它的各层选择器。引号和括号里的分号、花括号不算。 */
function declarations(css: string): { selectors: readonly string[]; text: string }[] {
  const found: { selectors: readonly string[]; text: string }[] = [];
  const selectors: string[] = [];
  let text = '';
  // 引号和括号整段取走，剩下的分号和花括号才是分隔。
  for (const [piece] of css.matchAll(/"[^"]*"|'[^']*'|\([^()]*\)|[{};]|[\s\S]/g)) {
    if (piece === '{') {
      selectors.push(text.trim());
    } else if (piece === ';' || piece === '}') {
      if (text.trim() !== '') found.push({ selectors: [...selectors], text: text.trim() });
      if (piece === '}') selectors.pop();
    } else {
      text += piece;
      continue;
    }
    text = '';
  }
  return found;
}

// 图块的规则以外的声明：不许用 !important 写决定图块画哪一块的那几个属性；也不许设换算用的变量，默认值
// 不写进页面，别的规则改了它们图块就错位，!important 拦不住。.shot 是讲地牢画面的那张图，它用同名的变量。
const GUARDED =
  /^(width|height|inline-size|block-size|background(-image|-position(-[xy])?|-size)?|all)\s*:[\s\S]*!\s*important$/i;
const VARIABLE = /^--[sxywhlt]\s*:/;

function otherRuleProblems(css: string): string[] {
  return declarations(css).flatMap(({ selectors, text }) => {
    const where = `样式表里 ${selectors.at(-1) ?? ''} 的 ${text}`;
    if (GUARDED.test(text)) return [`${where} 会盖掉图块的样子`];
    const shot = selectors.some((selector) => /\.shot(?![\w-])/.test(selector));
    return VARIABLE.test(text) && !shot ? [`${where} 会让图块错位`] : [];
  });
}

/** 样式表里和图块有关的内容。atlas.test.ts 也用它读各图块切哪里。 */
export function spriteStyleOf(css: string): SpriteStyle {
  const { rest, ...style } = readSpriteStyle(css);
  return { ...style, problems: [...style.problems, ...otherRuleProblems(rest)] };
}

// 样式表和大图的坐标表对不对得上。
function styleSheetProblems(atlas: AtlasManifest, path: string, style: SpriteStyle): string[] {
  const problems = [...style.problems];
  const { image } = style;
  if (image === null) {
    problems.push('没有写着图块换算公式的 .sprite 规则');
  } else {
    if (targetOf(path, image.url)?.path !== `${ASSET_PATH}${atlas.image}`) {
      problems.push(`图块的背景是 ${image.url}，不是大图`);
    }
    if (image.width !== atlas.width || image.height !== atlas.height) {
      problems.push(`图块的背景大小 ${image.width}×${image.height} 不是大图的尺寸`);
    }
  }
  for (const [name, rule] of style.rules) {
    const rect = atlas.images[rule.sheet];
    if (rect === undefined) {
      problems.push(`大图里没有 ${rule.sheet}`);
      continue;
    }
    const [left, top, width, height] = rect;
    if (rule.left !== left || rule.top !== top) {
      problems.push(
        `${rule.sheet} 在大图里的位置是 ${left},${top}，样式表写的是 ${rule.left},${rule.top}`,
      );
    }
    if (rule.x + rule.width > width || rule.y + rule.height > height) {
      problems.push(`图块 ${name} 超出了 ${rule.sheet}`);
    }
  }
  return problems.map((problem) => `${path}：${problem}`);
}

// 页面里的图块只写类名。
const SPRITE = /<span\s+class="sprite ([a-z][a-z0-9-]*)(?: x(\d+))?"([^>]*)>/g;

// 一页里的图块。用到的类名记进 used；返回页面里写了几个图块和发现的问题。
function pageSprites(html: string, style: SpriteStyle, used: Set<string>) {
  const problems: string[] = [];
  const found = [...html.matchAll(SPRITE)];
  // 页面里的图块都要认得出来，否则下面的检查漏掉它。
  const written = countOf(html, /class="sprite[ "]/g);
  if (found.length !== written) {
    problems.push(`有 ${written} 个图块，认得出的只有 ${found.length} 个`);
  }
  for (const [, name = '', scale = '2', others = ''] of found) {
    used.add(name);
    if (!style.rules.has(name)) problems.push(`样式表里没有图块 ${name} 的规则`);
    if (!style.scales.has(Number(scale))) problems.push(`样式表里没有放大 ${scale} 倍的规则`);
    if (/\sstyle=|\sclass=/.test(others)) problems.push(`图块 ${name} 另写了 style 或 class`);
  }
  return { written, problems };
}

function spriteProblems(site: Site): string[] {
  const problems: string[] = [];
  const stylePath = [...site.files].find((path) => /^assets\/wiki-style\..*css$/.test(path));
  const style = spriteStyleOf(stylePath === undefined ? '' : site.read(stylePath));
  const used = new Set<string>();
  let total = 0;
  for (const path of site.files) {
    if (path.startsWith('wiki/') && path.endsWith('.html')) {
      const page = pageSprites(site.shown(path), style, used);
      total += page.written;
      problems.push(...page.problems.map((one) => `${path}：${one}`));
    }
  }
  if (total === 0) {
    return problems;
  }
  if (site.atlas === null) {
    return [...problems, '产物里没有图片坐标表'];
  }
  if (stylePath === undefined) {
    return [...problems, '产物里没有样式表'];
  }
  const unused = [...style.rules.keys()].filter((name) => !used.has(name));
  return [
    ...problems,
    ...styleSheetProblems(site.atlas, stylePath, style),
    ...unused.map((name) => `${stylePath}：没有页面用到图块 ${name} 的规则`),
  ];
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

function countOf(html: string, pattern: RegExp): number {
  return [...html.matchAll(pattern)].length;
}

// 能运行的内联脚本只能是插入页首那一行和含剧透页面里的那一行：脚本写进页面里，每页都要重复下载。
function scriptProblems(route: Route, html: string): string[] {
  const problems: string[] = [];
  const inline = [
    ...html.matchAll(
      /<script(?![^>]*\ssrc=)(?![^>]*type="application\/ld\+json")[^>]*>[\s\S]*?<\/script>/g,
    ),
  ].map(([tag]) => tag);
  const allowed = [SHELL_CALL, SPOILER_CALL].map((call) => `<script>${call}</script>`);
  if (inline.some((tag) => !allowed.includes(tag))) {
    problems.push('有别的内联脚本');
  }
  if (allowed.some((tag) => inline.filter((one) => one === tag).length > 1)) {
    problems.push('同一行内联调用写了两次');
  }
  if (route.page === null) {
    return problems;
  }
  if (!inline.includes(allowed[0] ?? '')) {
    problems.push('没有插入页首的那一行调用');
  }
  const shell = shellOfPage(`${route.path}index.html`, html);
  if (shell !== undefined && !shell.startsWith(`assets/wiki-shell-${route.language}.`)) {
    problems.push(`引用的共用文件是 ${shell}，不是本语言的`);
  }
  return problems;
}

function headProblems(route: Route, html: string): string[] {
  const problems: string[] = [];
  const language = /<html lang="([^"]*)"/.exec(html)?.[1];
  if (language !== route.language) {
    problems.push(`页面的语言是 ${language ?? '（没有）'}，地址里是 ${route.language}`);
  }
  const counted = [
    ['样式表', /<link\s+rel="stylesheet"/g, 1],
    // 每页都有 wiki-head.js。别的页面还有共用文件和浏览器脚本；目录页没有页首和搜索。
    ['脚本', /<script\s[^>]*src=/g, route.page === null ? 1 : 3],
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
  problems.push(...scriptProblems(route, html));
  // 和不写这个属性的意思一样，页面列表和语言列表每页几十处，写了只是白占字节。
  if (html.includes('aria-current="false"')) {
    problems.push('写了 aria-current="false"');
  }
  // 装成应用以后 iOS 上没有后退按钮，每页都要能回网站首页。
  const home = '../'.repeat(route.path.split('/').length - 1);
  if (!html.includes(`href="${home}"`)) {
    problems.push('没有回网站首页的链接');
  }
  return problems;
}

// 页面列表要有本语言的每一个分类页。
function pageListProblems(route: Route, shown: string): string[] {
  const path = `${route.path}index.html`;
  const side = /<nav class="side"[\s\S]*?<\/nav>/.exec(shown)?.[0] ?? '';
  const listed = new Set(references(side).map(({ url }) => targetOf(path, url)?.path ?? ''));
  return Object.keys(PAGES)
    .filter(isPage)
    .filter((page) => page !== '' && page !== 'example')
    .map((page) => `${pagePath(page, pageLanguage(page, route.language))}index.html`)
    .filter((target) => !listed.has(target))
    .map((target) => `页面列表里缺 ${target}`);
}

// 首页插不上页首时靠页脚这一份换语言，搜索引擎也靠它走到别的语言。
function homeProblems(route: Route, html: string): string[] {
  if (route.page !== '') {
    return [];
  }
  const footer = /<footer>[\s\S]*?<\/footer>/.exec(html)?.[0] ?? '';
  const found = countOf(footer, /<a\s[^>]*\sdata-language/g);
  return found === LANGUAGE_CODES.length
    ? []
    : [`页脚的语言列表有 ${found} 个链接，应当是 ${LANGUAGE_CODES.length} 个`];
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
      const html = site.read(path);
      const found = [
        ...headProblems(route, html),
        ...homeProblems(route, html),
        ...(route.page === null ? [] : pageListProblems(route, site.shown(path))),
      ];
      problems.push(...found.map((one) => `${path}：${one}`));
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
  // 清单由游戏页里的脚本读，没有 wiki 页面引用它。
  used.add(WIKI_MANIFEST);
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

// 清单里每种语言的搜索数据都要指到产物里的文件。
function manifestProblems(site: Site): string[] {
  if (!site.files.has(WIKI_MANIFEST)) {
    return [`缺 ${WIKI_MANIFEST}`];
  }
  const data: unknown = JSON.parse(site.read(WIKI_MANIFEST));
  const search: unknown =
    typeof data === 'object' && data !== null && 'search' in data ? data.search : null;
  return LANGUAGE_CODES.filter((code) => {
    const path: unknown =
      typeof search === 'object' && search !== null ? Reflect.get(search, code) : null;
    return typeof path !== 'string' || !site.files.has(path);
  }).map((code) => `${WIKI_MANIFEST}：${code} 的搜索数据没有指到文件`);
}

function limitOf(path: string): number {
  if (path.endsWith('.html')) return LIMITS.page;
  if (SHELL_FILE.test(path)) return LIMITS.shellFile;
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
    if (path.startsWith('wiki/') && path.endsWith('.html')) {
      // 大小按磁盘上的原文算。
      const written = readFileSync(join(site.directory, path), 'utf8');
      const shell = size - Buffer.byteLength(/<main[\s>][\s\S]*<\/main>/.exec(written)?.[0] ?? '');
      if (shell > LIMITS.shell) {
        problems.push(`${path} 的 <main> 以外有 ${shell} 字节，上限是 ${LIMITS.shell}`);
      }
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
    ...manifestProblems(site),
    ...sizeProblems(site),
    ...offlineProblems(site),
  ];
}
