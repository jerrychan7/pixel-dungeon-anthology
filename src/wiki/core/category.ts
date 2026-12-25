// 一个分类要交出什么。每个分类的目录里 index.ts 导出一个 defineCategory 的结果。

import type { LanguageCode } from '@shared/languages';
import type { Draft } from './draft-format';
import type { Html, HtmlValue } from './html';
import type { PageId } from './pages';
import { openScene } from './scene';
import type { SiteTable } from './scan';
import type { CategoryName, EntryId, SharedData, SpriteRef, TextRef } from './types';
import type { CommonKey } from './draft';

export interface RenderContext {
  /** 当前页面的语言。游戏的词条已经按它设好，名字和说明直接向游戏对象取。 */
  readonly language: LanguageCode;
  readonly page: PageId;
  readonly shared: SharedData;
  /** 本分类草稿里的一句话，占位符用 params 填。 */
  text(key: string, params?: Readonly<Record<string, HtmlValue>>): Html;
  /** 别的分类草稿里的一句话。 */
  textFrom(ref: TextRef, params?: Readonly<Record<string, HtmlValue>>): Html;
  /** 各分类共用的标签。 */
  common(key: CommonKey, params?: Readonly<Record<string, HtmlValue>>): Html;
  /** 这一页是否含剧透。 */
  spoils(page: PageId): boolean;
  /** 条目的名字。 */
  title(id: EntryId): string;
  /** 指到一个条目的链接，不写 label 时用它的名字。编号不在锚点表里时抛错。 */
  link(id: EntryId, label?: HtmlValue): Html;
  /**
   * 指到一页的链接。那一页没有当前语言时指到退回的语言并注明。给了 anchor 时指到那一页的那一节
   * （条目或带锚点的小标题）；那一页没有这个锚点时生成整站失败。
   */
  pageLink(page: PageId, label?: HtmlValue, anchor?: string): Html;
  /** 一个条目的一节：带锚点和标题。正文为空时抛错。 */
  entry(id: EntryId, body: HtmlValue): Html;
  /**
   * 页内的小标题，可以传 ctx.common、ctx.text 的结果。级别跟着位置：条目里是 h3，条目外是 h2，
   * depth 每加一再低一级。给了 anchor 的进页首目录；锚点发布以后不改。标题用游戏的像素字体，只能经这里或 entry 写，才能算进字体子集。 */
  heading(text: HtmlValue, anchor?: string, depth?: number): Html;
  /** 页首收起的一栏通用规则：适用于整页条目、不必每条重复的话。读者点标题展开。 */
  rules(title: HtmlValue, body: HtmlValue): Html;
  /** src/wiki/interface/ 下一张自己的图在这一页上的地址。 */
  picture(file: string): string;
  /** 从整张图里切出一块显示，按整数倍放大。 */
  sprite(ref: SpriteRef, alt?: string, scale?: number): Html;
}

export interface CategorySpec<Data> {
  readonly name: CategoryName;
  readonly pages: readonly PageId[];
  /** 做完以后改成 true：这时扫描、锚点、存下的取数结果开始检查。 */
  readonly implemented: boolean;
  readonly draft: Draft;
  readonly sites: SiteTable;
  /**
   * 哪些页含剧透。键是页面名，值是本分类草稿里的一个键，那句话说明这一页会透露哪一类内容。列在
   * 这里的页面，读者选“显示内容”以前只看到标题和提示，导航和 wiki 首页的链接上写“剧透”。
   */
  readonly spoilers?: Readonly<Partial<Record<PageId, string>>>;
  /** 只在本地预览里生成。 */
  readonly previewOnly?: boolean;
  /** 取数。结果和语言无关，能写成 JSON，同一份代码两次结果相同。 */
  collect(): Data;
  /** 从取数结果里给别的分类反查用的部分。 */
  shared?(data: Data): Partial<SharedData>;
  /** 一页的正文。 */
  render(page: PageId, data: Data, ctx: RenderContext): Html;
}

/** 取过数的分类。 */
export interface Collected {
  readonly data: unknown;
  readonly shared: Partial<SharedData>;
  render(page: PageId, ctx: RenderContext): Html;
}

export interface Category {
  readonly name: CategoryName;
  readonly pages: readonly PageId[];
  readonly implemented: boolean;
  readonly draft: Draft;
  readonly sites: SiteTable;
  readonly spoilers: Readonly<Partial<Record<PageId, string>>>;
  readonly previewOnly: boolean;
  collect(): Collected;
  /** 用存下的取数结果（data.txt 的内容）代替重新取数。 */
  restore(data: unknown): Collected;
}

export function defineCategory<Data>(spec: CategorySpec<Data>): Category {
  const { name, pages, implemented, draft, sites, previewOnly = false } = spec;
  const { spoilers = {} } = spec;
  // 别的分类的页面写在这里时，链接会标“剧透”，页面上却没有提示。
  const owned: readonly string[] = pages;
  const foreign = Object.keys(spoilers).filter((page) => !owned.includes(page));
  if (foreign.length > 0) {
    throw new Error(`${name} 的 spoilers 里有不属于它的页面：${foreign.join('、')}`);
  }
  const of = (data: Data): Collected => ({
    data,
    shared: spec.shared?.(data) ?? {},
    render: (page, ctx) => spec.render(page, data, ctx),
  });
  return {
    name,
    pages,
    implemented,
    draft,
    sites,
    spoilers,
    previewOnly,
    collect() {
      // 从全新的状态取数，前一个分类留下的东西带不进来。
      openScene();
      return of(spec.collect());
    },
    // data.txt 是同一个 collect 写出的 JSON，形状由取数结果的快照测试保证。
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    restore: (data) => of(data as Data),
  };
}
