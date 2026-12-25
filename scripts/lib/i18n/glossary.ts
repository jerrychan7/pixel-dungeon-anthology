// 术语对照表：同一种语言里一个术语只有一种译法。表在 glossary.json，变体在 glossary.<变体>.json 里补充和覆盖；
// 这里读表、核对词条、排成给人看的 Markdown。新写的。

import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { LanguageCode } from '../../../src/shared/languages.ts';

export interface Except {
  /** 语言代码，`*` 是全部语言。 */
  readonly lang: string;
  /** `词条目录:键`，以 * 结尾时按前缀算。 */
  readonly where: string;
  readonly reason: string;
}

export interface TermEntry {
  readonly en: string;
  readonly category: string;
  /** 区分语境的说明，给翻译和核对的人看。 */
  readonly note?: string;
  /** 在英文里找这个术语的正则（不分大小写）；不写时按整词找 en 和它的复数。 */
  readonly pattern?: string;
  /** false：这个词在句子里常是别的意思（水、墙），或者各语言在句子里常换说法，只核对英文整条就是它的词条。 */
  readonly sentences?: false;
  /** 语言 → [定下的译法, 同一译法的其他词形或词干...]。 */
  readonly tr: Readonly<Record<string, readonly string[]>>;
  /**
   * 语言 → 定下的译法从哪里来：`词条目录:键` 是游戏里已经这样译的一条，`仓库 键` 是上游的一条，
   * `自译` 是本项目自己起的。早先加的条目只记了自译的。
   */
  readonly from?: Readonly<Record<string, string>>;
  /** 语言 → 译者要知道的词性、单复数、固定搭配，例如 `阴性`。 */
  readonly grammar?: Readonly<Record<string, string>>;
  /** 语言 → 来源里见过、本项目不用的译法，配译文时换成定下的那个。 */
  readonly replaces?: Readonly<Record<string, readonly string[]>>;
  /** 故意不统一的地方。 */
  readonly except?: readonly Except[];
}

/** 出处一栏里表示本项目自己起的译法。 */
export const OWN = '自译';

/** 这些语言没有词形变化，不按表翻译能严格查出来，接进 lint。其余语言只出报告。 */
export const STRICT: readonly LanguageCode[] = ['zh-Hans', 'zh-Hant', 'ja'];
/** 有词形变化的语言按词干找。 */
const INFLECTED = /^(ru|de|fr|es|pt|it|pl|uk|cs|be|el|nl|sv|hu|tr|eo)/;

const FILE = (variant: string): string =>
  variant === '' ? 'glossary.json' : `glossary.${variant}.json`;

export function glossaryFile(variant: string, dir = import.meta.dirname): string {
  return join(dir, FILE(variant));
}

function read(dir: string, variant: string): TermEntry[] {
  const file = glossaryFile(variant, dir);
  if (!existsSync(file)) {
    throw new Error(`没有术语表 ${file}`);
  }
  const data: unknown = JSON.parse(readFileSync(file, 'utf8'));
  const list: unknown =
    typeof data === 'object' && data !== null ? Reflect.get(data, 'terms') : undefined;
  return Array.isArray(list) ? list.filter(isEntry) : [];
}

function isEntry(value: unknown): value is TermEntry {
  return (
    typeof value === 'object' &&
    value !== null &&
    typeof Reflect.get(value, 'en') === 'string' &&
    typeof Reflect.get(value, 'category') === 'string' &&
    typeof Reflect.get(value, 'tr') === 'object'
  );
}

const idOf = (entry: TermEntry): string => `${entry.category}\n${entry.en.toLowerCase()}`;

/** 变体表里同类别同英文的条目按语言盖住基础表的，别的追加在后面。 */
export function merge(base: readonly TermEntry[], extra: readonly TermEntry[]): TermEntry[] {
  const found = new Map(base.map((entry) => [idOf(entry), entry]));
  for (const entry of extra) {
    const old = found.get(idOf(entry));
    found.set(
      idOf(entry),
      old === undefined
        ? entry
        : {
            ...old,
            ...entry,
            tr: { ...old.tr, ...entry.tr },
            from: { ...old.from, ...entry.from },
            grammar: { ...old.grammar, ...entry.grammar },
            replaces: { ...old.replaces, ...entry.replaces },
            except: [...(old.except ?? []), ...(entry.except ?? [])],
          },
    );
  }
  return [...found.values()];
}

export function glossaryOf(variant = '', dir = import.meta.dirname): TermEntry[] {
  return variant === '' ? read(dir, '') : merge(read(dir, ''), read(dir, variant));
}

function patternOf(entry: TermEntry): RegExp {
  if (entry.pattern !== undefined) {
    return new RegExp(entry.pattern, 'gi');
  }
  const words = entry.en
    .split(/\s+/)
    .map((word) => `${word.replaceAll(/[.*+?^${}()|[\]\\]/g, String.raw`\$&`)}(?:e?s)?`);
  return new RegExp(`(?<![a-z])${words.join(String.raw`\s+`)}(?![a-z])`, 'gi');
}

function stem(form: string): string {
  return form
    .split(/\s+/)
    .map((word) => (word.length > 4 ? word.slice(0, -2) : word))
    .join(' ');
}

/** 译文里有没有用表里的译法。 */
export function uses(lang: string, text: string, forms: readonly string[]): boolean {
  // 按这种语言自己的规则转小写：土耳其语的 İ 对应 i，不能用运行机器的语言。
  const lower = text.toLocaleLowerCase(lang);
  const inflected = INFLECTED.test(lang);
  return forms.some((form) => {
    const wanted = form.toLocaleLowerCase(lang);
    // 词组里每个词都可能变格、变数，逐词按词干加任意词尾找。
    return (
      lower.includes(wanted) ||
      (inflected &&
        new RegExp(
          stem(wanted)
            .split(' ')
            .map((word) => `${word.replaceAll(/[.*+?^${}()|[\]\\]/g, String.raw`\$&`)}\\p{L}*`)
            .join(String.raw`\s+`),
          'u',
        ).test(lower))
    );
  });
}

export interface Line {
  /** `词条目录:键`。 */
  readonly where: string;
  readonly en: string;
  readonly text: string;
}

export interface Violation {
  readonly where: string;
  readonly term: string;
  readonly use: string;
  readonly text: string;
}

function excepted(entry: TermEntry, lang: string, where: string): boolean {
  return (entry.except ?? []).some(
    (one) =>
      (one.lang === '*' || one.lang === lang) &&
      (one.where.endsWith('*') ? where.startsWith(one.where.slice(0, -1)) : one.where === where),
  );
}

/** 长的术语先认，认过的那段英文不再给短的认：Scroll of Upgrade 里的 upgrade 不单独算。 */
export function ordered(entries: readonly TermEntry[]): readonly (readonly [TermEntry, RegExp])[] {
  // 名字类排在机制用词前面：机制用词有自己的正则。
  return entries
    .toSorted(
      (a, b) =>
        Number(a.pattern !== undefined) - Number(b.pattern !== undefined) ||
        b.en.length - a.en.length,
    )
    .map((entry) => [entry, patternOf(entry)] as const);
}

/** 去掉占位符：`{wand}`、`{page.home}` 里的字不是给人看的。 */
function shown(text: string): string {
  return text.replaceAll(/\{[\w.-]*\}/g, ' ');
}

function checkLine(
  lang: string,
  line: Line,
  terms: readonly (readonly [TermEntry, RegExp])[],
): Violation[] {
  let rest = shown(line.en);
  const text = shown(line.text);
  const whole = line.en.trim().toLowerCase();
  const found: Violation[] = [];
  for (const [entry, pattern] of terms) {
    // 跳过的词不占住那段英文，后面更短的术语照样认：句子里的 floor 不是地形，是层。
    if (entry.sentences === false && whole !== entry.en.toLowerCase()) {
      continue;
    }
    const next = rest.replace(pattern, ' \u0000 ');
    if (next === rest) {
      continue;
    }
    rest = next;
    const forms = entry.tr[lang];
    if (forms !== undefined && !uses(lang, text, forms) && !excepted(entry, lang, line.where)) {
      found.push({ where: line.where, term: entry.en, use: forms[0] ?? '', text: line.text });
    }
  }
  return found;
}

export function violations(
  lang: string,
  lines: readonly Line[],
  entries: readonly TermEntry[],
): Violation[] {
  const terms = ordered(entries);
  return lines.flatMap((line) => checkLine(lang, line, terms));
}

const cell = (text: string): string => text.replaceAll('|', String.raw`\|`).replaceAll('\n', ' ');

/** 给懂某种语言的人核对的对照表，按类别分节。 */
export function markdown(entries: readonly TermEntry[], langs: readonly string[]): string {
  const categories = [...new Set(entries.map((entry) => entry.category))];
  return categories
    .flatMap((category) => [
      `## ${category}`,
      '',
      `| 英文 | 说明 | ${langs.join(' | ')} |`,
      `|---|---|${langs.map(() => '---').join('|')}|`,
      ...entries
        .filter((entry) => entry.category === category)
        .map((entry) => {
          const cells = langs.map((lang) => {
            const [use = ''] = entry.tr[lang] ?? [];
            const own = entry.from?.[lang] === OWN ? '（自译）' : '';
            const grammar = entry.grammar?.[lang];
            return cell(`${use}${own}${grammar === undefined ? '' : `；${grammar}`}`);
          });
          return `| ${cell(entry.en)} | ${cell(entry.note ?? '')} | ${cells.join(' | ')} |`;
        }),
      '',
    ])
    .join('\n');
}
