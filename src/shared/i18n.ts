// 当前语言、词条的类型和造取词函数的办法。词条放在使用它的目录旁的 i18n/ 里。新写的。
// 英文词条随代码打进主程序；别的语言在运行时整份交进来（见 setLanguage）。

import { present } from '@shared/at';
import { Utils } from '@shared/Utils';
import {
  isPlural,
  LANGUAGES,
  type Direction,
  type LanguageCode,
  languageInfo,
} from '@shared/languages';

/** 'test' 是查漏用的：英文原文两边加记号，页面上没有记号的文字就是没迁的。 */
export type Language = LanguageCode | 'test';

/** 一种语言的全部译文：词条目录（例如 'logic/items/potions'）→ 和那个目录的 en.ts 同形状的词条。 */
export type Messages = Readonly<Record<string, unknown>>;

let current: Language = 'en';
let messages: Messages = {};

/** 不给 table 时没有任何译文，显示英文。 */
export function setLanguage(language: Language, table: Messages = {}): void {
  current = language;
  messages = table;
  produced.clear();
}

// 未完成的语言里，取过的短译文 → 同一条的英文。整句退回英文时用它把填进去的名字换回英文。
// 同一个译文对应几个英文时记最后一次取的：名字一般就在拼句子之前取。
const produced = new Map<string, string>();

/** 名字不会比这更长；更长的是说明和整句，不记。 */
const LONGEST_NAME = 80;

/** 填进去的是名字或一个词的参数。别的参数是数字或整句，原样填。 */
const NAME_PARAMS: ReadonlySet<string> = new Set([
  'attacker',
  'badge',
  'boss',
  'className',
  'color',
  'defender',
  'enemy',
  'gem',
  'glyph',
  'hero',
  'item',
  'mob',
  'name',
  'plant',
  'result',
  'rune',
  'status',
  'target',
  'trap',
  'verb',
  'wand',
  'way',
  'weapon',
  'wood',
]);

// 物品名后面的强化等级、数量和力量要求。
const ITEM_SUFFIX = /(?:[+-]\d+)?(?: x\d+)?(?: :\d+\??)?$/;

// 换语言以后要把写过的句子照样再拼一遍（地牢日志用）。recordText 执行期间 steps 不是 null：
// t 和下面几个改字的函数不返回文字，而是把「用了哪条词、填了什么」记进 steps，返回带编号的记号。
// 调用处把记号当普通文字拼接。记号用 Unicode 的私有区字符，词条里没有它们。
let steps: (() => string)[] | null = null;
const MARK = /\uE000(\d+)\uE001/;

/** 带记号的字符串换成函数：调用时把每个记号换成那一步按当时的语言得到的文字。 */
function rebuild(marked: string, from: readonly (() => string)[]): () => string {
  const pieces = marked.split(MARK);
  return () =>
    pieces
      .map((piece, index) =>
        index % 2 === 0 ? piece : present(from[Number(piece)], '记下的取词步骤')(),
      )
      .join('');
}

/** 只在 recordText 执行期间调用：记下「对这几段文字做 transform」，返回代表结果的记号。 */
function note(transform: (...texts: string[]) => string, ...marked: string[]): string {
  const log = present(steps, '正在记的取词步骤');
  const inputs = marked.map((text) => rebuild(text, log));
  const index = log.push(() => transform(...inputs.map((input) => input()))) - 1;
  return `\uE000${index}\uE001`;
}

/**
 * 执行 write，记下它拼文字时用了哪些词条、填了什么。返回的函数每次调用时按那时的语言拼出这段
 * 文字，不再读游戏里的对象：名字、数量、鉴定状态都是执行 write 那一刻的。
 * write 只能取词和拼字符串，不能改游戏状态、不能用随机数，因为调用处还会另外执行它一次。
 * write 里在 t 之外取好的现成文字原样记着，换语言时不变。
 */
export function recordText(write: () => string): () => string {
  const outer = steps;
  const own: (() => string)[] = [];
  steps = own;
  try {
    return rebuild(write(), own);
  } finally {
    steps = outer;
  }
}

/**
 * full 是 name 后面接了强化等级、数量、力量要求的整个物品名。从右往左时把接上去的每一段固定成
 * 从左往右，不然 +1、:11 显示成 1+、11:。别的语言和按英文拼的名字原样返回。
 */
export function keepSuffixLtr(full: string, name: string): string {
  if (steps !== null) {
    return note((text = '', base = '') => keepSuffixLtr(text, base), full, name);
  }
  return textDirection() === 'rtl'
    ? name + full.slice(name.length).replaceAll(/\S+/g, '\u2066$&\u2069')
    : full;
}

// 隔离符只管显示：查英文用的键和要查的名字都去掉它们，按英文拼的整句里也不留。
function withoutIsolates(text: string): string {
  return text.replaceAll(/[\u2066-\u2069]/g, '');
}

/** 找不到对应的英文时原样返回。 */
function englishName(text: string): string {
  const shown = withoutIsolates(text);
  const suffix = ITEM_SUFFIX.exec(shown)?.[0] ?? '';
  const name = shown.slice(0, shown.length - suffix.length);
  const exact = produced.get(name);
  if (exact !== undefined) {
    return exact + suffix;
  }
  // 句首或标题里的名字改过首字母大写。
  const first = name.charAt(0).toLocaleLowerCase(current === 'test' ? 'en' : current);
  const lower = produced.get(first + name.slice(1));
  return lower === undefined ? shown : Utils.capitalize(lower) + suffix;
}

function englishParams(params: Values): Values {
  return Object.fromEntries(
    Object.entries(params).map(([name, value]) => [
      name,
      typeof value === 'string' && NAME_PARAMS.has(name) ? englishName(value) : value,
    ]),
  );
}

export function language(): Language {
  return current;
}

/**
 * 给玩家看的全大写文字。按当前语言转：土耳其语的 i 是 İ，希腊语全大写不带重音。
 * 只用在显示上；进存档、拿来比较的文字不随语言变。
 */
export function upperShown(text: string): string {
  return text.toLocaleUpperCase(current === 'test' ? 'en' : current);
}

/**
 * 给玩家看的文字首字母大写，做法同原版的 Utils.capitalize，只多认土耳其语的 i 和荷兰语开头的
 * ij（两个字母一起大写）。
 * 不用 toLocaleUpperCase：希腊语首字母要留着重音。
 */
export function capitalizeShown(text: string): string {
  // 没有名字可显示时原样返回；Utils.capitalize 遇空串会抛错。
  if (text === '') {
    return text;
  }
  if (steps !== null) {
    return note((value = '') => capitalizeShown(value), text);
  }
  // 从右往左的语言里开头可能是隔离符，要大写的是它后面的字。
  const isolates = /^[\u2066-\u2068]+/.exec(text)?.[0] ?? '';
  if (isolates !== '') {
    return isolates + capitalizeShown(text.slice(isolates.length));
  }
  if (current === 'nl' && text.startsWith('ij')) {
    return `IJ${text.slice(2)}`;
  }
  return current === 'tr' && text.startsWith('i') ? `İ${text.slice(1)}` : Utils.capitalize(text);
}

// 查漏用的 test 语言按哪个方向排版。地址里写 ?lang=test&dir=rtl 时是 rtl，只用来看版面。
let testDirection: Direction = 'ltr';

export function setTestDirection(direction: Direction): void {
  testDirection = direction;
}

/** 当前语言的书写方向。页面根元素的 dir 跟着它，见 apply-language.ts。 */
export function textDirection(): Direction {
  return current === 'test' ? testDirection : LANGUAGES[current].direction;
}

/**
 * 一张文字表：读第几项时才调用那一项的函数取词。
 * 给静态字段用，加载模块时不取词，读表的代码照旧当字符串数组用。
 */
export function lazyTexts(texts: readonly (() => string)[]): readonly string[] {
  const table: string[] = [];
  texts.forEach((get, index) => {
    Object.defineProperty(table, index, { get, enumerable: true });
  });
  return table;
}

/** 按英文运行一段代码，完了换回原来的语言。存进存档的整句用它拼。 */
export function withEnglish<T>(run: () => T): T {
  const previous = current;
  current = 'en';
  try {
    return run();
  } finally {
    current = previous;
  }
}

// 因为缺译文退回英文的次数。
let misses = 0;

/**
 * 按当前语言拼一句话。用到的任何一条文字缺译文时返回 null，调用处整句改用别的办法，
 * 免得英文句子里夹着译出来的名字。
 */
export function fullyTranslated<T>(run: () => T): T | null {
  const before = misses;
  const result = run();
  return misses === before ? result : null;
}

/** 去掉隔离符。画布按位图字体一个字一个字地画，字体里没有它们。 */
export function stripIsolates(text: string): string {
  return text.replaceAll(/[\u2066-\u2069]/g, '');
}

/** 给名词加冠词。只有英文要加。 */
export function indefinite(noun: string): string {
  if (steps !== null) {
    return note((value = '') => indefinite(value), noun);
  }
  return current === 'en' ? Utils.indefinite(noun) : noun;
}

/**
 * 只有显示英文句子时才把首字母大写：当前语言是英文、查漏用的 test，或还没译完的语言。
 * 用于填进句子中间、英文里要大写而别的语言按词条写法的名字。
 */
export function capitalizeInEnglish(text: string): string {
  if (steps !== null) {
    return note((value = '') => capitalizeInEnglish(value), text);
  }
  return current === 'test' || current === 'en' || !languageInfo(current).complete
    ? capitalizeShown(text)
    : text;
}

function isObject(value: unknown): value is Readonly<Record<string, unknown>> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isTree(value: unknown): boolean {
  return typeof value === 'string' || (isObject(value) && Object.values(value).every(isTree));
}

/** 核对读到的 JSON：是一层层对象，最里面全是字符串。不是时返回 null。多键、缺键不在这里管。 */
export function parseMessages(data: unknown): Messages | null {
  return isObject(data) && isTree(data) ? data : null;
}

type Category = 'zero' | 'one' | 'two' | 'few' | 'many' | 'other';

/** 英文的复数词条。 */
export interface PluralForms {
  readonly one: string;
  readonly other: string;
}

type Required<C extends LanguageCode> = (typeof LANGUAGES)[C]['plurals'][number];

/** 完整语言的词条要和英文同样的形状：缺键、多键都编译报错。复数词条按这种语言的形式写齐。 */
export type Shape<T, C extends LanguageCode = 'zh-Hans'> = {
  [K in keyof T]: T[K] extends string
    ? string
    : T[K] extends PluralForms
      ? Record<Required<C>, string> & Partial<Record<Category, string>>
      : Shape<T[K], C>;
};

/** 没译完的语言可以缺键，不能多键。语言表里现在没有这样的语言，加新语言时会有。 */
export type PartialShape<T> = {
  [K in keyof T]?: T[K] extends string
    ? string
    : T[K] extends PluralForms
      ? Partial<Record<Category, string>> & { readonly other: string }
      : PartialShape<T[K]>;
};

/** 一种语言的词条文件要满足的类型：语言表里标了完整的缺键报错，未完成的只有多键报错。 */
export type Translation<T, C extends LanguageCode> = (typeof LANGUAGES)[C]['complete'] extends true
  ? Shape<T, C>
  : PartialShape<T>;

/** 英文的值必须是字面量类型。用 + 拼出来的是 string，参数名会丢。 */
export type AllLiteral<T> = {
  [K in keyof T]: T[K] extends string ? (string extends T[K] ? never : T[K]) : AllLiteral<T[K]>;
};

/** 形如 'PotionOfHealing.apply' 的全部键。复数词条算一个键。 */
export type Leaves<T, P extends string = ''> = {
  [K in keyof T & string]: T[K] extends string | PluralForms
    ? `${P}${K}`
    : Leaves<T[K], `${P}${K}.`>;
}[keyof T & string];

/** 出处按每个字符串写，所以复数词条分成 .one 和 .other 两条。 */
export type StringKeys<T, P extends string = ''> = {
  [K in keyof T & string]: T[K] extends string ? `${P}${K}` : StringKeys<T[K], `${P}${K}.`>;
}[keyof T & string];

type At<T, K> = K extends `${infer H}.${infer R}`
  ? H extends keyof T
    ? At<T[H], R>
    : never
  : K extends keyof T
    ? T[K]
    : never;

/** 模板里 {名字} 的名字。 */
type Names<S> = S extends `${string}{${infer N}}${infer R}` ? N | Names<R> : never;

type EntryNames<S> = S extends PluralForms
  ? Names<S['one']> | Names<S['other']> | 'count'
  : Names<S>;

type PlainKey<E> = {
  [K in Leaves<E>]: [EntryNames<At<E, K>>] extends [never] ? K : never;
}[Leaves<E>];

type ParamKey<E> = Exclude<Leaves<E>, PlainKey<E>>;

/** 复数词条靠 count 选形式，它必须是数字。 */
type Params<S> = Record<EntryNames<S>, string | number> &
  (S extends PluralForms ? { count: number } : unknown);

/** 分成两个重载：键写错时，报错指向键本身，而不是说少传了参数。 */
export interface Translator<E> {
  (key: PlainKey<E>): string;
  <K extends ParamKey<E>>(key: K, params: Params<At<E, K>>): string;
}

/**
 * 英文词条的键 → 原版的文件、成员、第几个字符串；本项目自己写的文字写 own 和原因。
 * 一句里有两个以上参数时还要按原版的次序写出参数名，两个参数写反了才能发现。
 */
export type JavaSources<E> = Record<
  StringKeys<E>,
  | readonly [file: string, member: string, index?: number, params?: readonly string[]]
  | { readonly own: string }
>;

type Repository = 'shattered' | 'espd' | 'remixed';

/** 以某个仓库的某一条为底改过字：edits 依次把原译文里的一段换掉，改完要和词条一致。 */
export interface EditedSource {
  readonly from: readonly [repo: Repository, key: string];
  readonly edits?: readonly (readonly [before: string, after: string])[];
  readonly reason: string;
}

/**
 * 词条的键 → 译文取自哪个仓库的哪一条，第三项是去掉的后缀；取来改过字，或者没有套用更高次序仓库里
 * 同一句英文的译法时写 EditedSource；三个仓库里没有可用的、自己写的写 own 和原因。
 */
export type TranslationSources<E> = Partial<
  Record<
    StringKeys<E> | `${Leaves<E>}.${Category}`,
    | readonly [repo: Repository, key: string, drop?: string]
    | EditedSource
    | { readonly own: string }
  >
>;

function lookup(table: unknown, key: string): unknown {
  let node = table;
  for (const part of key.split('.')) {
    node = isObject(node) && Object.hasOwn(node, part) ? node[part] : undefined;
  }
  return node;
}

type Values = Readonly<Record<string, string | number>>;

/** 按数量从一个词条里取模板。取不到返回 undefined。 */
function template(node: unknown, rules: LanguageCode, params: Values): string | undefined {
  if (typeof node === 'string') {
    return node;
  }
  const count = params['count'];
  if (!isPlural(node) || typeof count !== 'number') {
    return undefined;
  }
  return node[new Intl.PluralRules(rules).select(count)] ?? node['other'];
}

const PLACEHOLDER = /\{(\w+)\}/g;

/** 译文里要的参数调用处都给了。没给全说明译文和程序版本不一致。 */
function fits(text: string, params: Values): boolean {
  return [...text.matchAll(PLACEHOLDER)].every(([, name = '']) => Object.hasOwn(params, name));
}

/** 从右往左的语言里，填进去的文字两边加隔离符（FSI、PDI），它自己的方向不影响整句的次序。 */
function fill(key: string, text: string, params: Values, isolate: boolean): string {
  return text.replaceAll(PLACEHOLDER, (_match, name: string) => {
    const value = params[name];
    if (value === undefined) {
      throw new RangeError(`t：「${key}」缺参数 ${name}。`);
    }
    return isolate ? `\u2068${value}\u2069` : String(value);
  });
}

// 整句以句末标点结尾。后面可能跟着引号或括号。
// `;)` 和 `:` 是关于页里两行的结尾。
const SENTENCE_END = /(?:[.!?…]["'”)\]]*|;\)|:)$/;

/**
 * 从右往左的语言里退回英文的整句，每一行两边加隔离符：拼在译文旁边时，它行末的标点仍在
 * 英文的右端。名字和词不加，它们还要拿来拼别的句子。
 */
function isolateLines(text: string): string {
  return text
    .split('\n')
    .map((line) => (SENTENCE_END.test(line) ? `\u2068${line}\u2069` : line))
    .join('\n');
}

/** 退回英文或查漏用的语言里，交出去的样子。 */
function fallback(filled: string): string {
  // 记号用方括号：画布的位图字体里有它，飘字不会抛错。
  if (current === 'test') {
    return `[[${filled}]]`;
  }
  return current !== 'en' && LANGUAGES[current].direction === 'rtl' ? isolateLines(filled) : filled;
}

/** scope 是这个词条目录从 src/ 起、不带 /i18n 的路径，译文按它查。 */
export function translator<const E extends object>(
  scope: string,
  en: E & AllLiteral<E>,
): Translator<E> {
  const say = (key: string, params: Values = {}): string => {
    if (steps !== null) {
      // 填进去的文字可能带着记号，按语言重拼时要先拼它们。数字原样记。
      const texts = Object.entries(params).filter(
        (entry): entry is [string, string] => typeof entry[1] === 'string',
      );
      return note(
        (...values) =>
          say(key, {
            ...params,
            ...Object.fromEntries(texts.map(([name], index) => [name, values[index] ?? ''])),
          }),
        ...texts.map(([, value]) => value),
      );
    }
    if (current !== 'en' && current !== 'test') {
      const table = Object.hasOwn(messages, scope) ? messages[scope] : undefined;
      const translated = template(lookup(table, key), current, params);
      if (translated !== undefined && fits(translated, params)) {
        const result = fill(key, translated, params, LANGUAGES[current].direction === 'rtl');
        if (!languageInfo(current).complete && result.length <= LONGEST_NAME) {
          const original = template(lookup(en, key), 'en', params);
          if (original !== undefined) {
            produced.set(
              withoutIsolates(result),
              fill(key, original, englishParams(params), false),
            );
          }
        }
        return result;
      }
    }
    if (current !== 'en' && current !== 'test') {
      misses += 1;
    }
    const english = template(lookup(en, key), 'en', params);
    if (english === undefined) {
      throw new RangeError(`t：没有「${key}」这条文字。`);
    }
    const filled = fill(key, english, current === 'test' ? params : englishParams(params), false);
    return fallback(filled);
  };
  return say;
}
