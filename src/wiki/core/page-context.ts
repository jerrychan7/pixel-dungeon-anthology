// 组件怎样拿到正在生成的这一页：语言、词条里的句子、名字、地址。
// 生成一页时用 markupIn 把它交给里面的组件，组件里用 usePage() 取，不用一层层往下传。

import type { LanguageCode } from '@shared/languages';
import type { JSX } from '@solidjs/web';
import { createContext, useContext } from 'solid-js';
import type { Anchors } from './body';
import type { CommonKey } from './draft';
import { markupOf } from './markup';
import type { PageId } from './pages';
import type { SpriteAtlas } from './sprite-atlas';
import type { EntryId, SharedData, SpriteRef, TextRef } from './types';

/** 填进词条占位符的值：数、文字、链接这类组件。 */
export type TextValues = Readonly<Record<string, JSX.Element>>;

export interface PageInfo {
  /** 当前页面的语言。游戏的词条已经按它设好，名字和说明直接向游戏对象取。 */
  readonly language: LanguageCode;
  readonly page: PageId;
  /** 各分类交出来给别的分类用的数据。 */
  readonly shared: SharedData;
  /** 图从哪张大图上切。 */
  readonly atlas: SpriteAtlas;
  /** 本分类词条里的一句话，占位符用 values 填。 */
  text(key: string, values?: TextValues): JSX.Element;
  /** 别的分类词条里的一句话。 */
  textFrom(ref: TextRef, values?: TextValues): JSX.Element;
  /** 各分类共用的标签。 */
  common(key: CommonKey, values?: TextValues): JSX.Element;
  /** 条目的名字。 */
  title(id: EntryId): string;
  /** 这一页是否含剧透。 */
  spoils(page: PageId): boolean;
  /** 从本页到另一页的相对地址。那一页没有当前语言时是退回的那种语言的页面。 */
  urlOf(page: PageId): string;
  /** src/wiki/interface/ 下一张自己的图在这一页上的地址。 */
  picture(file: string): string;
  /** 用到的 wiki 自己的图。 */
  readonly pictures: ReadonlySet<string>;
  /** 记下页面里画了一种图块，样式表给画过的每种写一条规则。同一个名字指到两块时抛错。 */
  useSprite(ref: SpriteRef): void;
  /** 记下本页写了这个锚点，是条目的还是小标题的。同一页写了两次时抛错。 */
  claim(anchor: string, kind: 'entry' | 'heading'): void;
  /** 记下的锚点。 */
  readonly anchors: Anchors;
  /** 记下页首目录里锚点是 anchor 的那一项前面放哪个图。 */
  depict(anchor: string, picture: SpriteRef): void;
  /** 目录用的图，锚点 → 图，按页面上的次序。 */
  readonly entryPictures: ReadonlyMap<string, SpriteRef>;
  /**
   * 让锚点是 anchor 的那一节的图站到页首画面里，和目录用不用图无关。几节的图只差一点（例如分级的徽章）时
   * 写同一个 kind，只站第一个；不写时，图完全一样的才算同一种。
   */
  stand(anchor: string, picture: SpriteRef, kind?: string): void;
  /** 站到页首画面里的图，每种一个，按页面上的次序。 */
  readonly standing: ReadonlyMap<string, { readonly anchor: string; readonly picture: SpriteRef }>;
}

const PageContext = createContext<PageInfo>();

/** 生成 page 这一页的 HTML，view 里的组件用 usePage() 拿到的就是它。 */
export function markupIn(page: PageInfo, view: () => JSX.Element): string {
  return markupOf(() =>
    PageContext({
      value: page,
      get children() {
        return view();
      },
    }),
  );
}

/** 正在生成的这一页。只能在组件里调用。 */
export function usePage(): PageInfo {
  return useContext(PageContext);
}
