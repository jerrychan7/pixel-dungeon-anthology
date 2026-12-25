// 旧写法：渲染函数收到的 ctx。它的方法都交给组件去做，这里只把结果换成 Html。新写的和改过的页面在组件里
// 用 usePage()（page-context.ts）。还有分类没改成组件时留着，全部改完以后连同 html.ts 一起删掉。

import type { JSX } from '@solidjs/web';
import { getOwner } from 'solid-js';
import { EntryLink, PageLink } from '../components/links';
import { Markdown } from '../components/Markdown';
import { Overview, type OverviewTable } from '../components/Overview';
import { Heading, Rules } from '../components/sections';
import { Sprite } from '../components/Sprite';
import { anchorOf } from './anchors';
import type { CommonKey } from './draft';
import { type Html, type HtmlValue, toHtml, trustedHtml } from './html';
import { markupIn, type PageInfo } from './page-context';
import { createPageInfo, type PageOptions } from './page-info';
import type { PageId } from './pages';
import type { EntryId, SpriteRef, TextRef } from './types';

export type Values = Readonly<Record<string, HtmlValue>>;

export interface RenderContext extends PageInfo {
  /** 组件用的那一份。 */
  readonly info: PageInfo;
  text(key: string, params?: Values): Html;
  textFrom(ref: TextRef, params?: Values): Html;
  common(key: CommonKey, params?: Values): Html;
  /** 指到一个条目的链接，见 EntryLink。 */
  link(id: EntryId, label?: HtmlValue): Html;
  /** 指到一页的链接，见 PageLink。 */
  pageLink(page: PageId, label?: HtmlValue, anchor?: string): Html;
  /** 一个条目的一节，见 Entry。正文为空时抛错。 */
  entry(id: EntryId, body: HtmlValue): Html;
  /** 页内的小标题，见 Heading。 */
  heading(text: HtmlValue, anchor?: string, depth?: number): Html;
  /** 页首收起的一栏通用规则，见 Rules。 */
  rules(title: HtmlValue, body: HtmlValue): Html;
  /** 从整张图里切出一块显示，见 Sprite。 */
  sprite(ref: SpriteRef, alt?: string, scale?: number): Html;
}

// 旧写法的正文在进条目以前就拼好了，小标题先按在条目外的级别写，放进条目时降一级。
function demoted(body: Html): Html {
  return trustedHtml(
    String(body).replaceAll(
      /<h([2-5])([^>]*) data-sub>([\s\S]*?)<\/h\1>/g,
      (_all, level: string, attributes: string, text: string) =>
        `<h${Number(level) + 1}${attributes} data-sub>${text}</h${Number(level) + 1}>`,
    ),
  );
}

// 组件要在页面里面才拿得到 usePage()。生成整页时已经在里面（category.tsx），测试单独调用一个方法时不在。
function within(info: PageInfo, view: () => JSX.Element): Html {
  return getOwner() === null ? trustedHtml(markupIn(info, view)) : toHtml(view());
}

export function createContext(options: PageOptions): RenderContext {
  const info = createPageInfo(options);
  return {
    ...info,
    info,
    text: (key, params) => within(info, () => info.text(key, params)),
    textFrom: (ref, params) => within(info, () => info.textFrom(ref, params)),
    common: (key, params) => within(info, () => info.common(key, params)),
    link: (id, label) => within(info, () => <EntryLink id={id}>{label}</EntryLink>),
    pageLink: (page, label, anchor) =>
      within(info, () => (
        <PageLink page={page} anchor={anchor}>
          {label}
        </PageLink>
      )),
    entry(id, body) {
      const { anchor } = anchorOf(id);
      const written = toHtml(body);
      if (written.source.trim() === '') {
        throw new Error(`${id} 的正文是空的。`);
      }
      info.claim(anchor);
      return toHtml(
        <section id={anchor}>
          <h2>{info.title(id)}</h2>
          {demoted(written)}
        </section>,
      );
    },
    heading: (text, anchor, depth) =>
      within(info, () => (
        <Heading anchor={anchor} depth={depth}>
          {text}
        </Heading>
      )),
    rules(title, body) {
      const written = toHtml(body);
      if (written.source.trim() === '') {
        throw new Error(`${info.page} 页的通用规则是空的。`);
      }
      return toHtml(Rules({ title, children: written }));
    },
    sprite: (ref, alt, scale) => within(info, () => <Sprite of={ref} name={alt} scale={scale} />),
  };
}

/** 一页开头的总表，见 Overview。 */
export function overview(ctx: RenderContext, tables: readonly OverviewTable[]): Html {
  return within(ctx.info, () => <Overview tables={tables} />);
}

/** 一篇机制说明，见 Markdown。 */
export function renderMarkdown(source: string, values: Values, ctx: RenderContext): Html {
  return within(ctx.info, () => <Markdown source={source} values={values} />);
}
