// 渲染一页时用的东西：链接、名字、草稿、图。

import type { AtlasRect } from '@shared/atlas';
import { LANGUAGES, type LanguageCode } from '@shared/languages';
import { ANCHORS, SAME_AS } from './anchors';
import type { RenderContext } from './category';
import { COMMON_NUMBERS, common } from './draft';
import { type Draft, draftText } from './draft-format';
import { titleOf } from './game';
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
import type { CategoryName, EntryId, SharedData, SpriteRef, TextParam } from './types';

/**
 * 页面里的图都从这张大图上切：它就是游戏下载的那一张，拼着全部原版图片，坐标表见
 * [atlas.ts](/src/shared/atlas.ts)。path 是大图从站点根算的路径，其余几项和坐标表里的一样。
 */
export interface SpriteAtlas {
  readonly path: string;
  readonly width: number;
  readonly height: number;
  /** 键是原图的文件名。 */
  readonly images: Readonly<Record<string, AtlasRect>>;
}

/** 图块在大图里左上角的横、纵坐标。大图里没有这张原图、或者图块超出原图时抛错。 */
function spriteCorner(atlas: SpriteAtlas, ref: SpriteRef): [x: number, y: number] {
  const rect = atlas.images[ref.sheet];
  if (rect === undefined) {
    throw new Error(`大图里没有 ${ref.sheet}。`);
  }
  const [left, top, width, height] = rect;
  // 超出原图的部分在大图里是别的图。
  if (ref.x < 0 || ref.y < 0 || ref.x + ref.width > width || ref.y + ref.height > height) {
    throw new Error(`图块 ${JSON.stringify(ref)} 超出了原图的 ${width}×${height}。`);
  }
  return [left + ref.x, top + ref.y];
}

/** wiki 自己的图在产物里的路径，从站点根算。名字以 wiki- 开头，不会被当成装游戏时要下载的文件。 */
export function picturePath(file: string): string {
  return `assets/wiki-${file}`;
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
  /** 用到的 wiki 自己的图。 */
  readonly pictures: ReadonlySet<string>;
}

export interface ContextOptions {
  readonly language: LanguageCode;
  readonly page: PageId;
  readonly shared: SharedData;
  readonly category: CategoryName;
  readonly drafts: ReadonlyMap<CategoryName, Draft>;
  /** 含剧透的页面。 */
  readonly spoilers?: ReadonlySet<PageId>;
  readonly atlas: SpriteAtlas;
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

/**
 * 编号列表和标记列表里能搜到的几条：写了 data-find 的 <li>，名字取里面第一个 <bdi>。
 * 它们不是小标题，不进页首目录。
 */
export function listedOf(body: Html): ContentsItem[] {
  return [
    ...String(body).matchAll(/<li id="([^"]+)" data-find>[\s\S]*?<bdi>([\s\S]*?)<\/bdi>/g),
  ].map(([, anchor = '', title = '']) => ({
    anchor,
    title: plainText(trustedHtml(title)),
    level: 2,
  }));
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
  const { language, page, shared, category, drafts, atlas } = options;
  const headings: string[] = [];
  const anchors = new Set<string>();
  const claim = (anchor: string): void => {
    if (anchors.has(anchor)) {
      throw new Error(`${page} 页里锚点 ${anchor} 用了两次。`);
    }
    anchors.add(anchor);
  };
  const pictures = new Set<string>();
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
    return fill(draftText(entry, language, count), { ...own, ...extra });
  };

  return {
    language,
    page,
    shared,
    headings,
    pictures,
    title,
    spoils: (target) => options.spoilers?.has(target) === true,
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
    picture(file) {
      pictures.add(file);
      return relativeUrl(from, picturePath(file));
    },
    sprite(ref: SpriteRef, alt = '', scale = 2) {
      const [x, y] = spriteCorner(atlas, ref);
      const url = relativeUrl(from, atlas.path);
      const style = [
        `width:${ref.width * scale}px`,
        `height:${ref.height * scale}px`,
        `background-image:url(${url})`,
        `background-position:-${x * scale}px -${y * scale}px`,
        `background-size:${atlas.width * scale}px ${atlas.height * scale}px`,
      ].join(';');
      // 没有名字的图只是装饰，读屏器跳过。
      const named = alt === '' ? html`aria-hidden="true"` : html`role="img" aria-label="${alt}"`;
      // data-sheet 写明切的是哪张原图，打包后的检查按它核对图块没有出界。
      return html`<span class="sprite" data-sheet="${ref.sheet}" ${named} style="${style}"></span>`;
    },
  };
}
