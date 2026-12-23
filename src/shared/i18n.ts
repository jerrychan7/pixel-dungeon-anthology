// 当前语言、词条的类型和造取词函数的办法。词条放在使用它的目录旁的 i18n/ 里。新写的。

import { Utils } from '@shared/Utils';

/** 'test' 是查漏用的：英文原文两边加记号，页面上没有记号的文字就是没迁的。 */
export type Language = 'en' | 'zh' | 'test';

let current: Language = 'en';

export function setLanguage(language: Language): void {
  current = language;
}

export function language(): Language {
  return current;
}

/** 给名词加冠词。只有英文要加。 */
export function indefinite(noun: string): string {
  return current === 'en' ? Utils.indefinite(noun) : noun;
}

/** 中文词条要和英文同样的形状：缺键、多键都编译报错。 */
export type Shape<T> = { [K in keyof T]: T[K] extends string ? string : Shape<T[K]> };

/** 英文的值必须是字面量类型。用 + 拼出来的是 string，参数名会丢。 */
export type AllLiteral<T> = {
  [K in keyof T]: T[K] extends string ? (string extends T[K] ? never : T[K]) : AllLiteral<T[K]>;
};

/** 形如 'PotionOfHealing.apply' 的全部键。 */
export type Leaves<T, P extends string = ''> = {
  [K in keyof T & string]: T[K] extends string ? `${P}${K}` : Leaves<T[K], `${P}${K}.`>;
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

type PlainKey<E> = {
  [K in Leaves<E>]: [Names<At<E, K>>] extends [never] ? K : never;
}[Leaves<E>];

type ParamKey<E> = Exclude<Leaves<E>, PlainKey<E>>;

/** 分成两个重载：键写错时，报错指向键本身，而不是说少传了参数。 */
export interface Translator<E> {
  (key: PlainKey<E>): string;
  <K extends ParamKey<E>>(key: K, params: Record<Names<At<E, K>>, string | number>): string;
}

/**
 * 英文词条的键 → 原版的文件、成员、第几个字符串；本项目自己写的文字写 own 和原因。
 * 一句里有两个以上参数时还要按原版的次序写出参数名，两个参数写反了才能发现。
 */
export type JavaSources<E> = Record<
  Leaves<E>,
  | readonly [file: string, member: string, index?: number, params?: readonly string[]]
  | { readonly own: string }
>;

/** 词条的键 → 中文取自哪个仓库的哪一条，第三项是去掉的后缀；没有照抄时写 own 和原因。 */
export type TranslationSources<E> = Record<
  Leaves<E>,
  | readonly [repo: 'shattered' | 'espd' | 'remixed', key: string, drop?: string]
  | { readonly own: string }
>;

function lookup(table: unknown, key: string): string {
  let node = table;
  for (const part of key.split('.')) {
    node = typeof node === 'object' && node !== null ? Reflect.get(node, part) : undefined;
  }
  if (typeof node !== 'string') {
    throw new RangeError(`t：没有「${key}」这条文字。`);
  }
  return node;
}

export function translator<const E extends object>(tables: {
  readonly en: E & AllLiteral<E>;
  readonly zh: Shape<E>;
}): Translator<E> {
  return (key: string, params: Readonly<Record<string, string | number>> = {}): string => {
    const table: unknown = current === 'zh' ? tables.zh : tables.en;
    const filled = lookup(table, key).replaceAll(/\{(\w+)\}/g, (_match, name: string) => {
      const value = params[name];
      if (value === undefined) {
        throw new RangeError(`t：「${key}」缺参数 ${name}。`);
      }
      return String(value);
    });
    // 记号用方括号：画布的位图字体里有它，飘字不会抛错。
    return current === 'test' ? `[[${filled}]]` : filled;
  };
}
