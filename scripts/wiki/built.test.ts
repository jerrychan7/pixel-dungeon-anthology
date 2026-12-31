// wikiProblems 在完好的产物上没有问题，弄坏一处就报得出来。产物是照页面清单造的小样本。

import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterAll, beforeAll, describe, expect, test } from 'vitest';
import { LANGUAGE_CODES, type LanguageCode } from '../../src/shared/languages.ts';
import { WIKI_MANIFEST } from '../../src/shared/wiki-path.ts';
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
import { SHELL_TAG, shellDataLine } from '../../src/wiki/layout/shell-file.ts';
import { LIMITS, wikiProblems } from './built.ts';
import { minify } from './minify.ts';

const work = mkdtempSync(join(tmpdir(), 'pd-wiki-built-'));
const good = join(work, 'good');
const ALL = routes(LANGUAGE_CODES);

const STYLE = 'assets/wiki-style.0000000000.css';
const SCRIPT = 'assets/wiki-client-abc.js';
const HEAD = 'assets/wiki-head.0000000000.js';
const FONT = 'fonts/wiki-title-en.0000000000.woff2';
const IMAGE = 'original-assets/atlas-0000000000000000.webp';
const MANIFEST = 'original-assets/atlas.0000000000.json';
// items.png 在大图里从 (100, 200) 起，页面切它第二行第三格，放大两倍。
const ATLAS = {
  image: 'atlas-0000000000000000.webp',
  width: 512,
  height: 512,
  images: { 'items.png': [100, 200, 128, 112], 'rat.png': [0, 0, 100, 100] },
};
// 页面里的标签可能分几行写。
const sprite = `<span\n  class="sprite item-short-sword x1"\n  role="img"\n  aria-label=""\n></span>`;
const SPRITE_STYLE = [
  `.sprite{--s:2;--x:0;--y:0;--w:16;--h:16;width:calc(var(--w)*var(--s)*1px)!important;height:calc(var(--h)*var(--s)*1px)!important;background-image:url(../${IMAGE})!important;background-position:calc((var(--l) + var(--x))*var(--s)*-1px) calc((var(--t) + var(--y))*var(--s)*-1px)!important;background-size:calc(512px*var(--s)) calc(512px*var(--s))!important}`,
  '.sprite.x1{--s:1}',
  '.a-items,.item-short-sword{--l:100;--t:200}',
  '.item-short-sword{--x:32;--y:16}',
  // 画地牢画面的那张图用同名的变量，不算。
  '.screen > .shot {\n--s: 3px;\n}',
  '.shot img{max-width:1px!important}',
].join('\n');
const ICON = 'icons/favicon-32.png';
const SHAPES = 'assets/wiki-icons.0000000000.svg';
const search = (code: LanguageCode): string => `assets/wiki-search-${code}.0000000000.json`;
const shell = (code: LanguageCode): string => `assets/wiki-shell-${code}.0000000000.js`;

/** 一种语言的共用文件：页首里有图标和搜索数据的地址，页面列表里每个分类页一个链接和一个图块。 */
function shellOf(code: LanguageCode): string {
  const links = Object.keys(PAGES)
    .filter(isPage)
    .filter((page) => page !== '' && page !== 'example')
    .map((page) => `<a href="~/${pagePath(page, pageLanguage(page, code))}">${sprite}${page}</a>`);
  return `(() => {\n${shellDataLine({
    lang: code,
    game: 'wiki/original/',
    header: `<header><svg width="18" height="18"><use href="~/${SHAPES}#menu"></use></svg><search data-url="~/${search(code)}"></search><ul class="languages"></ul></header>`,
    side: `<nav class="side">${links.join('')}</nav>`,
    languages: LANGUAGE_CODES.map((one) => [one, one]),
    own: {},
  })}\n})();\n`;
}

function write(site: string, path: string, content: string): void {
  mkdirSync(dirname(join(site, path)), { recursive: true });
  writeFileSync(join(site, path), content);
}

function pageOf(route: Route): string {
  const up = '../'.repeat(route.path.split('/').length - 1);
  const page = route.page === '' ? 'home' : route.page;
  // wiki 首页页脚的语言链接。
  const footer =
    route.page === ''
      ? `<footer>${LANGUAGE_CODES.map((one) => `<a href="${up}${pagePath('', one)}" data-language>${one}</a>`).join('')}</footer>`
      : '';
  return [
    `<html lang="${route.language}" data-page="${page ?? 'directory'}"><head>`,
    // 页面里的标签可能分几行写。
    `<link\n  rel="icon"\n  type="image/png"\n  href="${up}${ICON}"\n/>`,
    `<script src="${up}${HEAD}" data-key="k"></script>`,
    `<link rel="stylesheet" href="${up}${STYLE}" />`,
    route.page === null ? '' : `<script type="module" src="${up}${SCRIPT}"></script>`,
    route.page === null ? '' : `<script src="${up}${shell(route.language)}"></script>`,
    `</head><body><a href="${up}">home</a>`,
    sprite,
    `<script>${SPOILER_CALL}</script>`,
    `<svg width="18" height="18"><use href="${up}${SHAPES}#menu"></use></svg>`,
    route.page === null ? '' : SHELL_TAG,
    footer,
    '</body></html>',
  ].join('\n');
}

beforeAll(() => {
  write(good, 'index.html', 'home');
  write(good, ICON, 'png');
  write(good, 'assets/original-abc.js', 'game');
  for (const route of ALL) {
    write(good, `${route.path}index.html`, pageOf(route));
  }
  write(good, STYLE, `@font-face{src:url(../${FONT})}\n${SPRITE_STYLE}`);
  write(good, SCRIPT, 'console.log(1)');
  write(good, HEAD, 'window.wikiSpoiler = () => {};');
  write(good, SHAPES, '<svg><symbol id="menu"></symbol></svg>');
  write(good, FONT, 'font');
  write(good, IMAGE, 'webp');
  write(good, MANIFEST, JSON.stringify(ATLAS));
  const entries = JSON.stringify(Object.keys(ANCHORS).map((id) => [id, id, './']));
  for (const code of LANGUAGE_CODES) {
    write(good, search(code), entries);
    write(good, shell(code), shellOf(code));
  }
  const files = Object.fromEntries(LANGUAGE_CODES.map((code) => [code, search(code)]));
  write(good, WIKI_MANIFEST, JSON.stringify({ search: files }));
  write(good, 'sw.js', 'serviceWorker(self, {"files":[{"path":"index.html"}]});');
});

afterAll(() => {
  rmSync(work, { recursive: true, force: true });
});

test('完好的产物没有问题', () => {
  expect(wikiProblems(good)).toEqual([]);
});

const JA = 'wiki/original/ja/potions/index.html';

type Damage = (site: string) => void;

const edit =
  (path: string, from: string | RegExp, to: string): Damage =>
  (site) => {
    const file = join(site, path);
    const before = readFileSync(file, 'utf8');
    const after = before.replace(from, to);
    expect(after).not.toBe(before);
    writeFileSync(file, after);
  };
const put =
  (path: string, content: string): Damage =>
  (site) => {
    write(site, path, content);
  };
const drop =
  (path: string): Damage =>
  (site) => {
    rmSync(join(site, path));
  };

const JA_SHELL = shell('ja');
const JA_HOME = 'wiki/original/ja/index.html';

const DAMAGES: readonly (readonly [string, Damage, string])[] = [
  ['删一页', drop(JA), `缺 ${JA}`],
  ['留下 Solid 的编号', edit(JA, '<a href', '<a _hk="00" href'), '留下了 Solid 给浏览器用的 _hk='],
  [
    '留下 Solid 的注释',
    edit(JA, 'home</a>', 'ho<!--!$-->me</a>'),
    '留下了 Solid 给浏览器用的 <!--',
  ],
  ['删字体', drop(FONT), '指到的文件不存在'],
  ['删页首图标', drop(SHAPES), '指到的文件不存在'],
  ['页首图标里没有要的图形', edit(SHAPES, 'id="menu"', 'id="x"'), '指到的锚点不存在'],
  ['删大图', drop(IMAGE), '指到的文件不存在'],
  ['删坐标表', drop(MANIFEST), '产物里没有图片坐标表'],
  ['图块超出原图', edit(STYLE, '--x:32;', '--x:120;'), '图块 item-short-sword 超出了 items.png'],
  [
    '坐标表里原图的位置变了',
    put(MANIFEST, JSON.stringify({ ...ATLAS, images: { 'items.png': [300, 200, 128, 112] } })),
    'items.png 在大图里的位置是 300,200',
  ],
  ['原图的位置写错', edit(STYLE, '--l:100;', '--l:0;'), 'items.png 在大图里的位置是 100,200'],
  ['原图不在大图里', edit(STYLE, '.a-items,', '.a-x,'), '大图里没有 x.png'],
  ['样式表里的大图地址错', edit(STYLE, `url(../${IMAGE})`, `url(../${FONT})`), '不是大图'],
  [
    '背景大小错',
    edit(STYLE, 'calc(512px*var(--s)) calc', 'calc(256px*var(--s)) calc'),
    '不是大图的尺寸',
  ],
  ['换算公式改了', edit(STYLE, '*-1px)!important', '*1px)!important'), '没有写着图块换算公式'],
  ['放大倍数不是那个数', edit(STYLE, '{--s:1}', '{--s:3}'), '放大 1 倍的规则写的是 3 倍'],
  ['没有放大倍数的规则', edit(STYLE, '.sprite.x1{--s:1}', ''), '没有放大 1 倍的规则'],
  ['图块没有规则', edit(STYLE, '.item-short-sword{--x:32;--y:16}', ''), '没有写切哪一块'],
  [
    '页面里的图块样式表里没有',
    edit(JA, 'item-short-sword', 'item-dagger'),
    '样式表里没有图块 item-dagger 的规则',
  ],
  [
    '多出没用到的图块规则',
    edit(
      STYLE,
      '.a-items,.item-short-sword{',
      '.item-mace{--x:0;--y:0}\n.a-items,.item-short-sword,.item-mace{',
    ),
    '没有页面用到图块 item-mace 的规则',
  ],
  ['同一种图块两条规则', edit(STYLE, /$/, '\n.item-short-sword{--x:0;--y:0}'), '有两条规则'],
  [
    '别的规则给宽写了 !important',
    edit(STYLE, /$/, '\n@media print {\n.icon > * {\nwidth: 1px !important;\n}\n}'),
    '会盖掉图块的样子',
  ],
  [
    '别的规则用简写盖背景',
    edit(STYLE, /$/, '\n.a{content:";}";background:none!important}'),
    '会盖掉图块的样子',
  ],
  ['别的规则改了换算用的变量', edit(STYLE, /$/, '\n.body .x {\n--x: 3;\n}'), '会让图块错位'],
  ['图块另写了 style', edit(JA, 'role="img"', 'style="width:1px"'), '另写了 style 或 class'],
  ['图块写法认不出', edit(JA, ' x1"', ' y1"'), '认得出的只有 29 个'],
  ['带了原版图片', put('assets/wiki-items.0000000000.png', 'png'), 'wiki 不应当带原版图片的副本'],
  [
    '带了转了格式的原版图片',
    put('assets/wiki-rat.0000000000.webp', 'webp'),
    'wiki 不应当带原版图片的副本',
  ],
  ['没有清单', drop(WIKI_MANIFEST), `缺 ${WIKI_MANIFEST}`],
  ['清单指错文件', put(WIKI_MANIFEST, '{"search":{}}'), 'ja 的搜索数据没有指到文件'],
  ['删搜索文件', drop(search('ja')), '指到的文件不存在'],
  ['换成另一种语言的页面', edit(JA, 'lang="ja"', 'lang="ko"'), '页面的语言是 ko'],
  ['搜索数据是空的', put(search('ja'), '[]'), '只有 0 项'],
  ['搜索数据只剩几项', put(search('ja'), '[["a","a","./"]]'), '只有 1 项'],
  ['一页没有样式表链接', edit(JA, /<link rel="stylesheet"[^>]*>/, ''), '样式表有 0 个'],
  ['一页没有脚本', edit(JA, /<script type="module"[^>]*><\/script>/, ''), '脚本有 2 个'],
  ['删页首脚本', drop(HEAD), '指到的文件不存在'],
  ['多出内联脚本', edit(JA, '</head>', '<script>go()</script></head>'), '有别的内联脚本'],
  ['那一行调用改了', edit(JA, SPOILER_CALL, `${SPOILER_CALL};x()`), '有别的内联脚本'],
  ['脚本是空文件', put(SCRIPT, ''), '指到的是空文件'],
  ['样式表里的 @font-face 没了', edit(STYLE, /@font-face\{[^}]*\}/, ''), `没有页面用到 ${FONT}`],
  ['大图是 0 字节', put(IMAGE, ''), '指到的是空文件'],
  ['图标的链接坏了', edit(JA, ICON, 'icons/none.png'), '指到的文件不存在'],
  ['图标文件没了', drop(ICON), '指到的文件不存在'],
  ['多出旧的 wiki- 文件', put('assets/wiki-style.1111111111.css', 'a{}'), '没有页面用到'],
  [
    '脚本引入别的文件',
    put(SCRIPT, 'import{a}from"./original-abc.js";a()'),
    '用到了不属于 wiki 的文件',
  ],
  ['锚点不在', edit(JA, '>home</a>', '>home</a><a href="#none">x</a>'), '指到的锚点不存在'],
  [
    '链接的页面不在',
    edit(JA, '>home</a>', '>home</a><a href="../missing/">x</a>'),
    '指到的文件不存在',
  ],
  [
    '从域名根写起的地址',
    edit(JA, '>home</a>', '>home</a><a href="/pixel-dungeon-anthology/">x</a>'),
    '指到了部署根外面',
  ],
  [
    '多写了默认值',
    edit(JA, '<a href', '<a aria-current="false" href'),
    '写了 aria-current="false"',
  ],
  ['没有回首页的链接', edit(JA, /<a href="[^"]*">home<\/a>/, ''), '没有回网站首页的链接'],
  ['页面太大', edit(JA, '</body>', `<main>${'x'.repeat(LIMITS.page)}</main></body>`), `${JA} 有`],
  [
    '页面外壳太大',
    edit(JA, '</body>', `${'x'.repeat(LIMITS.shell)}</body>`),
    `${JA} 的 <main> 以外有`,
  ],
  ['字体太大', put(FONT, 'x'.repeat(LIMITS.font + 1)), `${FONT} 有`],
  ['删共用文件', drop(JA_SHELL), '指到的文件不存在'],
  ['引用了别的语言的共用文件', edit(JA, JA_SHELL, shell('ko')), '不是本语言的'],
  [
    '共用文件里有死链接',
    edit(
      JA_SHELL,
      /<nav class=\\"side\\">/,
      '<nav class=\\"side\\"><a href=\\"~/wiki/none/\\">x</a>',
    ),
    '指到的文件不存在',
  ],
  [
    '页面列表少一页',
    edit(JA_SHELL, 'href=\\"~/wiki/original/ja/potions/\\"', 'href=\\"~/wiki/original/ja/\\"'),
    '页面列表里缺 wiki/original/ja/potions/index.html',
  ],
  ['缺插入页首的调用', edit(JA, SHELL_TAG, ''), '没有插入页首的那一行调用'],
  ['插入页首的调用写了两次', edit(JA, SHELL_TAG, SHELL_TAG + SHELL_TAG), '同一行内联调用写了两次'],
  ['首页缺语言列表', edit(JA_HOME, /<footer>.*<\/footer>/, ''), '页脚的语言列表有 0 个链接'],
  [
    '共用文件太大',
    edit(JA_SHELL, /\n\}\)\(\);/, `\n//${'x'.repeat(LIMITS.shellFile)}\n})();`),
    `${JA_SHELL} 有`,
  ],
  ['进了离线清单', edit('sw.js', '"index.html"', '"wiki/index.html"'), 'sw.js 的清单里有'],
];

test('省掉结束标签和引号的页面照样查得出', () => {
  const site = mkdtempSync(join(work, 'short-'));
  cpSync(good, site, { recursive: true });
  for (const { path } of ALL) {
    const file = join(site, `${path}index.html`);
    writeFileSync(file, minify(readFileSync(file, 'utf8')));
  }
  expect(readFileSync(join(site, JA), 'utf8')).toContain('<html lang=ja data-page=potions>');
  expect(wikiProblems(site)).toEqual([]);
  edit(JA, 'item-short-sword', 'item-dagger')(site);
  expect(wikiProblems(site).join('\n')).toContain('样式表里没有图块 item-dagger 的规则');
});

test('正文再大也不算进外壳', () => {
  const site = mkdtempSync(join(work, 'main-'));
  cpSync(good, site, { recursive: true });
  edit(JA, '</body>', `<main id="main">${'x'.repeat(LIMITS.shell)}</main></body>`)(site);
  expect(wikiProblems(site)).toEqual([]);
});

test('不是原版图片的图可以带，例如界面截图', () => {
  const site = mkdtempSync(join(work, 'screen-'));
  cpSync(good, site, { recursive: true });
  write(site, 'assets/wiki-screen-game.0000000000.webp', 'webp');
  edit(
    JA,
    '>home</a>',
    '>home</a><img src="../../../../assets/wiki-screen-game.0000000000.webp">',
  )(site);
  expect(wikiProblems(site)).toEqual([]);
});

describe('弄坏一处', () => {
  test.each(DAMAGES)('%s', (_name, damage, wanted) => {
    const site = mkdtempSync(join(work, 'bad-'));
    cpSync(good, site, { recursive: true });
    damage(site);
    expect(wikiProblems(site).join('\n')).toContain(wanted);
  });
});
