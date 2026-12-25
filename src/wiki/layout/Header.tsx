// 页首：两个链接，和一行按钮：页面列表、搜索框、外观、语言。
// 三栏都用 popover：不用脚本就能打开、点别处或按 Esc 收起，焦点由浏览器还给按钮。页面列表和按钮在
// 不同的地方，因为它在宽屏时停在正文左边。不认识 popover 的旧浏览器里，这几栏一直摊开着，页首不停在
// 顶上，页面列表排到正文后面，见 base.css 末尾。

import { ENGLISH_LANGUAGE_WORD, LANGUAGES, type LanguageCode } from '@shared/languages';
import type { JSX } from '@solidjs/web';
import { Sprite } from '../components/Sprite';
import { common } from '../core/draft';
import { draftText } from '../core/draft-format';
import { usePage } from '../core/page-context';
import { pageLanguage } from '../core/pages';
import type { ShellInput } from '../core/shell';
import { draft } from './draft';
import { GROUPS } from './groups';
import { LookChoices } from './looks';
import { pageIcon } from './Scene';

const PAGE_LIST = 'page-list';
const LOOK_LIST = 'look-list';
const LANGUAGE_LIST = 'language-list';

function Icon(props: { children: JSX.Element }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      {props.children}
    </svg>
  );
}

export function LanguageLinks(props: { languages: ShellInput['languages'] }) {
  return (
    <ul class="languages">
      {props.languages.map(({ language, url, current }) => (
        <li>
          <a
            href={url}
            lang={language}
            hreflang={language}
            data-language
            aria-current={current ? 'page' : undefined}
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
function LanguageButton(props: { language: LanguageCode }) {
  const word = draftText(common.languages, props.language);
  return (
    <button type="button" class="tool" popovertarget={LANGUAGE_LIST}>
      <Icon>
        <circle cx="9" cy="9" r="7.5" />
        <ellipse cx="9" cy="9" rx="3.5" ry="7.5" />
        <path d="M1.5 9h15" />
      </Icon>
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
      <span class="label">{LANGUAGES[props.language].name}</span>
    </button>
  );
}

type PageEntry = ShellInput['pages'][number];

// 列表里的一页。组名在上面写过一次，「打法：首领」列在「打法」下面时，前面那几个字只留给读屏器和
// 搜索结果。
function PageItem(props: { page: PageEntry; group: string }) {
  const ctx = usePage();
  const { language } = ctx;
  const { page, group } = props;
  const icon = pageIcon(ctx, page.page);
  const prefix = new RegExp(`^${group}[:：]\\s*`).exec(page.title)?.[0] ?? '';
  return (
    <li>
      {/* 这一页没有当前语言时，标题是退回的那种语言。 */}
      <a
        href={page.url}
        lang={pageLanguage(page.page, language)}
        aria-current={page.current ? 'page' : undefined}
      >
        <span class="mini">{icon !== undefined && <Sprite of={icon} scale={1} />}</span>
        <span>
          {prefix !== '' && <span class="hidden-text">{prefix}</span>}
          {page.title.slice(prefix.length)}
          {page.spoiler && (
            <>
              {' '}
              <small class="spoiler-tag">{draftText(draft.spoilerTag, language)}</small>
            </>
          )}
        </span>
      </a>
    </li>
  );
}

/** 全部页面，按首页的分组排。client.ts 从这里取各页的名字。 */
export function PageList(props: { pages: ShellInput['pages'] }) {
  const { language } = usePage();
  const grouped = new Set(GROUPS.flatMap(([, pages]) => pages));
  const groups = [
    ...GROUPS.map(([key, pages]) => ({
      title: draftText(draft[key], language),
      pages: pages.flatMap((id) => props.pages.find(({ page }) => page === id) ?? []),
    })),
    // 只在本地预览里生成的页面不属于哪一组。
    { title: '', pages: props.pages.filter(({ page }) => !grouped.has(page)) },
  ];
  return (
    <nav
      class="side"
      id={PAGE_LIST}
      popover="auto"
      aria-label={draftText(draft.allPages, language)}
    >
      <ul class="groups">
        {groups
          .filter(({ pages }) => pages.length > 0)
          .map(({ title, pages }) => (
            <li>
              {title !== '' && <span class="group">{title}</span>}
              <ul>
                {pages.map((page) => (
                  <PageItem page={page} group={title} />
                ))}
              </ul>
            </li>
          ))}
      </ul>
    </nav>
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

/** 页面最上面的两个链接：网站首页和 wiki 首页。它不停在顶上，所以不在 <header> 里。 */
export function Crumbs(props: { page: ShellInput; siteName: string }) {
  const { page } = props;
  return (
    <p class="crumbs" id="top">
      <a href={page.siteHomeUrl}>{draftText(common.home, page.language)}</a>
      <a class="brand" href={page.homeUrl}>
        {props.siteName}
      </a>
    </p>
  );
}

/** 停在顶上的一行按钮，和它们打开的几栏。页面列表另放，见 PageList。 */
export function Header(props: { page: ShellInput }) {
  const { page } = props;
  const { language } = page;
  return (
    <header>
      <div class="tools">
        <button type="button" class="tool pages-button" popovertarget={PAGE_LIST}>
          <Icon>
            <path d="M1 4h16M1 9h16M1 14h16" stroke-width="2" />
          </Icon>
          <span class="label">{draftText(draft.allPages, language)}</span>
        </button>
        <Search language={language} dataUrl={page.searchUrl} homeUrl={page.homeUrl} />
        <button type="button" class="tool look-button" popovertarget={LOOK_LIST}>
          <Icon>
            {/* 调色板 */}
            <path
              d="M9 1.75a7.25 7.25 0 1 0 0 14.5c1.1 0 1.75-.8 1.75-1.7 0-1-.75-1.35-.75-2.2 0-.85.7-1.4 1.6-1.4h1.9c1.6 0 2.75-1.15 2.75-2.75C16.25 4.6 13 1.75 9 1.75z"
              stroke-width="1.5"
            />
            <g fill="currentColor" stroke="none">
              <circle cx="4.9" cy="8.9" r="1.2" />
              <circle cx="6.9" cy="5.3" r="1.2" />
              <circle cx="11" cy="5.2" r="1.2" />
              <circle cx="13.4" cy="8.2" r="1.2" />
            </g>
          </Icon>
          <span class="label">{draftText(draft.look, language)}</span>
        </button>
        <LanguageButton language={language} />
      </div>
      <div class="sheet" id={LOOK_LIST} popover="auto">
        <LookChoices language={language} />
      </div>
      <div class="sheet" id={LANGUAGE_LIST} popover="auto">
        <LanguageLinks languages={page.languages} />
      </div>
    </header>
  );
}
