// 一个分类要交出什么。每个分类的目录里 index.ts 导出一个 defineCategory 的结果。

import type { JSX } from '@solidjs/web';
import { checkBody } from './body';
import type { RenderContext } from './context';
import type { Draft } from './draft-format';
import { markupIn } from './page-context';
import type { PageId } from './pages';
import { openScene } from './scene';
import type { SiteTable } from './scan';
import type { CategoryName, SharedData } from './types';

export type { RenderContext } from './context';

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
  /** 一页的正文。用组件写的分类不需要 ctx，组件里用 usePage()；ctx 给还没改的分类用。 */
  render(page: PageId, data: Data, ctx: RenderContext): JSX.Element;
}

/** 取过数的分类。 */
export interface Collected {
  readonly data: unknown;
  readonly shared: Partial<SharedData>;
  /** 一页正文的 HTML。 */
  render(page: PageId, ctx: RenderContext): string;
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
    render(page, ctx) {
      const body = markupIn(ctx.info, () => spec.render(page, data, ctx));
      checkBody(body);
      return body;
    },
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
