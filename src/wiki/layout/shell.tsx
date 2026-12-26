// 页面外壳。页首那一行按钮和页面列表由脚本插入，见 shell-file.ts；别的东西除了换外观都不靠脚本。

import { LANGUAGES, type LanguageCode } from '@shared/languages';
import { SOURCE_URL } from '@shared/project-url';
import type { JSX } from '@solidjs/web';
import { Sprite } from '../components/Sprite';
import { common, type CommonKey } from '../core/draft';
import { draftText } from '../core/draft-format';
import { markupOf, scriptData, TAG } from '../core/markup';
import { markupIn, type PageInfo, usePage } from '../core/page-context';
import type { HeaderInput, PageSeo, ShellInput } from '../core/shell';
import { draft } from './draft';
import { Crumbs, Header, LanguageLinks, PageList } from './Header';
import { DEFAULT_LOOK, LookHead } from './looks';
import { regionOf, Scene } from './Scene';
import { SHELL_CALL } from './shell-file';
import { Spoiler, SpoilerHead } from './spoiler';

/**
 * 一整页。外观由 <html> 上的 data-look 定，写着默认的那一种，读者选过别的时由 <head> 里的脚本换掉。
 * page 和 region 给样式表认首页、认这一组页面用哪个区域的地板和颜色。
 */
function Document(props: {
  language: LanguageCode;
  page: string;
  region: number;
  /** wiki-head.js 的相对地址。 */
  headScript: string;
  head: JSX.Element;
  children: JSX.Element;
}) {
  return (
    <html
      lang={props.language}
      dir={LANGUAGES[props.language].direction}
      data-look={DEFAULT_LOOK.name}
      data-page={props.page}
      data-region={props.region}
    >
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <LookHead script={props.headScript} />
        {props.head}
      </head>
      <body>{props.children}</body>
    </html>
  );
}

// 组件里写不出 <!doctype html>。
const withDoctype = (html: string): string => `<!doctype html>\n${html}\n`;

/**
 * 写进 <head> 的每一项都从这里的数据来。给搜索引擎看的标签只在这里写，分类和页面碰不到。分享用的标题、
 * 描述和网址就是本页的标题、描述和规范网址。
 */
function Head(props: {
  seo: PageSeo;
  siteHomeUrl: string;
  stylesheet: string;
  /** 本语言的共用文件；null 是不用页首和页面列表的目录页。 */
  shellUrl: string | null;
  children?: JSX.Element;
}) {
  const { listing, image } = props.seo;
  return (
    <>
      <title>{props.seo.title}</title>
      <meta name="description" content={props.seo.description} />
      <link rel="canonical" href={props.seo.canonical} />
      {listing.indexed ? (
        <>
          {listing.alternates.map((one) => (
            <link rel="alternate" hreflang={one.language} href={one.url} />
          ))}
          {listing.alternates
            .filter((one) => one.language === 'en')
            .map((one) => (
              <link rel="alternate" hreflang="x-default" href={one.url} />
            ))}
          <script type="application/ld+json" innerHTML={scriptData(listing.breadcrumb)} />
        </>
      ) : (
        <meta name="robots" content="noindex" />
      )}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={props.seo.siteName} />
      <meta property="og:title" content={props.seo.title} />
      <meta property="og:description" content={props.seo.description} />
      <meta property="og:url" content={props.seo.canonical} />
      <meta property="og:image" content={image.url} />
      <meta property="og:image:type" content={image.type} />
      <meta property="og:image:width" content={String(image.width)} />
      <meta property="og:image:height" content={String(image.height)} />
      <meta property="og:image:alt" content={image.alt} />
      <meta name="twitter:card" content="summary_large_image" />
      {/* 不写图标的话浏览器去取域名根下的 favicon.ico。图标是网站的，不归 wiki。 */}
      <link
        rel="icon"
        type="image/png"
        sizes="32x32"
        href={`${props.siteHomeUrl}icons/favicon-32.png`}
      />
      {/* 在样式表前面同步运行：第一次画页面以前页首就插得上。 */}
      {props.shellUrl !== null && <script src={props.shellUrl} />}
      <link rel="stylesheet" href={props.stylesheet} />
      {props.children}
    </>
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

// 单元格里只有这样一个数（可带 %、+、-、−、×）时，没有 <bdi> 也不会换行。
const LONE_NUMBER = /<(td|th)([^>]*)><bdi dir="ltr">([+×−-]?\d+(?:\.\d+)?%?)<\/bdi><\/\1>/g;

/**
 * 从左往右的语言里，<bdi dir="ltr"> 上的 dir 不起作用，删掉。单元格里只有一个纯数字时整个标签删掉；其余
 * 的标签留着，样式靠它让 10–20 这样的内容不断行。从右往左的语言里数靠它保持次序，不能用。
 */
export function trimIsolates(body: string): string {
  return body.replaceAll(LONE_NUMBER, '<$1$2>$3</$1>').replaceAll('<bdi dir="ltr"', '<bdi');
}

// 正文里不属于任何条目的部分（例如一页开头的总则）各自包一层，样式表靠它认出条目前后的零散内容。
// 整页没有条目时不包。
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

type ContentsItems = ShellInput['contents'];

// 把下一级的小标题归到前面最近的一个顶层标题下面。
function groupsOf(
  items: ContentsItems,
): readonly (readonly [ContentsItems[number], ContentsItems])[] {
  const groups: [ContentsItems[number], ContentsItems[number][]][] = [];
  for (const item of items) {
    const group = groups.at(-1);
    if (item.level === 2 || group === undefined) {
      groups.push([item, []]);
    } else {
      group[1].push(item);
    }
  }
  return groups;
}

// 页首目录：条目和小标题。超过 12 项的文字目录先收起来，免得第一屏全是字；图标格子总是展开。
// - 过半的条目有图时，每项前面放上它的图，走进地牢把它们排成背包里的格子，别的外观不显示。有总表的页面
//   上目录只在夜读的宽屏上出现，不放图。
// - 过半的项是下一级的小标题时按顶层标题分组，一组一行，图缩成一倍放在名字前面。连成一片的话看不出哪些是标题、哪些属于它。
function Contents(props: { label: string; items: ContentsItems; hasOverview: boolean }) {
  const { entryPictures } = usePage();
  const { items } = props;
  const pictured = items.filter(({ anchor }) => entryPictures.has(anchor)).length;
  const pictures = !props.hasOverview && pictured * 2 >= items.length;
  const grouped = items.filter(({ level }) => level > 2).length * 2 >= items.length;
  const pack = pictures && !grouped;
  const entry = ({ anchor, level, title }: ContentsItems[number], under: ContentsItems = []) => {
    const picture = pictures ? entryPictures.get(anchor) : undefined;
    return (
      // 不分组的目录里二级不写 data-level。写和不写只差一处：夜读外观宽屏下，写着二级的链接悬停时仍是较暗的
      // 颜色（night.css 里后写的规则盖过悬停规则），不写的悬停时变亮，和三、四级一致。
      <li data-level={grouped || level > 2 ? level : undefined}>
        <a href={`#${anchor}`}>
          {picture !== undefined && (
            <span class="slot">
              <Sprite of={picture} scale={grouped ? 1 : 2} />
            </span>
          )}
          <span>{title}</span>
        </a>
        {under.length > 0 && <ul>{under.map((item) => entry(item))}</ul>}
      </li>
    );
  };
  return (
    <nav
      class={`contents${pack ? ' pack' : ''}${grouped ? ' grouped' : ''}`}
      aria-label={props.label}
    >
      <details open={pack || items.length <= 12}>
        <summary>
          <span dir="auto">{props.label}</span> (<bdi>{items.length}</bdi>)
        </summary>
        <ul>
          {grouped
            ? groupsOf(items).map(([head, under]) => entry(head, under))
            : items.map((item) => entry(item))}
        </ul>
      </details>
    </nav>
  );
}

// 目录和正文。
function Content(props: { page: ShellInput }) {
  const { language, contents, body } = props.page;
  const united = keepUnits(body);
  const text = LANGUAGES[language].direction === 'ltr' ? trimIsolates(united) : united;
  return (
    <>
      {contents.length > 1 && (
        <Contents
          label={draftText(common.contents, language)}
          items={contents}
          hasOverview={body.includes('class="overview"')}
        />
      )}
      <div class="body" innerHTML={frameLooseText(text)} />
    </>
  );
}

function PageBody(props: { page: ShellInput; siteName: string; isHome: boolean }) {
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
        <Crumbs page={page} siteName={props.siteName} />
        <script innerHTML={SHELL_CALL} />
        <main id="main">
          <Scene title={page.title} spoils={spoiler !== undefined} contents={page.contents} />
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
          {/*
           * wiki 首页另写一份语言链接：搜索引擎从网站首页到英文 wiki 首页，靠它们走到别的语言。页首插上以后
           * 样式表把它藏起来，没有脚本或共用文件取不到时显示。
           */}
          {props.isHome && (
            <nav aria-label={label('languages')}>
              <LanguageLinks languages={page.languages} />
            </nav>
          )}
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

/** 一个分类页或首页的全部 HTML。info 是生成正文时用的那一份，外壳从它取条目的图。 */
export function renderPage(input: ShellInput, info: PageInfo): string {
  const siteName = draftText(common['page.home'], input.language);
  const page = markupIn(info, () => (
    <Document
      language={input.language}
      page={info.page === '' ? 'home' : info.page}
      region={regionOf(info.page)}
      headScript={input.headScriptUrl}
      head={
        <Head
          seo={input.seo}
          siteHomeUrl={input.siteHomeUrl}
          stylesheet={input.stylesheet}
          shellUrl={input.shellUrl}
        >
          <script type="module" src={input.script} />
          {input.spoiler !== undefined && <SpoilerHead />}
        </Head>
      }
    >
      <PageBody page={input} siteName={siteName} isHome={info.page === ''} />
    </Document>
  ));
  return withDoctype(page);
}

/** 一种语言的页首和页面列表，写进共用文件。 */
export function renderShellParts(
  input: HeaderInput,
  info: PageInfo,
): { readonly header: string; readonly side: string } {
  return {
    header: markupIn(info, () => <Header input={input} />),
    side: markupIn(info, () => <PageList pages={input.pages} />),
  };
}

export interface DirectoryInput {
  readonly language: LanguageCode;
  /** 页首的标题。 */
  readonly title: string;
  readonly seo: PageSeo;
  readonly stylesheet: string;
  readonly headScriptUrl: string;
  readonly siteHomeUrl: string;
  readonly wikis: readonly { readonly url: string; readonly title: string }[];
  readonly languages: ShellInput['languages'];
}

/** /wiki/ 下列出各个 wiki 的小页面。它跟着读者选的外观，但没有选外观的按钮。 */
export function renderDirectory(input: DirectoryInput): string {
  const { language } = input;
  const page = markupOf(() => (
    <Document
      language={language}
      page="directory"
      region={0}
      headScript={input.headScriptUrl}
      head={
        <Head
          seo={input.seo}
          siteHomeUrl={input.siteHomeUrl}
          stylesheet={input.stylesheet}
          shellUrl={null}
        />
      }
    >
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
        <nav aria-label={draftText(common.languages, language)}>
          <LanguageLinks languages={input.languages} />
        </nav>
      </main>
    </Document>
  ));
  return withDoctype(page);
}
