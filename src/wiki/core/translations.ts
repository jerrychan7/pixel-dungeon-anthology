// 把各目录 i18n/ 里的词条合成页面用的条目：每个键一项，里面是这句话的各种语言。wiki 的词条不进游戏的
// 语言 JSON，页面是打包时生成的，所以这里直接引入全部语言。新写的。

import { isPlural, LANGUAGE_CODES, type LanguageCode } from '@shared/languages';
import type { Leaves, PluralForms } from '@shared/i18n';
import type { DraftEntry, PluralText, RuleGroup } from './draft-format';

/**
 * 一种语言的词条文件要满足的类型。缺键是允许的，页面上显示英文；多键编译报错。英文是一句话的键，
 * 译文可以按数量写几种形式（句子里有 {n} 或 {count} 时）。缺哪些键、占位符对不对由 check-i18n 查。
 */
export type WikiTranslation<E> = {
  readonly [K in keyof E]?: E[K] extends string | PluralForms
    ? string | PluralText
    : WikiTranslation<E[K]>;
};

/** 只在本地预览里生成的分类，不算进一种语言是否译完。 */
const PREVIEW = 'wiki/example';

const ENGLISH = import.meta.glob<unknown>('../**/i18n/en.ts', { eager: true, import: 'en' });
const TRANSLATED = import.meta.glob<unknown>(
  ['../**/i18n/*.ts', '!../**/i18n/en.ts', '!../**/i18n/sources.ts', '!../**/i18n/*.sources.ts'],
  { eager: true, import: 'default' },
);

/** 从本文件起的路径 → 词条目录从 src/ 起、不带 /i18n 的路径，和文件名。 */
function placeOf(path: string): { scope: string; name: string } {
  const [, scope = '', name = ''] =
    /^\/src\/(.*)\/i18n\/(.*)\.ts$/.exec(new URL(path, 'file:///src/wiki/core/').pathname) ?? [];
  return { scope, name };
}

/** 键 → 这一项。复数词条是一项。 */
function flatten(node: unknown, prefix = ''): [string, string | PluralText][] {
  if (typeof node === 'string') {
    return [[prefix, node]];
  }
  if (isPlural(node)) {
    return [[prefix, { ...node, other: node['other'] ?? '' }]];
  }
  if (typeof node !== 'object' || node === null) {
    return [];
  }
  return Object.entries(node).flatMap(([key, value]: [string, unknown]) =>
    flatten(value, prefix === '' ? key : `${prefix}.${key}`),
  );
}

/** 语言和词条目录 → 这种语言在那个目录译了的键。 */
const translations = new Map<string, ReadonlyMap<string, string | PluralText>>(
  Object.entries(TRANSLATED).map(([path, messages]) => {
    const { scope, name } = placeOf(path);
    return [`${name} ${scope}`, new Map(flatten(messages))];
  }),
);

/**
 * scope 这个目录的全部条目。en 是它的英文词条，rules 写哪些键依据哪些规则文件。返回的对象用带点号的
 * 完整键取。
 */
export function wikiTexts<E>(
  scope: string,
  en: E,
  rules: readonly RuleGroup[] = [],
): Record<Leaves<E>, DraftEntry> {
  const entries = new Map(
    flatten(en).map(([key, english]) => {
      const texts = LANGUAGE_CODES.flatMap((code) => {
        const text = translations.get(`${code} ${scope}`)?.get(key);
        return text === undefined ? [] : [[code, text] as const];
      });
      return [key, { ...Object.fromEntries(texts), en: english }];
    }),
  );
  const table = new Map<string, object>(entries);
  for (const { files, digest, keys } of rules) {
    for (const key of keys) {
      const entry = entries.get(key);
      if (entry === undefined) {
        throw new Error(`${scope} 的 text-rules.ts 里的 ${key} 不是这个目录的键。`);
      }
      table.set(key, { ...entry, rules: { files, digest } });
    }
  }
  // 键和值都是上面按 en 拼出来的；简体中文缺键由 check-i18n 查。
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  return Object.fromEntries(table) as Record<Leaves<E>, DraftEntry>;
}

/**
 * wiki 的词条在这种语言里是不是一条不缺。只看 i18n/ 里的词条：机制说明和打法的 Markdown 本来只有
 * 英文和简体中文，不算在内。
 */
export function wikiComplete(language: LanguageCode): boolean {
  return (
    language === 'en' ||
    Object.entries(ENGLISH).every(([path, en]) => {
      const { scope } = placeOf(path);
      const found = translations.get(`${language} ${scope}`);
      return scope === PREVIEW || flatten(en).every(([key]) => found?.has(key) === true);
    })
  );
}
