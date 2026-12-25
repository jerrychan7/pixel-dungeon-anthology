// 样式。边框照原版 chrome.png 里提示框那一块的像素颜色画：border-image 只能用整张图，切不出那一块。
// 一个原版像素画成两个 CSS 像素。方向只用逻辑属性，从右往左的语言不另写。

export const BASE_CSS = `
:root {
  color-scheme: dark;
  --page: #151611;
  --fill: #3b3e36;
  --shade: #353831;
  --edge: #62665b;
  --light: #9fa896;
  --text: #ececdf;
  --muted: #c3c7b6;
  --title: #ffff44;
  --link: #ffe58a;
}
* { box-sizing: border-box; }
[hidden] { display: none !important; }
html { -webkit-text-size-adjust: 100%; text-size-adjust: 100%; }
body {
  margin: 0;
  padding: 8px;
  background: var(--page);
  color: var(--text);
  font: 1rem/1.5 system-ui, sans-serif;
  overflow-wrap: anywhere;
}
a { color: var(--link); text-underline-offset: 0.15em; }
:focus-visible { outline: 3px solid #fff; outline-offset: 2px; }
bdi { white-space: nowrap; }
/* 两个百分数连成的范围整个从左往右排，放不下时可以在中间换行。 */
bdi.wraps { white-space: normal; }
ul, ol { padding-inline-start: 1.25rem; }
img { max-width: 100%; }

h1, h2, h3, h4, h5, h6 {
  font-family: var(--title-font, system-ui), system-ui, sans-serif;
  font-weight: normal;
  font-synthesis: none;
  color: var(--title);
  line-height: 1.4;
  hyphens: auto;
  margin-block: 0.5rem;
}
h1, h2, h3, h4, h5, h6 { font-size: calc(var(--title-size, 12px) * 2); }
h2 { border-block-end: 2px solid var(--edge); }
/* 小标题和条目名一样大：原版的字再小一倍认不清。用颜色分开。 */
h3, h4, h5, h6 { color: var(--text); margin-block-start: 1rem; }
h4, h5, h6 { color: var(--muted); }

/* 草稿阶段别的语言页面里夹着英文：每段按它自己的文字决定方向，句号才不会跑到前面。 */
main p, main li, footer p { unicode-bidi: plaintext; }

.frame, main section, .body:not(:has(section)) {
  background: var(--fill);
  border: 2px solid;
  border-color: var(--light) var(--edge) var(--edge) var(--light);
  outline: 2px solid #000;
  box-shadow: inset 0 0 0 2px var(--edge), inset 0 0 0 4px var(--shade);
  padding: 8px 12px;
  margin-block: 0 12px;
}
/* 还没有内容的页面不画空框。 */
.body:not(:has(*)) { display: none; }
main section:target { border-color: var(--title); box-shadow: inset 0 0 0 4px var(--title); }
section, [id] { scroll-margin-block-start: 8px; }
main section { display: flow-root; }
main section > .sprite { float: inline-end; margin-inline-start: 8px; margin-block-end: 4px; }

.sprite {
  display: inline-block;
  flex: none;
  vertical-align: middle;
  background-repeat: no-repeat;
  image-rendering: pixelated;
}

.scroll {
  clear: both;
  max-width: 100%;
  overflow-x: auto;
  margin-block: 0.5rem;
  background:
    linear-gradient(to right, var(--fill) 40%, transparent) left / 3rem 100% no-repeat local,
    linear-gradient(to left, var(--fill) 40%, transparent) right / 3rem 100% no-repeat local,
    linear-gradient(to right, #000a, transparent) left / 0.75rem 100% no-repeat scroll,
    linear-gradient(to left, #000a, transparent) right / 0.75rem 100% no-repeat scroll;
}
/* 汉字只在空格和标点处断行，「每次减伤」这类短句才不会被挤成一两个字一行。 */
table {
  border-collapse: separate;
  border-spacing: 0;
  overflow-wrap: normal;
  word-break: keep-all;
  font-variant-numeric: tabular-nums;
}
/* 操作表是整句话，照常断行，窄屏上不用横着滑。 */
.operations th,
.operations td {
  word-break: normal;
}
th, td {
  text-align: start;
  vertical-align: top;
  padding-block: 0.125rem;
  padding-inline: 0.25rem 0.625rem;
  border-block-end: 1px solid var(--edge);
}
th { color: var(--muted); font-size: 0.875rem; }
td { min-width: 2.5rem; }
/* 第一列是等级、层数或名字：横向滚动时留在原处。 */
tr > :first-child {
  position: sticky;
  inset-inline-start: 0;
  background: var(--fill);
  border-inline-end: 1px solid var(--edge);
}

/* 一页开头的总表（components/Overview.tsx）。它列了全部条目，页首目录不再显示。 */
main:has(.overview) > .contents { display: none; }
.overview table { width: 100%; }
/* 窄屏时表伸进外框的内边距里一点，多出放名字的宽度。 */
.overview .scroll { margin-inline: -8px; }
.overview caption { text-align: start; color: var(--muted); padding-block: 0.25rem; }
.overview th, .overview td { padding-inline: 0.125rem 0.1875rem; vertical-align: middle; }
/* 表头在窄屏上分几行写，单词放不下时才从中间断开，320 像素宽时整张表不用横向滚动。 */
.overview thead th { font-size: 0.6875rem; word-break: normal; overflow-wrap: break-word; hyphens: auto; text-wrap: balance; vertical-align: bottom; }
.overview td { min-width: 0; font-size: 0.8125rem; }
.overview tbody th { min-width: 4.75em; font-size: 0.875rem; font-weight: normal; hyphens: auto; }
.overview tbody th a { display: flex; flex-direction: column; align-items: flex-start; }
.overview small { display: block; color: var(--muted); font-size: 0.75rem; }
.overview tbody + tbody tr:first-child > * { border-block-start: 2px solid var(--light); }
.overview th[scope='rowgroup'] { min-width: 0; color: var(--muted); }
/* 箭头和它后面的数在 360 像素宽起不分两行；更窄时放不下，允许分开。 */
@media (min-width: 22.5rem) {
  .overview bdi.arrow { white-space: nowrap; }
}
/* 回到顶部的按钮固定在角上，会盖住最后一列。360 像素宽起让出一点位置；更窄时放不下。 */
@media (min-width: 22.5rem) and (max-width: 39.99rem) {
  .overview tr > :nth-child(5) { padding-inline-end: 22px; }
}
.overview .wide { display: none; }
@media (min-width: 40rem) {
  .overview .wide { display: table-cell; }
  .overview tbody th a { flex-direction: row; align-items: center; gap: 6px; }
}

.skip { position: absolute; inset-block-start: -10rem; }
.skip:focus { position: static; display: inline-block; margin-block-end: 8px; }
.hidden-text {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

header { display: flex; flex-wrap: wrap; align-items: center; gap: 0 12px; }
header > a, summary { padding-block: 0.5rem; }
header > a { display: inline-block; }
header .brand { flex: 1 1 8rem; color: var(--title); }
summary { cursor: pointer; color: var(--link); }
header summary { display: inline-block; }
header summary svg { vertical-align: -0.2em; margin-inline-end: 0.3em; }
.pages-menu summary::before { content: '≡ '; }
details.menu[open] { flex-basis: 100%; }
.side ul, .pages-menu ul, .contents ul, .languages, .results, .tiles {
  list-style: none;
  margin: 0;
  padding: 0;
}
.side ul, .pages-menu ul, .contents ul, .languages { columns: 9.5rem; column-gap: 12px; }
.side li, .pages-menu li, .contents li, .languages li { break-inside: avoid; }
.side a, .pages-menu a, .contents a, .languages a { display: block; padding-block: 0.375rem; }
.rules > summary { padding-block: 0.25rem; }
.contents li[data-level='3'] { padding-inline-start: 1rem; }
.contents li[data-level='4'] { padding-inline-start: 2rem; }
.contents li[data-level='5'], .contents li[data-level='6'] { padding-inline-start: 3rem; }
[aria-current='page'] { color: var(--title); font-weight: bold; text-decoration: none; }

search { position: relative; flex: 1 1 100%; margin-block: 4px; }
search input {
  width: 100%;
  font: inherit;
  padding: 0.4rem 0.6rem;
  color: var(--text);
  background: var(--page);
  border: 2px solid var(--light);
}
search input::placeholder { color: var(--muted); opacity: 1; }
.panel {
  position: absolute;
  inset-block-start: 100%;
  inset-inline: 0;
  z-index: 3;
  max-height: 55vh;
  overflow-y: auto;
  overscroll-behavior: contain;
}
.panel[data-closed] { visibility: hidden; }
.panel p { margin: 0; color: var(--muted); font-size: 0.875rem; }
.panel p:not(:empty), .results:not(:empty) {
  background: var(--fill);
  border-inline: 2px solid var(--light);
  padding-inline: 8px;
}
.panel p:not(:empty) { border-block-start: 2px solid var(--light); }
.results:not(:empty) { border-block-end: 2px solid var(--light); }
.results li + li { border-block-start: 1px solid var(--edge); }
.results a { display: block; padding-block: 0.5rem; text-decoration: none; }
.results b { display: block; }
.results small { display: inline-block; color: var(--muted); margin-inline-end: 0.75em; }

.side { display: none; }
footer { color: var(--muted); font-size: 0.875rem; padding-block-end: 3.5rem; }
footer a { display: inline-block; padding-block: 0.5rem; margin-inline-end: 1rem; }
.top {
  position: fixed;
  inset-block-end: 8px;
  inset-inline-end: 8px;
  /* 字号放大时不跟着变大，免得盖住正文。 */
  width: min(2.75rem, 48px);
  height: min(2.75rem, 48px);
  z-index: 2;
  display: grid;
  place-content: center;
  background: var(--fill);
  border: 2px solid var(--light);
  outline: 2px solid #000;
  text-decoration: none;
  font-size: min(1.25rem, 22px);
}

.tiles { display: grid; grid-template-columns: repeat(auto-fill, minmax(7.5rem, 1fr)); gap: 8px; }
.tiles li {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 4px;
  padding: 10px 4px;
  background: var(--shade);
  border: 2px solid var(--edge);
  hyphens: auto;
}
.tiles li:hover { border-color: var(--light); }
.tiles li:focus-within { outline: 3px solid #fff; }
.tiles .icon { display: grid; place-content: center; min-height: 32px; }
.tiles a::after { content: ''; position: absolute; inset: 0; }
.tiles a:focus-visible { outline: none; }
.tiles small { color: var(--muted); }

/* 讲界面的几页。图按整数倍放大；编号方块的位置是图里的坐标。 */
.screen { display: flex; flex-direction: column; gap: 8px; }
.screen > ol { margin: 0; }
.shot {
  --s: 2px;
  position: relative;
  flex: none;
  align-self: center;
  width: calc(var(--w) * var(--s));
  padding-block: calc(var(--strip) * var(--s));
}
.shot img {
  display: block;
  width: 100%;
  height: calc(var(--h) * var(--s));
  image-rendering: pixelated;
}
.shot span {
  position: absolute;
  left: calc(var(--x) * var(--s));
  top: calc((var(--strip) + var(--y)) * var(--s));
  width: calc(var(--badge) * var(--s));
  height: calc(var(--badge) * var(--s));
  translate: -50% -50%;
  display: grid;
  place-content: center;
  background: #000;
  border: 1px solid var(--title);
  color: var(--title);
  font: bold calc(var(--badge) * var(--s) * 0.65) / 1 system-ui, sans-serif;
}
.mark { display: inline-block; vertical-align: middle; margin-inline-end: 0.4em; }
li:target { outline: 2px solid var(--title); }
.swatch, .swatch-health, .swatch-searched { width: 1em; height: 1em; border: 1px solid #000; }
.swatch-health { height: 0.4em; background: linear-gradient(to right, #00ee00 60%, #cc0000 60%); }
.swatch-searched { background: #55aaff; }
.samples { list-style: none; padding: 0; }
.said { display: inline-block; background: #000; padding-inline: 0.4em; }
.slot-example {
  position: relative;
  display: grid;
  place-content: center;
  width: 8rem;
  height: 8rem;
  margin-inline: auto;
  background: var(--edge);
  border: 2px solid #000;
}
.slot-example b {
  position: absolute;
  width: 1.5rem;
  text-align: center;
  background: #000;
  color: var(--title);
}
.slot-example b:nth-of-type(1) { inset-block-start: 0; inset-inline-start: 0; }
.slot-example b:nth-of-type(2) { inset-block-start: 0; inset-inline-end: 0; }
.slot-example b:nth-of-type(3) { inset-block-end: 0; inset-inline-end: 0; }
.slot-example b:nth-of-type(4) { inset-block-end: 0; inset-inline-start: 0; }
dt { color: var(--title); }
dd { margin-block-end: 0.4rem; }
@media (min-width: 62rem) {
  .screen { flex-direction: row; align-items: flex-start; }
  .screen > .shot { position: sticky; inset-block-start: 8px; align-self: flex-start; }
}
/* 三倍的图高过七百像素，窗口矮时仍用两倍，停住以后才看得全。 */
@media (min-width: 62rem) and (min-height: 52rem) {
  .screen > .shot { --s: 3px; }
}

.directory { max-width: 32rem; margin-inline: auto; }
.directory .tiles { grid-template-columns: 1fr; margin-block-end: 12px; }

@media (min-width: 62rem) {
  .layout {
    display: grid;
    grid-template-columns: 14rem minmax(0, 48rem);
    justify-content: center;
    align-items: start;
    column-gap: 16px;
  }
  .layout > header, .layout > footer { grid-column: 1 / -1; }
  main { min-width: 0; }
  .side {
    display: block;
    position: sticky;
    inset-block-start: 8px;
    max-height: calc(100vh - 16px);
    overflow-y: auto;
  }
  .side ul { columns: 1; }
  .pages-menu { display: none; }
  header .brand { flex: 1 1 auto; }
  search { flex: 0 1 20rem; }
}

@media print {
  :root {
    color-scheme: light;
    --page: #fff;
    --fill: #fff;
    --shade: #fff;
    --edge: #999;
    --light: #999;
    --text: #000;
    --muted: #222;
    --title: #000;
    --link: #000;
  }
  header, .side, .top, .skip, .contents { display: none; }
  .layout { display: block; }
  .frame, main section, .body:not(:has(section)) { border-color: var(--edge); outline: 0; box-shadow: none; }
  .scroll { overflow: visible; background: none; }
  tr > :first-child { position: static; }
}
`;
