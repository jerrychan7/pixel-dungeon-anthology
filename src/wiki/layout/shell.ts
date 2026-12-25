// 页面外壳。除了搜索，页面上的东西没有脚本也能用。

import { ENGLISH_LANGUAGE_WORD, LANGUAGES, type LanguageCode } from '@shared/languages';
import { SOURCE_URL } from '@shared/project-url';
import { common, type CommonKey } from '../core/draft';
import { draftText } from '../core/draft-format';
import { html, type Html, trustedHtml } from '../core/html';
import { pageLanguage } from '../core/pages';
import type { ShellInput } from '../core/shell';
import { draft } from './draft';
import { headingFontCss } from './fonts';
import { spoilerBlock, spoilerHead } from './spoiler';
import { BASE_CSS } from './style';

/**
 * 样式表里用到的原版图片（assets/original/pixel-dungeon/ 下的文件名，例如 'chrome.png'）。
 * 列在这里的会复制到 assets/wiki-<名字>，样式表里写 url(wiki-<名字>)。
 */
export const STYLE_IMAGES: readonly string[] = [];

export function stylesheet(): string {
  return `${headingFontCss()}\n${BASE_CSS}`;
}

const GLOBE = trustedHtml(
  '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" aria-hidden="true">' +
    '<circle cx="9" cy="9" r="7.5"/><ellipse cx="9" cy="9" rx="3.5" ry="7.5"/><path d="M1.5 9h15"/></svg>',
);

function document(language: LanguageCode, head: Html, body: Html): string {
  return String(
    html`${trustedHtml('<!doctype html>')}
      <html lang="${language}" dir="${LANGUAGES[language].direction}">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <meta name="theme-color" content="#151611" />
          ${head}
        </head>
        <body>
          ${body}
        </body>
      </html> `,
  );
}

// 看不懂当前语言的读者靠英文的「语言」认出这个按钮；页面上的词已经是它时不再念一遍。
function englishWord(shown: string): Html | false {
  return shown !== ENGLISH_LANGUAGE_WORD && html` <span lang="en">${ENGLISH_LANGUAGE_WORD}</span>`;
}

function languageLinks(languages: ShellInput['languages']): Html {
  return html`<ul class="languages">
    ${languages.map(
      ({ language, url, current }) =>
        html`<li>
          <a
            href="${url}"
            lang="${language}"
            hreflang="${language}"
            data-language
            aria-current="${current ? 'page' : 'false'}"
            >${LANGUAGES[language].name}</a
          >
        </li>`,
    )}
  </ul>`;
}

function pageList(input: ShellInput): Html {
  const tag = draftText(draft.spoilerTag, input.language);
  return html`<ul>
    ${input.pages.map((one) => {
      // 这一页没有当前语言时，标题是退回的那种语言。
      const shown = pageLanguage(one.page, input.language);
      return html`<li>
        <a href="${one.url}" lang="${shown}" aria-current="${one.current ? 'page' : 'false'}"
          >${one.title}${one.spoiler && html` <small class="spoiler-tag">${tag}</small>`}</a
        >
      </li>`;
    })}
  </ul>`;
}

// 不写图标的话浏览器去取域名根下的 favicon.ico。图标是网站的，不归 wiki。
function icon(siteHomeUrl: string): Html {
  return html`<link
    rel="icon"
    type="image/png"
    sizes="32x32"
    href="${siteHomeUrl}icons/favicon-32.png"
  />`;
}

function alternateLinks(alternates: ShellInput['alternates']): Html {
  return html`${alternates.map(
    (one) => html`<link rel="alternate" hreflang="${one.language}" href="${one.url}" />`,
  )}
  ${alternates
    .filter((one) => one.language === 'en')
    .map((one) => html`<link rel="alternate" hreflang="x-default" href="${one.url}" />`)}`;
}

// 数和紧跟着的单位不分两行：数后面、词前面的那个空格换成不断行的。填进句子里的数有的套着
// <bdi>（range、percent、ltr），有的就是文字。标签里的空格不换，否则 `<h2 id>` 这样的标签会坏掉。
export function keepUnits(body: Html): Html {
  return trustedHtml(
    String(body).replaceAll(/(\d(?:<\/bdi>)?) (?![^<>]*>)(?=\p{L})/gu, '$1&nbsp;'),
  );
}

// 正文里不属于任何条目的部分（例如一页开头的总则）各自框起来，和条目一样有底色。整页没有条目时
// 由样式给整个正文加框。
export function frameLooseText(body: string): string {
  const parts: { text: string; section: boolean }[] = [];
  let depth = 0;
  let from = 0;
  for (const tag of body.matchAll(/<section\b|<\/section>/g)) {
    const opening = tag[0] !== '</section>';
    if (opening && depth === 0) {
      parts.push({ text: body.slice(from, tag.index), section: false });
      from = tag.index;
    }
    depth += opening ? 1 : -1;
    if (depth === 0) {
      const end = tag.index + tag[0].length;
      parts.push({ text: body.slice(from, end), section: true });
      from = end;
    }
  }
  if (parts.length === 0) {
    return body;
  }
  parts.push({ text: body.slice(from), section: false });
  return parts
    .map(({ text, section }) =>
      section || text.trim() === '' ? text : `<div class="frame">${text}</div>`,
    )
    .join('');
}

// 页首目录：条目和小标题，小标题缩进。超过 12 项时先收起来，免得第一屏全是目录。
function contents(input: ShellInput, label: string): Html | false {
  const { length } = input.contents;
  return (
    length > 1 &&
    html`<nav class="contents frame" aria-label="${label}">
      <details${trustedHtml(length <= 12 ? ' open' : '')}>
        <summary><span dir="auto">${label}</span> (<bdi>${length}</bdi>)</summary>
        <ul>
          ${input.contents.map(
            (one) =>
              html`<li data-level="${one.level}"><a href="#${one.anchor}">${one.title}</a></li>`,
          )}
        </ul>
      </details>
    </nav>`
  );
}

export function renderPage(input: ShellInput): string {
  const { language } = input;
  const label = (key: CommonKey): string => draftText(common[key], language);
  const own = (key: keyof typeof draft): string => draftText(draft[key], language);
  const siteName = label('page.home');
  const { spoiler } = input;
  const content = html`${contents(input, label('contents'))}
    <div class="body">${trustedHtml(frameLooseText(String(keepUnits(input.body))))}</div>`;
  return document(
    language,
    html`<title>${input.title === siteName ? siteName : `${input.title} · ${siteName}`}</title>
      <link rel="canonical" href="${input.canonical}" />
      ${alternateLinks(input.alternates)} ${icon(input.siteHomeUrl)}
      <link rel="stylesheet" href="${input.stylesheet}" />
      <script type="module" src="${input.script}"></script>
      ${spoiler !== undefined && spoilerHead(spoiler.kind)}`,
    html`<a class="skip" href="#main">${own('skip')}</a>
      <div class="layout">
        <header class="frame" id="top">
          <a href="${input.siteHomeUrl}">${label('home')}</a>
          <a class="brand" href="${input.homeUrl}">${siteName}</a>
          <details class="menu">
            <summary>
              ${GLOBE}<span class="hidden-text"
                >${label('languages')}${englishWord(label('languages'))}: </span
              >${LANGUAGES[language].name}
            </summary>
            ${languageLinks(input.languages)}
          </details>
          <details class="menu pages-menu">
            <summary>${own('allPages')}</summary>
            <nav aria-label="${own('allPages')}">${pageList(input)}</nav>
          </details>
          <search
            hidden
            data-url="${input.searchUrl}"
            data-home="${input.homeUrl}"
            data-none="${own('noResults')}"
            data-count="${own('results')}"
            data-first="${own('firstResults')}"
            data-loading="${own('loading')}"
            data-failed="${own('searchFailed')}"
          >
            <input
              type="search"
              aria-label="${own('search')}"
              placeholder="${own('search')}"
              autocomplete="off"
              autocapitalize="off"
              spellcheck="false"
              enterkeyhint="search"
            />
            <div class="panel">
              <p role="status"></p>
              <ul class="results"></ul>
            </div>
          </search>
        </header>
        <nav class="side frame" aria-label="${own('allPages')}">${pageList(input)}</nav>
        <main id="main">
          <h1>${input.title}</h1>
          ${
            spoiler === undefined
              ? content
              : spoilerBlock({
                  language,
                  page: spoiler.page,
                  kind: spoiler.kind,
                  homeUrl: input.homeUrl,
                  content,
                })
          }
        </main>
        <footer>
          <p>${label('unofficial')}</p>
          <a href="${SOURCE_URL}">${label('source')}</a>
          <a href="${input.licencesUrl}">${label('licences')}</a>
        </footer>
      </div>
      <a class="top" href="#top" aria-label="${own('top')}" title="${own('top')}">↑</a>`,
  );
}

export interface DirectoryInput {
  readonly language: LanguageCode;
  readonly title: string;
  readonly canonical: string;
  readonly stylesheet: string;
  readonly siteHomeUrl: string;
  readonly wikis: readonly { readonly url: string; readonly title: string }[];
  readonly languages: ShellInput['languages'];
}

// 目录页各语言的完整网址：从本页的网址去掉 wiki/[语言/] 得到站点根。
function directoryAlternates(input: DirectoryInput): ShellInput['alternates'] {
  const path = (language: LanguageCode): string =>
    language === 'en' ? 'wiki/' : `wiki/${language}/`;
  const root = input.canonical.slice(0, -path(input.language).length);
  return input.languages.map(({ language }) => ({ language, url: root + path(language) }));
}

/** /wiki/ 下列出各个 wiki 的小页面。 */
export function renderDirectory(input: DirectoryInput): string {
  return document(
    input.language,
    html`<title>${input.title}</title>
      <link rel="canonical" href="${input.canonical}" />
      ${alternateLinks(directoryAlternates(input))} ${icon(input.siteHomeUrl)}
      <link rel="stylesheet" href="${input.stylesheet}" />`,
    html`<main class="directory">
      <a href="${input.siteHomeUrl}">${draftText(common.home, input.language)}</a>
      <h1>${input.title}</h1>
      <ul class="tiles">
        ${input.wikis.map((one) => html`<li><a href="${one.url}">${one.title}</a></li>`)}
      </ul>
      <nav class="frame" aria-label="${draftText(common.languages, input.language)}">
        ${languageLinks(input.languages)}
      </nav>
    </main>`,
  );
}
