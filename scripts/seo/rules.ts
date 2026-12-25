// 打包后检查的全部规则名，和有意不查的例外。新写的。规则的内容和依据见 docs/architecture/wiki-seo.md。

/** 每条规则有一个故意弄坏的例子，见 check.test.ts：这里加了名字而那边没加时编译不过。 */
export type RuleName =
  // 页面清单
  | 'page-missing'
  | 'page-extra'
  | 'core-indexed'
  | 'no-robots-txt'
  // 标题和描述
  | 'title-single'
  | 'title-frame'
  | 'title-width'
  | 'title-unique'
  | 'description-single'
  | 'description-width'
  | 'description-unique'
  | 'text-placeholder'
  | 'text-language'
  | 'text-untranslated'
  | 'text-spoiler'
  // 规范网址和收录
  | 'canonical'
  | 'canonical-form'
  | 'og-url'
  | 'noindex'
  | 'robots-absent'
  // 语言列表
  | 'alternates-complete'
  | 'alternates-reciprocal'
  | 'alternates-default'
  | 'alternates-target'
  | 'alternates-code'
  | 'alternates-none'
  // 站点地图
  | 'sitemap-pages'
  | 'sitemap-canonical'
  | 'sitemap-xml'
  | 'sitemap-size'
  // 面包屑
  | 'breadcrumb-single'
  | 'breadcrumb-items'
  | 'breadcrumb-names'
  | 'breadcrumb-urls'
  | 'breadcrumb-heading'
  | 'script-balance'
  | 'breadcrumb-none'
  // 分享标签和预览图
  | 'share-tags'
  | 'share-same'
  | 'image-file'
  | 'image-size'
  // 正文和链接
  | 'language-attributes'
  | 'heading-single'
  | 'charset-viewport'
  | 'no-base-refresh'
  | 'links'
  | 'reachable'
  | 'link-name'
  | 'dev-address'
  | 'nosnippet'
  | 'html-validate'
  // 例外表本身
  | 'stale-exception';

export interface Exception {
  /** 页面清单里的文件名。 */
  readonly page: string;
  readonly rule: RuleName;
  readonly reason: string;
}

const NOT_FOUND = '404.html 不会被收录，也没有人分享它';

/** 例外用不上了（那一页按这条规则已经没有问题）时检查也失败，免得旧的例外盖住新的错。 */
export const EXCEPTIONS: readonly Exception[] = [
  { page: 'original/index.html', rule: 'heading-single', reason: '游戏画面全由脚本画' },
  { page: '404.html', rule: 'description-single', reason: NOT_FOUND },
  { page: '404.html', rule: 'canonical', reason: '它在任何不存在的网址上给出，没有自己的网址' },
  { page: '404.html', rule: 'share-tags', reason: NOT_FOUND },
];

/** 自定的长度范围，宽度里中文字这类算 2，拉丁字母算 1。 */
export const WIDTH = {
  titleChinese: 60,
  title: 70,
  descriptionMin: 70,
  descriptionMax: 160,
} as const;
