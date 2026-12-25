// 页面外壳收到的数据。外壳本身在 src/wiki/layout/，这里只定它的输入，改版面不用改公共部分。

import type { LanguageCode } from '@shared/languages';
import type { ContentsItem } from './context';
import type { Html } from './html';
import type { PageId } from './pages';

export interface ShellInput {
  readonly language: LanguageCode;
  /** 浏览器标题栏和页首的标题。 */
  readonly title: string;
  /** 本页的完整网址。 */
  readonly canonical: string;
  /** 本页各语言版本的完整网址。 */
  readonly alternates: readonly { readonly language: LanguageCode; readonly url: string }[];
  /** 样式表的相对地址。 */
  readonly stylesheet: string;
  /** 浏览器脚本（layout/client.ts 打成的）的相对地址。 */
  readonly script: string;
  /** 网站首页（选游戏的那一页）的相对地址。 */
  readonly siteHomeUrl: string;
  readonly homeUrl: string;
  /** 本语言搜索数据的相对地址，内容是 [名字, 英文名, 相对首页的地址] 的数组。 */
  readonly searchUrl: string;
  readonly licencesUrl: string;
  /** 各分类页。 */
  readonly pages: readonly {
    readonly page: PageId;
    readonly title: string;
    readonly url: string;
    readonly current: boolean;
    /** 这一页含剧透，链接后面要写明。 */
    readonly spoiler: boolean;
  }[];
  /** 本页含剧透时给出：读者选“显示内容”以前不显示目录和正文。 */
  readonly spoiler?: { readonly page: PageId; readonly kind: string } | undefined;
  /** 语言切换：同一页的其他语言版本，相对地址。 */
  readonly languages: readonly {
    readonly language: LanguageCode;
    readonly url: string;
    readonly current: boolean;
  }[];
  /**
   * 本页的目录，按页面上出现的次序：条目和带锚点的小标题。title 是纯文字；level 是标题级别
   * （2 是顶层，更大的缩进在它前面那一项下面）。
   */
  readonly contents: readonly ContentsItem[];
  readonly body: Html;
}
