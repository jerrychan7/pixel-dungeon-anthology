// 页面外壳。除了搜索，页面上的东西没有脚本也能用。

import { ENGLISH_LANGUAGE_WORD, LANGUAGES, type LanguageCode } from '@shared/languages';
import { SOURCE_URL } from '@shared/project-url';
import type { JSX } from '@solidjs/web';
import { common, type CommonKey } from '../core/draft';
import { draftText } from '../core/draft-format';
import { markupOf, TAG } from '../core/markup';
import { pageLanguage } from '../core/pages';
import type { ShellInput } from '../core/shell';
import { draft } from './draft';
import { headingFontCss } from './fonts';
import { Spoiler, SpoilerHead } from './spoiler';
import { BASE_CSS } from './style';

export function stylesheet(): string {
  return `${headingFontCss()}\n${BASE_CSS}`;
}

/** 一整页。head 是 <head> 里随页面变的部分。 */
function documentOf(language: LanguageCode, head: () => JSX.Element, body: () => JSX.Element) {
  const page = markupOf(() => (
    <html lang={language} dir={LANGUAGES[language].direction}>
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#151611" />
        {head()}
      </head>
      <body>{body()}</body>
    </html>
  ));
  return `<!doctype html>\n${page}\n`;
}

/** 写进 <head> 的每一项都从这里的数据来。给搜索引擎看的标签加在这里。 */
function Head(props: {
  title: string;
  /** 本页的完整网址。 */
  canonical: string;
  alternates: ShellInput['alternates'];
  siteHomeUrl: string;
  stylesheet: string;
  children?: JSX.Element;
}) {
  return (
    <>
      <title>{props.title}</title>
      <link rel="canonical" href={props.canonical} />
      {props.alternates.map((one) => (
        <link rel="alternate" hreflang={one.language} href={one.url} />
      ))}
      {props.alternates
        .filter((one) => one.language === 'en')
        .map((one) => (
          <link rel="alternate" hreflang="x-default" href={one.url} />
        ))}
      {/* 不写图标的话浏览器去取域名根下的 favicon.ico。图标是网站的，不归 wiki。 */}
      <link
        rel="icon"
        type="image/png"
        sizes="32x32"
        href={`${props.siteHomeUrl}icons/favicon-32.png`}
      />
      <link rel="stylesheet" href={props.stylesheet} />
      {props.children}
    </>
  );
}

function Globe() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      <circle cx="9" cy="9" r="7.5" />
      <ellipse cx="9" cy="9" rx="3.5" ry="7.5" />
      <path d="M1.5 9h15" />
    </svg>
  );
}

function LanguageLinks(props: { languages: ShellInput['languages'] }) {
  return (
    <ul class="languages">
      {props.languages.map(({ language, url, current }) => (
        <li>
          <a
            href={url}
            lang={language}
            hreflang={language}
            data-language
            aria-current={current ? 'page' : 'false'}
          >
            {LANGUAGES[language].name}
          </a>
        </li>
      ))}
    </ul>
  );
}

// 按钮上写当前语言的名字。看不懂当前语言的读者靠英文的「语言」认出这个按钮；页面上的词已经是它时不再
// 念一遍。
function LanguageMenu(props: { language: LanguageCode; languages: ShellInput['languages'] }) {
  const word = draftText(common.languages, props.language);
  return (
    <details class="menu">
      <summary>
        <Globe />
        <span class="hidden-text">
          {word}
          {word !== ENGLISH_LANGUAGE_WORD && (
            <>
              {' '}
              <span lang="en">{ENGLISH_LANGUAGE_WORD}</span>
            </>
          )}
          :{' '}
        </span>
        {LANGUAGES[props.language].name}
      </summary>
      <LanguageLinks languages={props.languages} />
    </details>
  );
}

function PageList(props: { language: LanguageCode; pages: ShellInput['pages'] }) {
  return (
    <ul>
      {props.pages.map((one) => (
        <li>
          {/* 这一页没有当前语言时，标题是退回的那种语言。 */}
          <a
            href={one.url}
            lang={pageLanguage(one.page, props.language)}
            aria-current={one.current ? 'page' : 'false'}
          >
            {one.title}
            {one.spoiler && (
              <>
                {' '}
                <small class="spoiler-tag">{draftText(draft.spoilerTag, props.language)}</small>
              </>
            )}
          </a>
        </li>
      ))}
    </ul>
  );
}

// 没有脚本时不显示，脚本（client.ts）载入以后才显示。
function Search(props: { language: LanguageCode; dataUrl: string; homeUrl: string }) {
  const own = (key: keyof typeof draft): string => draftText(draft[key], props.language);
  return (
    <search
      hidden
      data-url={props.dataUrl}
      data-home={props.homeUrl}
      data-none={own('noResults')}
      data-count={own('results')}
      data-first={own('firstResults')}
      data-loading={own('loading')}
      data-failed={own('searchFailed')}
    >
      <input
        type="search"
        aria-label={own('search')}
        placeholder={own('search')}
        autocomplete="off"
        autocapitalize="off"
        spellcheck="false"
        enterkeyhint="search"
      />
      <div class="panel">
        <p role="status" />
        <ul class="results" />
      </div>
    </search>
  );
}

// 数和紧跟着的单位不分两行：数后面、词前面的那个空格换成不断行的。填进句子里的数有的套着
// <bdi>（range、percent、ltr），有的就是文字。标签整个跳过，否则 `<h2 id>` 这样的标签会坏掉。
const UNIT = new RegExp(String.raw`${TAG.source}|(\d(?:</bdi>)?) (?=\p{L})`, 'gu');

export function keepUnits(body: string): string {
  return body.replaceAll(UNIT, (whole, number?: string) =>
    number === undefined ? whole : `${number}&nbsp;`,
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
function Contents(props: { label: string; items: ShellInput['contents'] }) {
  return (
    <nav class="contents frame" aria-label={props.label}>
      <details open={props.items.length <= 12}>
        <summary>
          <span dir="auto">{props.label}</span> (<bdi>{props.items.length}</bdi>)
        </summary>
        <ul>
          {props.items.map((one) => (
            <li data-level={one.level}>
              <a href={`#${one.anchor}`}>{one.title}</a>
            </li>
          ))}
        </ul>
      </details>
    </nav>
  );
}

// 目录和正文。
function Content(props: { page: ShellInput }) {
  const { language, contents, body } = props.page;
  return (
    <>
      {contents.length > 1 && (
        <Contents label={draftText(common.contents, language)} items={contents} />
      )}
      <div class="body" innerHTML={frameLooseText(keepUnits(body))} />
    </>
  );
}

function PageBody(props: { page: ShellInput; siteName: string }) {
  const { page } = props;
  const { language, spoiler } = page;
  const label = (key: CommonKey): string => draftText(common[key], language);
  const own = (key: keyof typeof draft): string => draftText(draft[key], language);
  return (
    <>
      <a class="skip" href="#main">
        {own('skip')}
      </a>
      <div class="layout">
        <header class="frame" id="top">
          <a href={page.siteHomeUrl}>{label('home')}</a>
          <a class="brand" href={page.homeUrl}>
            {props.siteName}
          </a>
          <LanguageMenu language={language} languages={page.languages} />
          <details class="menu pages-menu">
            <summary>{own('allPages')}</summary>
            <nav aria-label={own('allPages')}>
              <PageList language={language} pages={page.pages} />
            </nav>
          </details>
          <Search language={language} dataUrl={page.searchUrl} homeUrl={page.homeUrl} />
        </header>
        <nav class="side frame" aria-label={own('allPages')}>
          <PageList language={language} pages={page.pages} />
        </nav>
        <main id="main">
          <h1>{page.title}</h1>
          {spoiler === undefined ? (
            <Content page={page} />
          ) : (
            <Spoiler
              language={language}
              page={spoiler.page}
              kind={spoiler.kind}
              homeUrl={page.homeUrl}
            >
              <Content page={page} />
            </Spoiler>
          )}
        </main>
        <footer>
          <p>{label('unofficial')}</p>
          <a href={SOURCE_URL}>{label('source')}</a>{' '}
          <a href={page.licencesUrl}>{label('licences')}</a>
        </footer>
      </div>
      <a class="top" href="#top" aria-label={own('top')} title={own('top')}>
        ↑
      </a>
    </>
  );
}

/** 一个分类页或首页的全部 HTML。 */
export function renderPage(input: ShellInput): string {
  const siteName = draftText(common['page.home'], input.language);
  return documentOf(
    input.language,
    () => (
      <Head
        title={input.title === siteName ? siteName : `${input.title} · ${siteName}`}
        canonical={input.canonical}
        alternates={input.alternates}
        siteHomeUrl={input.siteHomeUrl}
        stylesheet={input.stylesheet}
      >
        <script type="module" src={input.script} />
        {input.spoiler !== undefined && <SpoilerHead kind={input.spoiler.kind} />}
      </Head>
    ),
    () => <PageBody page={input} siteName={siteName} />,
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
  const { language } = input;
  return documentOf(
    language,
    () => (
      <Head
        title={input.title}
        canonical={input.canonical}
        alternates={directoryAlternates(input)}
        siteHomeUrl={input.siteHomeUrl}
        stylesheet={input.stylesheet}
      />
    ),
    () => (
      <main class="directory">
        <a href={input.siteHomeUrl}>{draftText(common.home, language)}</a>
        <h1>{input.title}</h1>
        <ul class="tiles">
          {input.wikis.map((one) => (
            <li>
              <a href={one.url}>{one.title}</a>
            </li>
          ))}
        </ul>
        <nav class="frame" aria-label={draftText(common.languages, language)}>
          <LanguageLinks languages={input.languages} />
        </nav>
      </main>
    ),
  );
}
