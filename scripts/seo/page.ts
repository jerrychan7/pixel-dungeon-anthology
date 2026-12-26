// 打包后的检查几个文件共用的类型，和从读出来的页面里取东西的函数。新写的。

import { type LanguageCode } from '../../src/shared/languages.ts';
import { type Document, type Element, textOf } from './html.ts';
import { type Condition, type RuleName } from './rules.ts';

export interface ExpectedPage {
  /** 产物里的文件名，从部署根起。 */
  readonly file: string;
  /** wiki 生成的页面、手写的首页和游戏页、404 页面。 */
  readonly kind: 'wiki' | 'site' | 'not-found';
  readonly language: LanguageCode;
  readonly indexed: boolean;
  /** 同一个页面的各语言版本相同；手写的页面没有语言版本。 */
  readonly group: string | null;
  /** 标题结尾的网站名，只对 wiki 页面有用。 */
  readonly siteName: string;
  /** 面包屑第一项写的整个网站的名字。 */
  readonly rootName: string;
  /** 面包屑里本页上一级的页面的文件名；上一级就是网站首页时是 null。 */
  readonly parent: string | null;
  /** 是 wiki 首页：标题以网站名开头。 */
  readonly wikiHome: boolean;
  /** 一定要收录的页面。 */
  readonly core: boolean;
  readonly spoiler: boolean;
  /** 这一页上各条目的锚点，用来认出条目的名字。 */
  readonly entries: ReadonlySet<string>;
}

export interface Expected {
  /** 网站的正式网址，以 / 结尾。 */
  readonly siteUrl: string;
  readonly pages: readonly ExpectedPage[];
  /** wiki 文字译全、生成器会让它收录的语言。 */
  readonly translated: readonly LanguageCode[];
  /** 版本库里写的收录语言，见 indexed-languages.ts。 */
  readonly listed: readonly LanguageCode[];
}

/** 打包产物：从部署根起的文件名，和读文件。 */
export interface Files {
  readonly names: ReadonlySet<string>;
  readonly read: (name: string) => Buffer;
}

export interface Problem {
  readonly rule: RuleName;
  /** 是这条规则的哪种情形，见 rules.ts。 */
  readonly condition: string;
  /** 哪一页或哪个文件。 */
  readonly page: string;
  readonly detail: string;
}

export interface Page extends ExpectedPage {
  /** 磁盘上的原文。查 <script> 是否成对、charset 的位置和开发用地址时读它：补全以后这些问题可能看不出来。 */
  readonly source: string;
  /** 文件里写的页面，省掉的结束标签和引号补齐以后读出的。 */
  readonly document: Document;
  /** 脚本把页首和页面列表插进去以后的页面，读者看到的是它。没有用共用文件的页面两者相同。 */
  readonly shown: Document;
}

export type Report = <R extends RuleName>(
  rule: R,
  condition: Condition<R>,
  page: string,
  detail: string,
) => void;

export interface Context {
  readonly expected: Expected;
  readonly files: Files;
  readonly pages: readonly Page[];
  readonly byFile: ReadonlyMap<string, Page>;
  readonly report: Report;
}

export const named = (document: Document, name: string): Element[] =>
  document.elements.filter((one) => one.name === name);

/** <meta> 里的各项。Open Graph 的标签用 property，别的用 name；名字不分大小写。 */
export function metas(document: Document, key: string): string[] {
  const attribute = key.startsWith('og:') ? 'property' : 'name';
  return named(document, 'meta')
    .filter((one) => one.attributes.get(attribute)?.toLowerCase() === key)
    .map((one) => one.attributes.get('content') ?? '');
}

export function links(document: Document, rel: string): Element[] {
  return named(document, 'link').filter((one) => one.attributes.get('rel') === rel);
}

export const titleOf = (document: Document): string | undefined =>
  named(document, 'title').map(textOf)[0];
export const descriptionOf = (document: Document): string | undefined =>
  metas(document, 'description')[0];
export const headingOf = (document: Document): string | undefined =>
  named(document, 'h1').map(textOf)[0];
export const canonicalOf = (document: Document): string | undefined =>
  links(document, 'canonical')[0]?.attributes.get('href');

export const urlOfFile = (siteUrl: string, file: string): string =>
  siteUrl + file.replace(/(^|\/)index\.html$/, '$1');

/** 本站网址指到的文件名，不是本站的网址时是 null。 */
export function fileOfUrl(siteUrl: string, url: string): string | null {
  if (!url.startsWith(siteUrl)) return null;
  const path = url.slice(siteUrl.length);
  return path === '' || path.endsWith('/') ? `${path}index.html` : path;
}

export function breadcrumbsOf(document: Document): string[] {
  return named(document, 'script')
    .filter((one) => one.attributes.get('type') === 'application/ld+json')
    .map(textOf);
}

const isRecord = (value: unknown): value is Readonly<Record<string, unknown>> =>
  typeof value === 'object' && value !== null;

export type Item = Readonly<Record<string, unknown>>;

/** 结构化数据里的面包屑各项；读不出来时是哪里不对。 */
export function itemsOf(json: string): Item[] | Exclude<Condition<'breadcrumb-single'>, 'count'> {
  let data: unknown;
  try {
    data = JSON.parse(json);
  } catch {
    return 'json';
  }
  if (!isRecord(data) || data['@type'] !== 'BreadcrumbList') return 'type';
  if (data['@context'] !== 'https://schema.org') return 'context';
  const items: unknown = data['itemListElement'];
  return Array.isArray(items) && items.every(isRecord) && items.every(isListItem)
    ? items
    : 'item-type';
}

const isListItem = (item: Item): boolean => item['@type'] === 'ListItem';

// 只用来解析相对地址。子路径放在里面，写成 / 开头的地址或向上走出部署根的地址就解析到别处去了。
const ROOT = 'http://built.invalid/sub/';

interface Target {
  /** 部署根下的文件名；指到部署根外面时是 null。 */
  readonly file: string | null;
  readonly hash: string;
}

/** from 里写的 url 指到哪里。别的网站和 data: 网址返回 null。 */
export function targetOf(siteUrl: string, from: string, url: string): Target | null {
  const local = url.startsWith(siteUrl) ? ROOT + url.slice(siteUrl.length) : url;
  const target = new URL(local, ROOT + from);
  if (target.host !== 'built.invalid') return null;
  const path = decodeURIComponent(target.pathname);
  const prefix = new URL(ROOT).pathname;
  const name = path.slice(prefix.length);
  const file = name === '' || name.endsWith('/') ? `${name}index.html` : name;
  return {
    file: path.startsWith(prefix) ? file : null,
    hash: decodeURIComponent(target.hash.slice(1)),
  };
}
