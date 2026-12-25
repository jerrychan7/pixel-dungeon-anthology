// 打包后检查页面的标题、描述和给链接预览的文字。新写的。规则见 docs/architecture/wiki-seo.md。

import { textOf, upwards, type Element } from './html.ts';
import { type Condition, WIDTH } from './rules.ts';
import { textWidth } from '../lib/i18n/wiki.ts';
import {
  type Page,
  type Report,
  type Context,
  named,
  metas,
  titleOf,
  itemsOf,
  descriptionOf,
  headingOf,
  breadcrumbsOf,
} from './page.ts';

export function checkTitle(page: Page, report: Report): void {
  const titles = named(page.document, 'title').map(textOf);
  const [title = ''] = titles;
  if (titles.length !== 1) {
    report('title-single', 'count', page.file, `<title> 有 ${titles.length} 个`);
    return;
  }
  if (title.trim() === '') {
    report('title-single', 'empty', page.file, '<title> 是空的');
    return;
  }
  // 还没译的繁体中文页显示英文，按英文的长度查。
  const chinese = page.language.startsWith('zh') && /\p{Script=Han}/u.test(title);
  const limit = chinese ? WIDTH.titleChinese : WIDTH.title;
  if (textWidth(title) > limit) {
    report(
      'title-width',
      chinese ? 'chinese' : 'other',
      page.file,
      `标题宽 ${textWidth(title)}，最多 ${limit}：${title}`,
    );
  }
  checkFrame(page, title, report);
}

function checkFrame(page: Page, title: string, report: Report): void {
  if (page.kind !== 'wiki') return;
  const heading = headingOf(page.document) ?? '';
  const wrong = (condition: Condition<'title-frame'>): void => {
    report(
      'title-frame',
      condition,
      page.file,
      `标题要以「${heading}」开头、以网站名结尾：${title}`,
    );
  };
  if (page.wikiHome) {
    if (!title.startsWith(heading)) wrong('home');
    return;
  }
  if (!title.startsWith(heading)) wrong('start');
  if (!title.endsWith(page.siteName)) wrong('end');
  if (title.split(page.siteName).length > 2) wrong('repeated');
}

export function checkDescription(page: Page, report: Report): void {
  const all = metas(page.document, 'description');
  const [text = ''] = all;
  const wrong = (condition: Condition<'description-single'>): void => {
    report('description-single', condition, page.file, `描述有 ${all.length} 个：${text}`);
  };
  if (all.length !== 1) wrong('count');
  else if (text.trim() === '') wrong('empty');
  else if (/[\n\r]/.test(text)) wrong('line-break');
  else if (/<\/?\w/.test(text)) wrong('tag');
  else checkWidth(page, text, report);
}

function checkWidth(page: Page, text: string, report: Report): void {
  const width = textWidth(text);
  if (width < WIDTH.descriptionMin || width > WIDTH.descriptionMax) {
    report(
      'description-width',
      width < WIDTH.descriptionMin ? 'short' : 'long',
      page.file,
      `描述宽 ${width}：${text}`,
    );
  }
}

/** 页面里给读者看、也给链接预览用的文字。 */
function shownTexts(page: Page): string[] {
  const { document } = page;
  return [
    titleOf(document) ?? '',
    ...metas(document, 'description'),
    ...metas(document, 'og:title'),
    ...metas(document, 'og:description'),
    ...metas(document, 'og:image:alt'),
    ...breadcrumbsOf(document).flatMap((json) => {
      const items = itemsOf(json);
      return typeof items === 'string' ? [] : items.map((item) => String(item['name']));
    }),
  ];
}

/** 含剧透页面上条目的名字：条目自己的标题，和条目那一节的 <h2>。哪些锚点是条目看锚点表。 */
function entryNames({ document, entries }: Page): string[] {
  const hidden = document.elements.filter((one) =>
    [...upwards(one)].some((up) => up.attributes.get('class') === 'spoiler-content'),
  );
  const isEntry = (one: Element | null): boolean => entries.has(one?.attributes.get('id') ?? '');
  return hidden
    .filter(
      (one) =>
        (/^h[2-4]$/.test(one.name) && isEntry(one)) ||
        // 条目是带锚点的一节时名字是它的 <h2>；里面的小标题（例如“掉落”）不是条目的名字。
        (one.name === 'h2' && one.parent?.name === 'section' && isEntry(one.parent)),
    )
    .map((one) => textOf(one).trim())
    .filter((name) => name !== '');
}

const PLACEHOLDERS: readonly (readonly [Condition<'text-placeholder'>, RegExp])[] = [
  ['braces', /[{}]/],
  ['underscores', /__/],
  ['undefined', /\bundefined\b/],
  ['null', /\bnull\b/],
  ['object', /\[object/],
  ['escaped', /&(?:amp|lt|gt|quot|#\d+);/],
];

export function checkPlaceholders(page: Page, report: Report): void {
  for (const text of shownTexts(page)) {
    for (const [condition, pattern] of PLACEHOLDERS) {
      if (pattern.test(text)) {
        report(
          'text-placeholder',
          condition,
          page.file,
          `有没填的占位符或转义了两次的字符：${text}`,
        );
      }
    }
  }
}

/** 中文页的标题、描述和图片说明里要有汉字，英文页的不能有。别的语言没收录时显示的是英文，不查。 */
export function checkLanguage(page: Page, report: Report): void {
  const { language, document } = page;
  if (page.kind === 'not-found') return;
  const own = [
    titleOf(document) ?? '',
    descriptionOf(document) ?? '',
    ...metas(document, 'og:image:alt'),
  ];
  const han = own.map((text) => /\p{Script=Han}/u.test(text));
  const chinese = language.startsWith('zh') && (page.indexed || language === 'zh-Hans');
  const wrong = (condition: Condition<'text-language'>): void => {
    report(
      'text-language',
      condition,
      page.file,
      `标题、描述或图片说明不是 ${language} 的：${own.join(' / ')}`,
    );
  };
  if (chinese && han.includes(false)) wrong('chinese');
  if (language === 'en' && han.includes(true)) wrong('english');
}

/** 收录的各语言版本之间，不能有整句照抄的标题或描述。英文版排在前面，报在另一种语言的页面上。 */
export function checkTranslated({ pages, report }: Context): void {
  const seen = new Map<string, string>();
  const ordered = pages
    .filter((one) => one.indexed && one.group !== null)
    .toSorted((a, b) => Number(b.language === 'en') - Number(a.language === 'en'));
  for (const page of ordered) {
    for (const [field, text] of [
      ['title', titleOf(page.document)],
      ['description', descriptionOf(page.document)],
    ] as const) {
      if (text === undefined) continue;
      const key = `${page.group} ${field} ${text}`;
      const other = seen.get(key);
      if (other === undefined) seen.set(key, page.file);
      else report('text-untranslated', field, page.file, `和 ${other} 的相同：${text}`);
    }
  }
}

/** text 里有没有说出 name。拉丁、西里尔和希腊字母的名字不分大小写，按整个词认，复数也算。 */
function tells(text: string, name: string): boolean {
  if (!/^[\p{Script=Latin}\p{Script=Cyrillic}\p{Script=Greek}\P{L}]+$/u.test(name)) {
    return text.includes(name);
  }
  const escaped = name.replaceAll(/[$()*+.?[\\\]^{|}]/g, '\\$&');
  return new RegExp(`(?<![\\p{L}\\p{N}])${escaped}(?:e?s)?(?![\\p{L}\\p{N}])`, 'iu').test(text);
}

export function checkSpoiler(page: Page, report: Report): void {
  if (!page.spoiler) return;
  const names = entryNames(page);
  for (const text of shownTexts(page)) {
    const told = names.find((name) => tells(text, name));
    if (told !== undefined) {
      report('text-spoiler', 'name', page.file, `搜索结果会先说出「${told}」：${text}`);
    }
  }
}

export function checkUnique({ pages, report }: Context): void {
  const titles = new Map<string, string>();
  const descriptions = new Map<string, string>();
  for (const page of pages.filter((one) => one.indexed)) {
    const title = titleOf(page.document);
    const description = descriptionOf(page.document);
    for (const [rule, seen, text] of [
      ['title-unique', titles, title],
      ['description-unique', descriptions, description],
    ] as const) {
      if (text === undefined) continue;
      const key = `${page.language} ${text}`;
      const other = seen.get(key);
      if (other !== undefined) report(rule, 'same', page.file, `和 ${other} 相同：${text}`);
      seen.set(key, page.file);
    }
    if (description !== undefined && description === title) {
      report('description-unique', 'title', page.file, `和标题相同：${description}`);
    }
  }
}
