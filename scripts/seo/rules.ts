// 打包后检查的全部规则、每条规则里分开报的几种情形，和有意不查的例外。新写的。规则的内容和依据见
// docs/architecture/wiki-seo.md。

import type { Document } from './html.ts';

/**
 * 键是规则名，值是这条规则分开报的各种情形。check.ts 只能报这里写了的情形；check.test.ts 给每条规则的
 * 每种情形各写一个弄坏的办法，这里加了而那边没加时编译不过。
 */
export const CONDITIONS = {
  // 页面清单
  'page-missing': ['file'],
  'page-extra': ['html', 'htm', 'verification'],
  'core-indexed': ['robots', 'not-indexed'],
  'indexed-languages': ['unlisted', 'incomplete'],
  'no-robots-txt': ['file'],
  // 标题和描述
  'title-single': ['count', 'empty'],
  'title-frame': ['home', 'start', 'end', 'repeated'],
  'title-width': ['chinese', 'other'],
  'title-unique': ['same'],
  'description-single': ['count', 'empty', 'line-break', 'tag'],
  'description-width': ['short', 'long'],
  'description-unique': ['same', 'title'],
  'text-placeholder': ['braces', 'underscores', 'undefined', 'null', 'object', 'escaped'],
  'text-language': ['chinese', 'english'],
  'text-untranslated': ['title', 'description'],
  'text-spoiler': ['name'],
  // 规范网址和收录
  canonical: ['count', 'value'],
  'canonical-form': ['https', 'slash', 'query'],
  'og-url': ['value'],
  noindex: ['missing', 'other-crawler'],
  'robots-absent': ['robots', 'other-crawler'],
  // 语言列表
  'alternates-complete': ['list'],
  'alternates-reciprocal': ['back'],
  'alternates-default': ['count', 'target'],
  'alternates-target': ['indexed', 'canonical'],
  'alternates-code': ['unknown', 'duplicate'],
  'alternates-none': ['listed'],
  // 站点地图
  'sitemap-pages': ['no-file', 'extra', 'duplicate', 'missing'],
  'sitemap-canonical': ['differs'],
  'sitemap-xml': ['format'],
  'sitemap-size': ['urls', 'bytes'],
  // 面包屑
  'breadcrumb-single': ['count', 'json', 'context', 'type', 'item-type'],
  'breadcrumb-items': ['length', 'position'],
  'breadcrumb-names': ['root', 'wiki'],
  'breadcrumb-urls': ['root', 'wiki', 'self', 'item-url'],
  'breadcrumb-heading': ['differs'],
  'script-balance': ['count'],
  'breadcrumb-none': ['not-indexed', 'not-wiki'],
  // 分享标签和预览图
  'share-tags': ['missing', 'duplicate', 'empty'],
  'share-same': ['title', 'description', 'site-name', 'card'],
  'image-file': ['url', 'missing', 'type', 'format', 'size'],
  'image-size': ['width', 'height', 'bytes', 'wide', 'tall'],
  // 正文和链接
  'language-attributes': ['lang', 'dir'],
  'heading-single': ['count', 'empty'],
  'charset-viewport': ['charset', 'charset-late', 'viewport', 'viewport-width'],
  'no-base-refresh': ['base', 'refresh'],
  links: ['missing', 'index-html', 'anchor'],
  resources: ['link', 'img', 'script', 'use', 'style-url', 'css-url'],
  reachable: ['unreached'],
  'link-name': ['empty'],
  'dev-address': ['localhost', 'ipv4', 'ipv6', 'any-address'],
  nosnippet: ['contents', 'content', 'section'],
  'html-validate': ['structure'],
  // 例外表本身
  'stale-exception': ['unused'],
} as const satisfies Record<string, readonly string[]>;

export type RuleName = keyof typeof CONDITIONS;

export type Condition<R extends RuleName> = (typeof CONDITIONS)[R][number];

export interface Exception {
  /** 页面清单里的文件名。 */
  readonly page: string;
  readonly rule: RuleName;
  readonly reason: string;
  /** 只在页面是这个样子时不查；别的样子照报。 */
  readonly holds: (document: Document) => boolean;
}

const NOT_FOUND = '404.html 不会被收录，也没有人分享它';

const without =
  (name: string, attribute?: readonly [string, RegExp]) =>
  (document: Document): boolean =>
    !document.elements.some(
      (one) =>
        one.name === name &&
        (attribute === undefined || attribute[1].test(one.attributes.get(attribute[0]) ?? '')),
    );

/** 例外用不上了（那一页按这条规则已经没有问题）时检查也失败，免得旧的例外盖住新的错。 */
export const EXCEPTIONS: readonly Exception[] = [
  {
    page: 'original/index.html',
    rule: 'heading-single',
    reason: '游戏画面全由脚本画，HTML 里一个 <h1> 也没有',
    holds: without('h1'),
  },
  {
    page: '404.html',
    rule: 'description-single',
    reason: NOT_FOUND,
    holds: without('meta', ['name', /^description$/i]),
  },
  {
    page: '404.html',
    rule: 'canonical',
    reason: '它在任何不存在的网址上给出，没有自己的网址',
    holds: without('link', ['rel', /^canonical$/i]),
  },
  {
    page: '404.html',
    rule: 'share-tags',
    reason: NOT_FOUND,
    holds: (document) =>
      without('meta', ['property', /^og:/i])(document) &&
      without('meta', ['name', /^(og|twitter):/i])(document),
  },
];

/** 自定的长度范围，宽度里中文字这类算 2，拉丁字母算 1。 */
export const WIDTH = {
  titleChinese: 60,
  title: 70,
  descriptionMin: 70,
  descriptionMax: 160,
} as const;
