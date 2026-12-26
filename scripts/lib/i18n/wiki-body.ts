// 核对机制说明和打法页各语言的正文（src/wiki/ 下的 .md），对照英文。新写的。
// 英文是 en.md 或 <页名>.en.md，别的语言把 en 换成语言代码。按标题锚点分节，逐节比。
// 译文的第一行是 `<!-- en: 摘要 -->`，记着翻译时对照的那一版英文；简体中文和英文一样写
// `<!-- rules: … -->`，不写这一行。用法见 docs/operations/writing-wiki.md 的「翻译机制说明和打法的正文」。

import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { type LanguageCode, LANGUAGES } from '../../../src/shared/languages.ts';
import { MECHANICS_LANGUAGES } from '../../../src/wiki/core/pages.ts';
import { glossaryOf, type Line, STRICT, type TermEntry, violations } from './glossary.ts';
import { hantProblems, punctuationProblems } from './punctuation.ts';
import { mirroredSymbols } from './tables.ts';

/** 这几种语言的正文是和代码一起写的，不记英文的摘要。 */
export const WITHOUT_DIGEST: readonly LanguageCode[] = ['en', 'zh-Hans'];
/**
 * 简体中文有两处分段和占位符的个数和英文不一样，所以它只比有哪些节和单独成行的标记，不比各节里的
 * 个数、占位符、链接和数字；占位符和锚点由各分类的 category.test.ts 用 markdownProblems 查。术语
 * 不一致的地方只作提示。
 */
const OWN_STRUCTURE: readonly LanguageCode[] = ['zh-Hans'];

const RULES_LINE = /^ *<!-- *rules:.*--> *$/;
const COMMENT_LINE = /^ *<!--.*--> *$/;
const DIGEST_LINE = /^<!-- en: ([0-9a-f]*) -->$/;
const HEADING = /^(#{1,4}) +(.*)$/;
const ANCHOR = / *\{#([a-z0-9-]+)\}$/;
const MARKER = /^(\{table\.\w+\}|\{(?:rules|advice)\} *)$/;

/** 英文正文的摘要：去掉依据文件的注释行，换行统一，行末和文末的空白不算。 */
export function englishDigest(english: string): string {
  const text = english
    .replaceAll('\r\n', '\n')
    .split('\n')
    .filter((line) => !RULES_LINE.test(line))
    .map((line) => line.trimEnd())
    .join('\n')
    .trimEnd();
  return createHash('sha256').update(text).digest('hex').slice(0, 12);
}

export const digestLine = (english: string): string => `<!-- en: ${englishDigest(english)} -->`;

/** 把现在这一版英文的摘要写进译文的第一行。 */
export function withDigest(translation: string, english: string): string {
  const [first = '', ...rest] = translation.split('\n');
  const body = DIGEST_LINE.test(first.trimEnd()) ? rest : [first, ...rest];
  return [digestLine(english), ...body].join('\n');
}

/** 有英文正文的文件，从仓库根算。 */
export function englishBodies(root: string): string[] {
  return readdirSync(join(root, 'src/wiki'), { recursive: true, encoding: 'utf8' })
    .map((file) => file.replaceAll('\\', '/'))
    .filter((file) => /(^|[/.])en\.md$/.test(file))
    .map((file) => `src/wiki/${file}`)
    .toSorted((a, b) => a.localeCompare(b, 'en'));
}

/** 一篇英文正文在另一种语言里的文件名。 */
export const bodyFile = (english: string, code: LanguageCode): string =>
  english.replace(/en\.md$/, `${code}.md`);

// 术语的例外和问题里用的名字：wiki/mechanics/combat、wiki/tactics/bosses。
const pageOf = (english: string): string => english.slice('src/'.length).replace(/[/.]en\.md$/, '');

type Kind = 'heading' | 'paragraph' | 'item' | 'row';

/** 一个标题、一个段落、一个列表项或表格的一行。 */
interface Unit {
  readonly kind: Kind;
  readonly line: number;
  readonly text: string;
}

interface Section {
  /** 第一个标题以前的那一节是空串。 */
  readonly anchor: string;
  readonly depth: number;
  readonly line: number;
  readonly units: Unit[];
  /** 每张表各行的格数，不含分隔行。 */
  readonly tables: number[][];
  /** 单独占一行的 {table.*}、{rules}、{advice}。 */
  readonly markers: string[];
}

interface Numbered {
  readonly line: number;
  readonly text: string;
}

const cellCount = (line: string): number =>
  line
    .trim()
    .replace(/^\||\|$/g, '')
    .split('|').length;

// 空行隔开的一段放进它所在的节。和 components/Markdown.tsx 一样按第一行认它是什么。
function addBlock(section: Section, block: readonly Numbered[]): void {
  const [first] = block;
  if (first === undefined) {
    return;
  }
  if (first.text.startsWith('- ')) {
    const items: Numbered[] = [];
    for (const { line, text } of block) {
      const last = text.startsWith('- ') ? undefined : items.pop();
      items.push(
        last === undefined
          ? { line, text: text.slice(2) }
          : { line: last.line, text: `${last.text} ${text.trim()}` },
      );
    }
    section.units.push(...items.map((item) => ({ kind: 'item' as const, ...item })));
  } else if (first.text.startsWith('|')) {
    const rows = block.filter((_, i) => i !== 1);
    section.tables.push(rows.map(({ text }) => cellCount(text)));
    section.units.push(...rows.map((row) => ({ kind: 'row' as const, ...row })));
  } else {
    section.units.push({
      kind: 'paragraph',
      line: first.line,
      text: block.map(({ text }) => text).join('\n'),
    });
  }
}

function sectionsOf(source: string): Section[] {
  let current: Section = { anchor: '', depth: 0, line: 1, units: [], tables: [], markers: [] };
  const all = [current];
  let block: Numbered[] = [];
  const flush = (): void => {
    addBlock(current, block);
    block = [];
  };
  for (const [i, text] of source.replaceAll('\r\n', '\n').split('\n').entries()) {
    const line = i + 1;
    const heading = HEADING.exec(text.trim());
    if (heading !== null) {
      flush();
      const [, marks = '', rest = ''] = heading;
      current = {
        anchor: ANCHOR.exec(rest)?.[1] ?? '',
        depth: marks.length,
        line,
        units: [{ kind: 'heading', line, text: rest.replace(ANCHOR, '') }],
        tables: [],
        markers: [],
      };
      all.push(current);
    } else if (text.trim() === '' || COMMENT_LINE.test(text)) {
      flush();
    } else if (MARKER.test(text)) {
      flush();
      current.markers.push(text.trim());
    } else {
      block.push({ line, text });
    }
  }
  flush();
  return all;
}

const placeholdersIn = (text: string): string[] => text.match(/\{[\w.-]+\}/g) ?? [];
const targetsIn = (text: string): string[] =>
  [...text.matchAll(/\]\(([^)]*)\)/g)].map((match) => match[1] ?? '');
/** 去掉链接的地址：里面的字不是给人看的。 */
const shown = (text: string): string => text.replaceAll(/\]\([^)]*\)/g, ']');
const numbersIn = (text: string): string[] =>
  shown(text)
    .replaceAll(/\{[\w.-]+\}/g, ' ')
    .match(/\p{Nd}+(?:[.,]\p{Nd}+)?/gu) ?? [];

/** wanted 里有而 found 里没有的，一个抵一个。 */
function without(wanted: readonly string[], found: readonly string[]): string[] {
  const left = [...found];
  return wanted.filter((one) => {
    const at = left.indexOf(one);
    if (at >= 0) {
      left.splice(at, 1);
    }
    return at < 0;
  });
}

type Report = (line: number, message: string) => void;

const lineOf = (section: Section, part: string): number =>
  section.units.find(({ text }) => text.includes(part))?.line ?? section.line;

const COUNTED = [
  ['paragraph', '段落'],
  ['item', '列表项'],
] as const;

function countProblems(en: Section, own: Section, name: string, report: Report): void {
  const count = (section: Section, kind: Kind): number =>
    section.units.filter((unit) => unit.kind === kind).length;
  for (const [kind, word] of COUNTED) {
    if (count(en, kind) !== count(own, kind)) {
      report(own.line, `${name}的${word}有 ${count(own, kind)} 个，英文是 ${count(en, kind)} 个`);
    }
  }
  if (en.tables.length !== own.tables.length) {
    report(own.line, `${name}的表有 ${own.tables.length} 张，英文是 ${en.tables.length} 张`);
    return;
  }
  for (const [i, table] of en.tables.entries()) {
    const rows = own.tables[i] ?? [];
    if (rows.length !== table.length) {
      report(own.line, `${name}第 ${i + 1} 张表有 ${rows.length} 行，英文是 ${table.length} 行`);
    } else if (rows.join() !== table.join()) {
      report(own.line, `${name}第 ${i + 1} 张表的列数和英文不一样`);
    }
  }
}

function markerProblems(en: Section, own: Section, name: string, report: Report): void {
  if (en.markers.join() !== own.markers.join()) {
    const list = (section: Section): string => section.markers.join(' ') || '没有';
    report(own.line, `${name}单独成行的标记和英文不一样：英文是 ${list(en)}，这里是 ${list(own)}`);
  }
}

// 占位符、链接地址、直接写的数字。
function contentProblems(en: Section, own: Section, name: string, report: Report): void {
  const all = (section: Section, get: (text: string) => string[]): string[] =>
    section.units.flatMap(({ text }) => get(text));
  for (const [word, get] of [
    ['占位符', placeholdersIn],
    ['链接地址', targetsIn],
  ] as const) {
    for (const one of without(all(en, get), all(own, get))) {
      report(own.line, `${name}少了${word} ${one}`);
    }
    for (const one of without(all(own, get), all(en, get))) {
      report(lineOf(own, one), `${name}多了${word} ${one}`);
    }
  }
  for (const one of without(all(own, numbersIn), all(en, numbersIn))) {
    report(lineOf(own, one), `${name}直接写了英文没有的数字 ${one}`);
  }
}

function nameOf(section: Section): string {
  return section.anchor === '' ? '开头' : `{#${section.anchor}} 一节`;
}

function structureProblems(en: Section[], own: Section[], inside: boolean, report: Report): void {
  const find = (list: Section[], anchor: string): Section | undefined =>
    list.find((one) => one.anchor === anchor);
  for (const [i, section] of own.entries()) {
    if (i > 0 && section.anchor === '') {
      report(section.line, '标题没有写 {#锚点}');
    } else if (find(own, section.anchor) !== section) {
      report(section.line, `锚点 {#${section.anchor}} 写了两次`);
    } else if (find(en, section.anchor) === undefined) {
      report(section.line, `英文里没有 ${nameOf(section)}`);
    }
  }
  const order = (list: Section[], other: Section[]): string =>
    list.flatMap(({ anchor }) => (find(other, anchor) === undefined ? [] : [anchor])).join();
  if (order(en, own) !== order(own, en)) {
    report(1, `各节的次序和英文不一样：英文是 ${order(en, own)}`);
  }
  for (const section of en) {
    const other = find(own, section.anchor);
    if (other === undefined) {
      report(1, `缺 ${nameOf(section)}`);
      continue;
    }
    const name = nameOf(section);
    if (other.depth !== section.depth) {
      report(other.line, `${name}的标题要写 ${section.depth} 个 #`);
    }
    markerProblems(section, other, name, report);
    if (inside) {
      countProblems(section, other, name, report);
      contentProblems(section, other, name, report);
    }
  }
}

/** 从右往左的语言里，公式的字母旁边有运算符，又没有写在 U+2066、U+2069 中间：整个公式会倒过来。 */
function looseFormula(text: string, code: LanguageCode): boolean {
  return (
    LANGUAGES[code].direction === 'rtl' &&
    /\b[A-Z]\)? *[−÷×+/]|[−÷×+/] *\(?[A-Z]\b/u.test(text.replaceAll(/\u2066[^\u2069]*\u2069/g, ' '))
  );
}

// 一个单元里的标点和用字。
function scriptProblems(code: LanguageCode, unit: Unit, report: Report): void {
  const text = shown(unit.text).replaceAll(/`[^`]*`/g, '');
  if (code === 'zh-Hans' || code === 'zh-Hant') {
    // !!! 是游戏里画在怪物头上的字。
    const marks = punctuationProblems(
      'wiki-body',
      '',
      text.replaceAll('!!!', '').replaceAll(/\{[\w.-]+\}/g, ''),
    );
    for (const mark of marks) {
      report(unit.line, `有半角标点或单个省略号 ${mark}`);
    }
  }
  if (code === 'zh-Hant') {
    for (const word of hantProblems(text)) {
      report(unit.line, `有繁体中文不用的写法 ${word}`);
    }
  }
  if (mirroredSymbols({ text }, code).length > 0 || looseFormula(text, code)) {
    report(
      unit.line,
      '紧挨占位符、数或公式字母的符号会错位，把符号和它一起写在 U+2066、U+2069 中间',
    );
  }
}

// 译文和英文里同一节、同一种、第几个相同的单元配成一对，个数不一样的不配。
function pairs(en: Section[], own: Section[], page: string): (Line & { readonly line: number })[] {
  return own.flatMap((section) => {
    const english = en.find(({ anchor }) => anchor === section.anchor);
    if (english === undefined) {
      return [];
    }
    return (['heading', 'paragraph', 'item', 'row'] as const).flatMap((kind) => {
      const a = english.units.filter((unit) => unit.kind === kind);
      const b = section.units.filter((unit) => unit.kind === kind);
      return a.length === b.length
        ? b.map((unit, i) => ({
            where: `${page}#${section.anchor}:${kind}${i + 1}`,
            en: shown(a[i]?.text ?? ''),
            text: shown(unit.text),
            line: unit.line,
          }))
        : [];
    });
  });
}

export interface BodyInput {
  readonly english: string;
  readonly translation: string;
  readonly code: LanguageCode;
  /** 译文的路径，写在问题里。 */
  readonly file: string;
  /** 术语例外里写的名字，例如 wiki/mechanics/combat。 */
  readonly page: string;
  /** 术语对照表；不给时不核对术语。 */
  readonly glossary?: readonly TermEntry[];
}

export interface BodyReport {
  readonly problems: readonly string[];
  readonly notes: readonly string[];
}

// 第一行记着的英文版本，和不该抄过来的依据文件注释行。
function versionProblems({ english, translation, code }: BodyInput, report: Report): void {
  if (WITHOUT_DIGEST.includes(code)) {
    return;
  }
  const lines = translation.replaceAll('\r\n', '\n').split('\n');
  const found = DIGEST_LINE.exec(lines[0]?.trimEnd() ?? '')?.[1];
  if (found === undefined) {
    report(1, `第一行没有写对照的是哪一版英文：${digestLine(english)}`);
  } else if (found !== englishDigest(english)) {
    report(1, `译文过期：英文改过了。对照现在的英文改好译文以后，第一行写 ${digestLine(english)}`);
  }
  for (const [i, line] of lines.entries()) {
    if (RULES_LINE.test(line)) {
      report(i + 1, '译文不写 rules 注释行');
    }
  }
}

export function checkBody(input: BodyInput): BodyReport {
  const { english, translation, code, file, page } = input;
  const problems: string[] = [];
  const notes: string[] = [];
  const report: Report = (line, message) => problems.push(`${file}:${line}：${message}`);
  versionProblems(input, report);
  const en = sectionsOf(english);
  const own = sectionsOf(translation);
  structureProblems(en, own, !OWN_STRUCTURE.includes(code), report);
  for (const section of own) {
    const source = en.find(({ anchor }) => anchor === section.anchor);
    for (const unit of section.units) {
      scriptProblems(code, unit, report);
      const words = shown(unit.text).replaceAll(/\{[\w.-]+\}/g, ' ');
      if (
        /[a-z]{2}/i.test(words) &&
        source?.units.some(({ text }) => text === unit.text) === true
      ) {
        notes.push(`${file}:${unit.line}：和英文相同`);
      }
    }
  }
  if (input.glossary !== undefined) {
    const paired = pairs(en, own, page);
    const at = new Map(paired.map(({ where, line }) => [where, line]));
    for (const one of violations(code, paired, input.glossary)) {
      const message = `${file}:${at.get(one.where)}：${one.term} 在术语表里是「${one.use}」（例外写 ${one.where}）`;
      (STRICT.includes(code) && !OWN_STRUCTURE.includes(code) ? problems : notes).push(message);
    }
  }
  return { problems, notes };
}

export interface BodiesReport extends BodyReport {
  /** 该有而没有的译文文件。 */
  readonly missing: readonly string[];
}

/**
 * 一种语言的全部正文。explicit 为真时（只查这一种语言）缺的文件都算；否则只有
 * core/pages.ts 的 MECHANICS_LANGUAGES 里的语言缺了才算。
 */
export function checkBodies(root: string, code: LanguageCode, explicit: boolean): BodiesReport {
  const missing: string[] = [];
  const reports: BodyReport[] = [];
  const glossary = glossaryOf();
  for (const source of englishBodies(root)) {
    const file = bodyFile(source, code);
    if (!existsSync(join(root, file))) {
      if (explicit || MECHANICS_LANGUAGES.includes(code)) {
        missing.push(file);
      }
      continue;
    }
    reports.push(
      checkBody({
        english: readFileSync(join(root, source), 'utf8'),
        translation: readFileSync(join(root, file), 'utf8'),
        code,
        file,
        page: pageOf(source),
        glossary,
      }),
    );
  }
  return {
    missing,
    problems: reports.flatMap((one) => one.problems),
    notes: reports.flatMap((one) => one.notes),
  };
}
