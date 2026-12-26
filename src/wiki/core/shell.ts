// 页面外壳收到的数据。外壳本身在 src/wiki/layout/，这里只定它的输入，改版面不用改公共部分。

import type { LanguageCode } from '@shared/languages';
import type { PageUrl } from '@shared/project-url';
import type { BreadcrumbList, WithContext } from 'schema-dts';
import type { ContentsItem } from './body';
import type { PageId } from './pages';

/** 写进 <head> 给搜索引擎和链接预览看的数据。每一项都要给。 */
export interface PageSeo {
  /** 浏览器标题栏里的整个标题，带网站名。分享用的标题就是它。 */
  readonly title: string;
  readonly description: string;
  /** 本页的完整网址。 */
  readonly canonical: PageUrl;
  readonly siteName: string;
  /** 分享链接时显示的图。 */
  readonly image: {
    readonly url: PageUrl;
    readonly type: string;
    readonly width: number;
    readonly height: number;
    readonly alt: string;
  };
  /** 收录的页面有语言列表和面包屑；不收录的页面只写 noindex。 */
  readonly listing:
    | {
        readonly indexed: true;
        /** 本页各个收录的语言版本，包括自己。 */
        readonly alternates: readonly {
          readonly language: LanguageCode;
          readonly url: PageUrl;
        }[];
        readonly breadcrumb: WithContext<BreadcrumbList>;
      }
    | { readonly indexed: false };
}

/**
 * 一种语言的页首和页面列表收到的数据。它们不随页面变，写在共用文件里。地址写成 ~/ 开头，~ 是部署根，
 * 浏览器里插进页面时换掉。
 */
export interface HeaderInput {
  readonly language: LanguageCode;
  /** 页首按钮的图标文件（layout/header-icons.ts）。 */
  readonly iconsUrl: string;
  /** 本语言搜索数据的地址，内容是 [名字, 英文名, 相对首页的地址] 的数组。 */
  readonly searchUrl: string;
  /** 本语言的 wiki 首页。 */
  readonly homeUrl: string;
  /** 各分类页。 */
  readonly pages: readonly {
    readonly page: PageId;
    readonly title: string;
    readonly url: string;
    /** 这一页含剧透，链接后面要写明。 */
    readonly spoiler: boolean;
  }[];
}

export interface ShellInput {
  readonly language: LanguageCode;
  /** 页首的标题，也是本页的 <h1>。 */
  readonly title: string;
  readonly seo: PageSeo;
  /** 样式表的相对地址。 */
  readonly stylesheet: string;
  /** 浏览器脚本（layout/client.ts 打成的）的相对地址。 */
  readonly script: string;
  /** <head> 里同步运行的脚本（layout/head-script.ts 拼出的）的相对地址。 */
  readonly headScriptUrl: string;
  /** 本语言的共用文件（layout/shell-file.ts 拼出，插入页首和页面列表）的相对地址。 */
  readonly shellUrl: string;
  /** 网站首页（选游戏的那一页）的相对地址。 */
  readonly siteHomeUrl: string;
  readonly homeUrl: string;
  readonly licencesUrl: string;
  /** 本页含剧透时给出：读者选“显示内容”以前不显示目录和正文。 */
  readonly spoiler?: { readonly page: PageId; readonly kind: string } | undefined;
  /** 同一页的其他语言版本，相对地址。wiki 首页的页脚列出它们。 */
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
  /** 正文的 HTML。 */
  readonly body: string;
}
