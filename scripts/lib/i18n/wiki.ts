// 核对 wiki 的词条。新写的。wiki 的页面在打包时生成，不用 t 取词；一种语言可以只译一部分，缺的显示
// 英文，所以和游戏的词条分开查。怎样译见 docs/operations/writing-wiki.md 的「翻译 wiki」。

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { isPlural, type LanguageCode, LANGUAGES } from '../../../src/shared/languages.ts';
import { defaultExport, english } from './bundle.ts';
import { readBaseline, idOf } from './glossary-lines.ts';
import { glossaryOf, type Line, STRICT, violations } from './glossary.ts';
import { hantProblems, punctuationProblems } from './punctuation.ts';
import {
  extraKeys,
  i18nDirs,
  isWikiDir,
  keys,
  leaves,
  mirroredSymbols,
  sameAsEnglish,
  scopeOf,
  typingProblems,
} from './tables.ts';

/** 只在本地预览里生成的分类，不用翻译。 */
const PREVIEW = 'src/wiki/example/i18n';
/** 页面标题和描述的词条目录。 */
const SEO = 'src/wiki/layout/seo/i18n';

export function wikiDirs(root: string): string[] {
  return i18nDirs(root).filter((dir) => isWikiDir(dir) && dir !== PREVIEW);
}

function at(node: unknown, key: string): unknown {
  let found = node;
  for (const part of key.split('.')) {
    found = typeof found === 'object' && found !== null ? Reflect.get(found, part) : undefined;
  }
  return found;
}

const placeholders = (text: string): Set<string> =>
  new Set([...text.matchAll(/\{([\w.-]+)\}/g)].map((match) => match[1] ?? ''));

const listed = (names: ReadonlySet<string>): string =>
  [...names].map((name) => `{${name}}`).join(' ') || '没有占位符';

/** 一句话的各种形式：[形式名, 文字]。不分形式时形式名是空的。 */
function formsOf(node: unknown): [string, string][] {
  if (typeof node === 'string') {
    return [['', node]];
  }
  return isPlural(node) ? Object.entries(node) : [];
}

/** 整条的问题：是不是按这种语言要求的形式写的。 */
function shapeProblems(
  en: unknown,
  translation: unknown,
  code: LanguageCode,
  counted: boolean,
): string[] {
  const needed: readonly string[] = LANGUAGES[code].plurals;
  if (!isPlural(translation)) {
    return isPlural(en) && needed.length > 1 ? [`要按数量写这几种形式：${needed.join('、')}`] : [];
  }
  const missing = needed.filter((form) => !Object.hasOwn(translation, form));
  return [
    ...(counted ? [] : ['句子里没有 {n} 或 {count}，不能按数量分形式']),
    ...(missing.length > 0 ? [`缺复数形式 ${missing.join('、')}`] : []),
  ];
}

/** 一种形式的文字的问题：占位符、空白、直接写的数字。 */
function textProblems(
  [form, text]: [string, string],
  wanted: ReadonlySet<string>,
  blank: boolean,
): string[] {
  const where = form === '' ? '' : `（${form}）`;
  const found = placeholders(text);
  // 某种形式可以不写数量，例如「一回合」。
  const lacking = [...wanted].filter(
    (name) => !found.has(name) && !(form !== '' && (name === 'n' || name === 'count')),
  );
  const differs = lacking.length > 0 || [...found].some((name) => !wanted.has(name));
  return [
    ...(differs ? [`占位符和英文不一样${where}：英文是 ${listed(wanted)}`] : []),
    ...(text.trim() === '' && !blank ? [`译文是空的${where}`] : []),
    ...(/\d/.test(text.replaceAll(/\{[\w.-]+\}/g, ''))
      ? [`句子里不直接写数字${where}，数字由占位符填`]
      : []),
  ];
}

/** 一条译文的写法和英文对不对得上：复数形式、占位符、数字、空白。 */
export function entryProblems(en: unknown, translation: unknown, code: LanguageCode): string[] {
  if (typeof translation !== 'string' && !isPlural(translation)) {
    return ['既不是一句话，也不是按数量分的几种形式'];
  }
  const english = formsOf(en);
  const wanted = new Set(english.flatMap(([, text]) => [...placeholders(text)]));
  const blank = english.every(([, text]) => text.trim() === '');
  return [
    ...shapeProblems(en, translation, code, wanted.has('n') || wanted.has('count')),
    ...formsOf(translation).flatMap((form) => textProblems(form, wanted, blank)),
  ];
}

/** 中文、日文、韩文和全角标点算 2，组合记号算 0，别的字算 1，见 docs/architecture/wiki-seo.md。 */
export function textWidth(text: string): number {
  const wide =
    /[\u1100-\u115F\u2E80-\u303E\u3041-\u33FF\u3400-\u4DBF\u4E00-\u9FFF\uA000-\uA4CF\uAC00-\uD7A3\uF900-\uFAFF\uFE30-\uFE4F\uFF00-\uFF60\uFFE0-\uFFE6]/u;
  return Array.from(text.replaceAll(/[\p{Mn}\u2066-\u2069]/gu, '')).reduce(
    (sum, char) => sum + (wide.test(char) ? 2 : 1),
    0,
  );
}

const DESCRIPTION = { min: 70, max: 160 } as const;

/**
 * 页面标题和描述的长度、是否重复，标题是不是以页面名开头。seo、common 是这种语言的文字，缺的用英文补好了。{version}、{n}
 * 按版本号和两位数算。
 */
export function seoProblems(seo: unknown, common: unknown, code: LanguageCode): string[] {
  const text = (table: unknown, key: string): string => {
    const found = at(table, key);
    return typeof found === 'string'
      ? found.replaceAll('{version}', '1.9.2a').replaceAll('{n}', '18')
      : '';
  };
  const max = code.startsWith('zh') ? 60 : 70;
  const seen = new Map<string, string>();
  const pages = keys(seo)
    .filter((key) => key.endsWith('.title'))
    .map((key) => key.slice(0, -'.title'.length))
    .filter((page) => page !== 'example');
  return pages.flatMap((page) => {
    const site = page === 'directory' ? text(seo, 'anthology.short') : text(common, 'page.home');
    const own = text(seo, `${page}.title`);
    const title = page === 'home' ? own : `${own} · ${site}`;
    const description = text(seo, `${page}.description`);
    const problems: string[] = [];
    if (textWidth(title) > max) {
      problems.push(`${page}.title 接上网站名以后宽度 ${textWidth(title)}，最多 ${max}：${title}`);
    }
    // 打包后的检查（scripts/seo/check-text.ts）要求标题以页面上的大标题开头。
    const heading = text(common, `page.${page}`);
    if (page !== 'home' && page !== 'directory' && !own.startsWith(heading)) {
      problems.push(`${page}.title 要以页面名「${heading}」开头：${own}`);
    }
    const width = textWidth(description);
    if (width < DESCRIPTION.min || width > DESCRIPTION.max) {
      problems.push(
        `${page}.description 宽度 ${width}，要在 ${DESCRIPTION.min} 到 ${DESCRIPTION.max} 之间`,
      );
    }
    for (const [kind, value] of [
      ['title', title],
      ['description', description],
    ] as const) {
      const other = seen.get(value);
      if (other !== undefined) {
        problems.push(`${page}.${kind} 和 ${other} 一样`);
      }
      seen.set(value, `${page}.${kind}`);
    }
    return problems;
  });
}

/** 英文打底、盖上译文。只用在每个键是一句话的目录。 */
function over(en: unknown, translation: unknown): unknown {
  if (typeof en !== 'object' || en === null) {
    return translation ?? en;
  }
  return Object.fromEntries(
    Object.entries(en).map(([key, value]: [string, unknown]) => [
      key,
      over(value, at(translation, key)),
    ]),
  );
}

export interface WikiReport {
  /** 词条目录 → 还没译的键。 */
  readonly missing: ReadonlyMap<string, readonly string[]>;
  /** 要改的地方。 */
  readonly problems: readonly string[];
  /** 要人看一眼的地方：和英文相同、术语对照表里的说法不一样（只出报告的语言）。 */
  readonly notes: readonly string[];
  readonly total: number;
}

async function load(root: string, dir: string, name: string): Promise<unknown> {
  const file = join(root, dir, name);
  return existsSync(file) ? defaultExport(file) : {};
}

/** 一条译文的标点和用字。 */
function scriptProblems(scope: string, key: string, text: string, code: LanguageCode): string[] {
  if (code !== 'zh-Hans' && code !== 'zh-Hant') {
    return [];
  }
  const marks = punctuationProblems(scope, key, text);
  const words = code === 'zh-Hant' ? hantProblems(text) : [];
  return [
    ...marks.map((mark) => `${key} 里有半角标点或单个省略号 ${mark}`),
    ...words.map((word) => `${key} 里有繁体中文不用的写法 ${word}`),
  ];
}

interface DirReport {
  readonly missing: readonly string[];
  readonly problems: readonly string[];
  readonly notes: readonly string[];
  readonly lines: readonly Line[];
  readonly total: number;
  /** 英文打底的这种语言的词条。 */
  readonly shown: unknown;
}

async function checkDir(root: string, dir: string, code: LanguageCode): Promise<DirReport> {
  const en = await english(root, dir);
  const translation = await load(root, dir, `${code}.ts`);
  const sources = await load(root, dir, `${code}.sources.ts`);
  const file = `${dir}/${code}.ts`;
  const all = keys(en);
  const translated = leaves(translation);
  const englishLeaves = new Map(leaves(en));
  const problems = [
    ...all.flatMap((key) => {
      const text = at(translation, key);
      return text === undefined
        ? []
        : entryProblems(at(en, key), text, code).map((one) => `${key} ${one}`);
    }),
    ...extraKeys(en, translation).map((key) => `多出的键 ${key}`),
    ...typingProblems(en, translation, code),
    ...mirroredSymbols(translation, code).map(
      (key) => `${key} 里紧挨参数的符号会错位，把符号和参数一起写在 U+2066、U+2069 中间`,
    ),
    ...translated.flatMap(([key, text]) => scriptProblems(scopeOf(dir), key, text, code)),
  ].map((one) => `${file}：${one}`);
  const unsourced = translated
    .filter(
      ([key]) => typeof sources !== 'object' || sources === null || !Object.hasOwn(sources, key),
    )
    .map(([key]) => `${dir}/${code}.sources.ts：${key} 没有写出处`);
  return {
    missing: all.filter((key) => at(translation, key) === undefined),
    problems: [...problems, ...unsourced],
    notes: sameAsEnglish(en, translation).map((key) => `${file}：${key} 和英文相同`),
    lines: translated.map(([key, text]) => ({
      where: `${scopeOf(dir)}:${key}`,
      en: englishLeaves.get(key) ?? englishLeaves.get(key.replace(/[^.]*$/, 'other')) ?? '',
      text,
    })),
    total: all.length,
    shown: over(en, translation),
  };
}

/** 和术语对照表不一样的地方，基准里记着的不算。 */
function termProblems(code: LanguageCode, lines: readonly Line[]): string[] {
  const known = new Set(readBaseline());
  return violations(code, lines, glossaryOf())
    .filter((one) => !known.has(idOf(code, one)))
    .map((one) => `${one.where}：${one.term} 在术语表里是「${one.use}」：${one.text}`);
}

/**
 * 这种语言的 wiki 词条。terms 为真时也核对术语对照表；check-i18n 查全部目录时术语已经另外查过。
 */
export async function checkWiki(
  root: string,
  code: LanguageCode,
  { terms = true } = {},
): Promise<WikiReport> {
  const dirs = wikiDirs(root);
  const reports = await Promise.all(dirs.map((dir) => checkDir(root, dir, code)));
  const found = new Map(dirs.map((dir, i) => [dir, reports[i]]));
  const missing = new Map(
    [...found].flatMap(([dir, one]) =>
      one === undefined || one.missing.length === 0 ? [] : [[dir, one.missing] as const],
    ),
  );
  const problems = reports.flatMap((one) => one.problems);
  const notes = reports.flatMap((one) => one.notes);
  if (found.has(SEO) && !missing.has(SEO)) {
    const common = found.get('src/wiki/core/i18n')?.shown;
    problems.push(
      ...seoProblems(found.get(SEO)?.shown, common, code).map((one) => `${SEO}/${code}.ts：${one}`),
    );
  }
  if (terms) {
    const lines = reports.flatMap((one) => one.lines);
    (STRICT.includes(code) ? problems : notes).push(...termProblems(code, lines));
  }
  return { missing, problems, notes, total: reports.reduce((sum, one) => sum + one.total, 0) };
}

/** 取词的代码：src/wiki/ 下除词条、测试和 text-rules.ts 以外的文件。 */
function wikiSources(root: string): string[] {
  return readdirSync(join(root, 'src/wiki'), { recursive: true, encoding: 'utf8' })
    .filter((file) => /\.tsx?$/.test(file) && !/\.test\.|(^|\/)i18n\/|text-rules\.ts$/.test(file))
    .map((file) => readFileSync(join(root, 'src/wiki', file), 'utf8'));
}

/**
 * 哪些键没有代码用到。用到是指代码里有带引号的这个键、有 `.键` 这样的取法，或者有拼键的模板
 * （`page.${页面}`、`${页面}.title`、`${名字}Note`）对得上。
 */
export function unusedWikiKeys(all: readonly string[], sources: readonly string[]): string[] {
  const code = sources.join('\n');
  const prefixes = [...code.matchAll(/`([\w-]+\.)\$\{/g)].map((match) => match[1] ?? '');
  const suffixes = [...code.matchAll(/\$\{[^}`]*\}(\.[\w-]+|[A-Z]\w*)`/g)].map(
    (match) => match[1] ?? '',
  );
  // misc-items 按「条目名.序号」的开头找出一条物品的几句话。
  const numbered = code.includes('startsWith(`${');
  return all.filter((key) => {
    const plain = /^\w+$/.test(key) && new RegExp(`\\.${key}(?![\\w-])`).test(code);
    return !(
      plain ||
      (numbered && /^[A-Z][\w.]*\.\d+$/.test(key)) ||
      code.includes(`'${key}'`) ||
      code.includes(`"${key}"`) ||
      prefixes.some((prefix) => key.startsWith(prefix)) ||
      suffixes.some((suffix) => key.endsWith(suffix))
    );
  });
}

export async function wikiUnused(root: string): Promise<string[]> {
  const sources = wikiSources(root);
  const found: string[] = [];
  // 标题和描述的键由类型按页面名核对，取法是拼出来的。
  for (const dir of wikiDirs(root).filter((one) => one !== SEO)) {
    const all = keys(await english(root, dir));
    found.push(...unusedWikiKeys(all, sources).map((key) => `${dir} 里没人用的键：${key}`));
  }
  return found;
}
