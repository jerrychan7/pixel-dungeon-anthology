// wikiProblems 在完好的产物上没有问题，弄坏一处就报得出来。产物是照页面清单造的小样本。

import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterAll, beforeAll, describe, expect, test } from 'vitest';
import { LANGUAGE_CODES, type LanguageCode } from '../../src/shared/languages.ts';
import { SITE_URL } from '../../src/shared/project-url.ts';
import { ANCHORS } from '../../src/wiki/core/anchors.ts';
import { type Route, routes } from '../../src/wiki/core/pages.ts';
import { LIMITS, wikiProblems } from './built.ts';

const work = mkdtempSync(join(tmpdir(), 'pd-wiki-built-'));
const good = join(work, 'good');
const ALL = routes(LANGUAGE_CODES);

const STYLE = 'assets/wiki-style.0000000000.css';
const SCRIPT = 'assets/wiki-client-abc.js';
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
const sprite = (up: string): string =>
  `<span\n  class="sprite"\n  data-sheet="items.png"\n  role="img"\n  aria-label=""\n  style="width:32px;height:32px;background-image:url(${up}${IMAGE});background-position:-264px -432px;background-size:1024px 1024px"\n></span>`;
const ICON = 'icons/favicon-32.png';
const search = (code: LanguageCode): string => `assets/wiki-search-${code}.0000000000.json`;

function write(site: string, path: string, content: string): void {
  mkdirSync(dirname(join(site, path)), { recursive: true });
  writeFileSync(join(site, path), content);
}

function pageOf(route: Route): string {
  const up = '../'.repeat(route.path.split('/').length - 1);
  const alternates = ALL.filter((one) => one.page === route.page).flatMap(({ language, path }) => [
    `<link rel="alternate" hreflang="${language}" href="${SITE_URL}${path}" />`,
    ...(language === 'en'
      ? [`<link rel="alternate" hreflang="x-default" href="${SITE_URL}${path}" />`]
      : []),
  ]);
  return [
    `<html lang="${route.language}"><head>`,
    `<link rel="canonical" href="${SITE_URL}${route.path}" />`,
    ...alternates,
    // 页面里的标签可能分几行写。
    `<link\n  rel="icon"\n  type="image/png"\n  href="${up}${ICON}"\n/>`,
    `<link rel="stylesheet" href="${up}${STYLE}" />`,
    route.page === null ? '' : `<script type="module" src="${up}${SCRIPT}"></script>`,
    `</head><body><a href="${up}">home</a>`,
    sprite(up),
    route.page === null ? '' : `<search data-url="${up}${search(route.language)}"></search>`,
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
  write(good, STYLE, `@font-face{src:url(../${FONT})}`);
  write(good, SCRIPT, 'console.log(1)');
  write(good, FONT, 'font');
  write(good, IMAGE, 'webp');
  write(good, MANIFEST, JSON.stringify(ATLAS));
  const entries = JSON.stringify(Object.keys(ANCHORS).map((id) => [id, id, './']));
  for (const code of LANGUAGE_CODES) {
    write(good, search(code), entries);
  }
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

const DAMAGES: readonly (readonly [string, Damage, string])[] = [
  ['删一页', drop(JA), `缺 ${JA}`],
  ['留下 Solid 的编号', edit(JA, '<a href', '<a _hk="00" href'), '留下了 Solid 给浏览器用的 _hk='],
  [
    '留下 Solid 的注释',
    edit(JA, 'home</a>', 'ho<!--!$-->me</a>'),
    '留下了 Solid 给浏览器用的 <!--',
  ],
  ['删字体', drop(FONT), '指到的文件不存在'],
  ['删大图', drop(IMAGE), '指到的文件不存在'],
  ['删坐标表', drop(MANIFEST), '产物里没有图片坐标表'],
  [
    '页面指到别的大图',
    edit(JA, 'atlas-0000000000000000', 'atlas-1111111111111111'),
    '指到的文件不存在',
  ],
  [
    '图块的位置漏了原图在大图里的位置',
    edit(JA, '-264px -432px', '-64px -32px'),
    '图块超出了 items.png',
  ],
  ['图块超出原图', edit(JA, '-264px -432px', '-456px -432px'), '图块超出了 items.png'],
  [
    '坐标表里原图的位置变了',
    put(MANIFEST, JSON.stringify({ ...ATLAS, images: { 'items.png': [300, 200, 128, 112] } })),
    '图块超出了 items.png',
  ],
  ['原图不在大图里', edit(JA, 'data-sheet="items.png"', 'data-sheet="x.png"'), '大图里没有 x.png'],
  ['背景大小错', edit(JA, '1024px 1024px', '128px 112px'), '不是大图的整数倍'],
  ['图块写法认不出', edit(JA, 'width:32px', 'width:2em'), '认得出的只有 0 个'],
  ['带了原版图片', put('assets/wiki-items.0000000000.png', 'png'), 'wiki 不应当带原版图片的副本'],
  [
    '带了转了格式的原版图片',
    put('assets/wiki-rat.0000000000.webp', 'webp'),
    'wiki 不应当带原版图片的副本',
  ],
  ['删搜索文件', drop(search('ja')), '指到的文件不存在'],
  [
    '删掉一页的全部 hreflang',
    edit(JA, /<link rel="alternate"[^>]*>\n/g, ''),
    'hreflang 列的语言和网址不对',
  ],
  [
    'hreflang 指到别的语言',
    edit(
      JA,
      `hreflang="de" href="${SITE_URL}wiki/original/de/`,
      `hreflang="de" href="${SITE_URL}wiki/original/ko/`,
    ),
    'hreflang 列的语言和网址不对',
  ],
  [
    'x-default 指到别的语言',
    edit(
      JA,
      `hreflang="x-default" href="${SITE_URL}wiki/original/`,
      `hreflang="x-default" href="${SITE_URL}wiki/original/ko/`,
    ),
    'hreflang 列的语言和网址不对',
  ],
  ['换成另一种语言的页面', edit(JA, 'lang="ja"', 'lang="ko"'), '页面的语言是 ko'],
  [
    'canonical 错',
    edit(JA, `canonical" href="${SITE_URL}`, 'canonical" href="https://else.test/'),
    'canonical 是',
  ],
  ['搜索数据是空的', put(search('ja'), '[]'), '只有 0 项'],
  ['搜索数据只剩几项', put(search('ja'), '[["a","a","./"]]'), '只有 1 项'],
  ['一页没有样式表链接', edit(JA, /<link rel="stylesheet"[^>]*>/, ''), '样式表有 0 个'],
  ['一页没有脚本', edit(JA, /<script[^>]*><\/script>/, ''), '脚本有 0 个'],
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
  ['没有回首页的链接', edit(JA, /<a href="[^"]*">home<\/a>/, ''), '没有回网站首页的链接'],
  ['字体太大', put(FONT, 'x'.repeat(LIMITS.font + 1)), `${FONT} 有`],
  ['进了离线清单', edit('sw.js', '"index.html"', '"wiki/index.html"'), 'sw.js 的清单里有'],
];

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
