// 渲染一页时用的东西：链接、名字、草稿、图。

import { LANGUAGES, type LanguageCode } from '@shared/languages';
import { ANCHORS, SAME_AS } from './anchors';
import type { RenderContext } from './category';
import { COMMON_NUMBERS, common } from './draft';
import { type Draft, draftText } from './draft-format';
import { titleOf } from './game';
import { type Maker, MAKERS } from './makers';
import {
  fill,
  html,
  type Html,
  type HtmlValue,
  ltr,
  plainText,
  range,
  toHtml,
  trustedHtml,
} from './html';
import { type PageId, pageLanguage, pagePath, relativeUrl } from './pages';
import { sheetSize } from './png';
import type { CategoryName, EntryId, SharedData, SpriteRef, TextParam } from './types';

/** 产物里图片的路径，从站点根算。名字以 wiki- 开头，不会被当成装游戏时要下载的文件。 */
export function sheetPath(sheet: string): string {
  return `assets/wiki-${sheet}`;
}

/** 条目在哪一页、锚点是什么。指到没有条目的编号时抛错。 */
export function anchorOf(id: EntryId): { page: PageId; anchor: string } {
  const found = ANCHORS[SAME_AS[id] ?? id];
  if (found === undefined) {
    throw new Error(`链接指向没有条目的编号 ${id}。`);
  }
  return { page: found[0], anchor: found[1] };
}

export interface PageContext extends RenderContext {
  /** 这一页用标题字体显示的文字，按出现次序。 */
  readonly headings: readonly string[];
  /** 用到的图片。 */
  readonly sheets: ReadonlySet<string>;
}

export interface ContextOptions {
  readonly language: LanguageCode;
  readonly page: PageId;
  readonly shared: SharedData;
  readonly category: CategoryName;
  readonly drafts: ReadonlyMap<CategoryName, Draft>;
}

// 选单复数用的数量：占位符 n 或 count 给的是一个数（或两端相同的范围）时用它。
function countOf(params: Readonly<Record<string, unknown>>): number | undefined {
  const given = params['count'] ?? params['n'];
  // ltr、range 做成的片段里只有一个数时，按那个数算。
  const text =
    typeof given === 'object' && given !== null && 'source' in given
      ? plainText(trustedHtml(String(given.source)))
      : '';
  const value = /^\d+(\.\d+)?$/.test(text) ? Number(text) : given;
  if (typeof value === 'number') {
    return value;
  }
  const same =
    typeof value === 'object' &&
    value !== null &&
    'min' in value &&
    'max' in value &&
    value.min === value.max;
  return same && typeof value.min === 'number' ? value.min : undefined;
}

/** 页首目录的一项。level 是标题级别：条目和条目外的小标题是 2，条目里的小标题是 3。 */
export interface ContentsItem {
  readonly anchor: string;
  readonly title: string;
  readonly level: number;
}

const CONTENTS =
  /<section id="([^"]+)">\s*<h2>([\s\S]*?)<\/h2>|<h([2-6]) id="([^"]+)"[^>]*>([\s\S]*?)<\/h\3>/g;

/** 从页面正文里按出现次序取目录：每个条目，和带锚点的小标题。 */
export function contentsOf(body: Html): ContentsItem[] {
  return [...String(body).matchAll(CONTENTS)].map((match) => {
    const [, entry, name, level = '2', anchor = '', title = ''] = match;
    return {
      anchor: entry ?? anchor,
      title: plainText(trustedHtml(name ?? title)),
      level: Number(level),
    };
  });
}

// 小标题先按在条目外的级别写，放进条目时降一级。
function demoted(body: Html): Html {
  return trustedHtml(
    String(body).replaceAll(
      /<h([2-5])([^>]*) data-sub>([\s\S]*?)<\/h\1>/g,
      (_all, level: string, attributes: string, text: string) =>
        `<h${Number(level) + 1}${attributes} data-sub>${text}</h${Number(level) + 1}>`,
    ),
  );
}

export function createContext(options: ContextOptions): PageContext {
  const { language, page, shared, category, drafts } = options;
  const headings: string[] = [];
  const anchors = new Set<string>();
  const claim = (anchor: string): void => {
    if (anchors.has(anchor)) {
      throw new Error(`${page} 页里锚点 ${anchor} 用了两次。`);
    }
    anchors.add(anchor);
  };
  const sheets = new Set<string>();
  const fixed = Object.fromEntries(
    Object.entries(COMMON_NUMBERS).map(([name, value]) => [name, ltr(value)]),
  );
  const titles = new Map<EntryId, string>();
  const from = pagePath(page, language);

  const title = (id: EntryId): string => {
    const known = titles.get(id) ?? titleOf(id, language);
    titles.set(id, known);
    return known;
  };
  const pageUrl = (target: PageId): string =>
    relativeUrl(from, pagePath(target, pageLanguage(target, language)));
  // 链到别的语言的页面时注明是哪种语言。
  const note = (target: PageId): HtmlValue => {
    const other = pageLanguage(target, language);
    return other !== language && html` (<span lang="${other}">${LANGUAGES[other].name}</span>)`;
  };

  const link: RenderContext['link'] = (id, label) => {
    const target = anchorOf(id);
    const same = target.page === page;
    const url = same ? `#${target.anchor}` : `${pageUrl(target.page)}#${target.anchor}`;
    return html`<a href="${url}">${label ?? title(id)}</a>${note(target.page)}`;
  };
  // 气体和火的名字后面列出造成它的东西。
  const madeBy = (makers: readonly Maker[]): Html => {
    const chinese = language === 'zh-Hans';
    const links = makers.map((maker) => {
      if (typeof maker === 'string') {
        return link(maker);
      }
      const url = page === 'floors' ? '' : pageUrl('floors');
      return html`<a href="${url}#${maker.anchor}">${maker.name()}</a>`;
    });
    const list = links.map((one, i) => [i > 0 && (chinese ? '、' : ', '), one]);
    return chinese ? html`（${list}）` : html` (${list})`;
  };
  const param = (value: TextParam): HtmlValue => {
    if (typeof value === 'number') {
      return ltr(value);
    }
    return 'entry' in value ? link(value.entry) : range(value.min, value.max);
  };
  const textFrom: RenderContext['textFrom'] = ({ draft, key, params = {} }, extra = {}) => {
    const entry = drafts.get(draft)?.[key];
    if (entry === undefined) {
      throw new Error(`${draft} 的草稿里没有 ${key}。`);
    }
    const own = Object.fromEntries(
      Object.entries(params).map(([name, value]) => [name, param(value)]),
    );
    const count = countOf({ ...params, ...extra });
    const filled = fill(draftText(entry, language, count), { ...own, ...extra });
    const makers = MAKERS[`${draft}:${key}`];
    return makers === undefined ? filled : html`${filled}${madeBy(makers)}`;
  };

  return {
    language,
    page,
    shared,
    headings,
    sheets,
    title,
    textFrom,
    text: (key, params) => textFrom({ draft: category, key }, params),
    common: (key, params = {}) =>
      fill(draftText(common[key], language, countOf(params)), { ...fixed, ...params }),
    link,
    pageLink(target, label, anchor) {
      const name = label ?? draftText(common[`page.${target === '' ? 'home' : target}`], language);
      const hash = anchor === undefined ? '' : `#${anchor}`;
      const url = anchor !== undefined && target === page ? hash : `${pageUrl(target)}${hash}`;
      return html`<a href="${url}">${name}</a>${note(target)}`;
    },
    entry(id, body): Html {
      const { anchor } = anchorOf(id);
      const name = title(id);
      if (toHtml(body).source.trim() === '') {
        throw new Error(`${id} 的正文是空的。`);
      }
      claim(anchor);
      headings.push(name);
      return html`<section id="${anchor}">
        <h2>${name}</h2>
        ${demoted(toHtml(body))}
      </section>`;
    },
    heading(text, anchor, depth = 0) {
      if (anchor !== undefined) {
        if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(anchor)) {
          throw new Error(`锚点 ${anchor} 要写成小写字母、数字和连字符。`);
        }
        claim(anchor);
      }
      headings.push(plainText(text));
      const tag = `h${Math.min(2 + depth, 5)}`;
      const id = anchor !== undefined && html` id="${anchor}"`;
      return html`${trustedHtml(`<${tag}`)}${id} data-sub>${text}${trustedHtml(`</${tag}>`)}`;
    },
    rules(summary, body): Html {
      if (toHtml(body).source.trim() === '') {
        throw new Error(`${page} 页的通用规则是空的。`);
      }
      return html`<details class="rules">
        <summary>${summary}</summary>
        ${body}
      </details>`;
    },
    sprite(ref: SpriteRef, alt = '', scale = 2) {
      sheets.add(ref.sheet);
      const size = sheetSize(ref.sheet);
      const url = relativeUrl(from, sheetPath(ref.sheet));
      const style = [
        `width:${ref.width * scale}px`,
        `height:${ref.height * scale}px`,
        `background-image:url(${url})`,
        `background-position:-${ref.x * scale}px -${ref.y * scale}px`,
        `background-size:${size.width * scale}px ${size.height * scale}px`,
      ].join(';');
      return html`<span class="sprite" role="img" aria-label="${alt}" style="${style}"></span>`;
    },
  };
}
