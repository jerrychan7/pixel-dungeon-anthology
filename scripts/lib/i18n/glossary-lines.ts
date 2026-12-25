// 把各目录的词条整理成术语核对要的「英文、译文」对，并读写已知不符合的记录。新写的。

import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { LANGUAGE_CODES, type LanguageCode } from '../../../src/shared/languages.ts';
import { defaultExport, english } from './bundle.ts';
import { type Line, STRICT, type TermEntry, type Violation, violations } from './glossary.ts';
import { i18nDirs, leaves, scopeOf } from './tables.ts';

export const BASELINE = join(import.meta.dirname, 'glossary-remaining.json');

/** 语言 → 这种语言在这些目录里译了的每一条。复数的某种形式英文里没有时，和英文的 other 比。 */
export async function translatedLines(
  root: string,
  dirs: readonly string[] = i18nDirs(root),
): Promise<Map<LanguageCode, Line[]>> {
  const found = new Map<LanguageCode, Line[]>();
  for (const dir of dirs) {
    const en = new Map(leaves(await english(root, dir)));
    for (const code of LANGUAGE_CODES.filter((one) => one !== 'en')) {
      const file = join(root, dir, `${code}.ts`);
      if (!existsSync(file)) {
        continue;
      }
      const lines = leaves(await defaultExport(file)).map(([key, text]): Line => ({
        where: `${scopeOf(dir)}:${key}`,
        en: en.get(key) ?? en.get(key.replace(/[^.]*$/, 'other')) ?? '',
        text,
      }));
      found.set(code, [...(found.get(code) ?? []), ...lines]);
    }
  }
  return found;
}

export function idOf(lang: string, one: Violation): string {
  return `${lang} ${one.where} ${one.term}`;
}

/** 和记录对比：多出来的是新的不一致；记录里有、现在没有的要从记录里删掉。 */
export function compareBaseline(
  known: readonly string[],
  lines: ReadonlyMap<string, readonly Line[]>,
  entries: readonly TermEntry[],
): { more: { lang: string; violation: Violation }[]; gone: string[] } {
  const left = new Set(known);
  const more = STRICT.flatMap((lang) =>
    violations(lang, lines.get(lang) ?? [], entries).flatMap((violation) =>
      left.delete(idOf(lang, violation)) ? [] : [{ lang, violation }],
    ),
  );
  return { more, gone: [...left] };
}

export function readBaseline(): string[] {
  const data: unknown = JSON.parse(readFileSync(BASELINE, 'utf8'));
  return Array.isArray(data) ? data.filter((one) => typeof one === 'string') : [];
}
