// 为 wiki 新写的文字的格式和检查。词条在各分类的 i18n/（共用标签在 core/i18n/），各分类的 draft.ts 用
// translations.ts 的 wikiTexts 把它们合成条目。讲规则的句子在 text-rules.ts 里写依据的规则文件和这些
// 文件的内容摘要，文件改了检查会失败，看过句子还对不对以后换上新摘要；摘要不随语言重复写。

import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import type { LanguageCode } from '@shared/languages';
import { placeholders } from './fill';

/** 随数量变的写法，和词条里的复数一样按 Intl.PluralRules 选；数量取占位符 {n} 或 {count}。 */
export interface PluralText {
  readonly zero?: string;
  readonly one?: string;
  readonly two?: string;
  readonly few?: string;
  readonly many?: string;
  readonly other: string;
}

/** 一句话的各种语言。没有某种语言时显示英文。 */
export type DraftEntry = Readonly<Partial<Record<LanguageCode, string | PluralText>>> & {
  readonly en: string | PluralText;
  readonly 'zh-Hans': string | PluralText;
  /** 这句话依据的规则文件（从 src/ 起的路径）和它们的内容摘要。只是标签时不写。 */
  readonly rules?: { readonly files: readonly string[]; readonly digest: string };
};

export type Draft = Readonly<Record<string, DraftEntry>>;

/** text-rules.ts 里的一项：这几个键依据同样的规则文件。 */
export interface RuleGroup {
  readonly files: readonly string[];
  readonly digest: string;
  readonly keys: readonly string[];
}

/** 这种语言没有这一句时用英文。count 用来选单复数。 */
export function draftText(entry: DraftEntry, language: LanguageCode, count?: number): string {
  const shown = entry[language] === undefined ? 'en' : language;
  const text = entry[shown] ?? entry.en;
  if (typeof text === 'string') {
    return text;
  }
  const form = count === undefined ? 'other' : new Intl.PluralRules(shown).select(count);
  return text[form] ?? text.other;
}

function forms(text: string | PluralText): string[] {
  if (typeof text === 'string') {
    return [text];
  }
  return Object.values(text).map(String);
}

const SRC = fileURLToPath(new URL('../../', import.meta.url));

/** 几个规则文件内容的摘要。 */
export function digestOf(files: readonly string[]): string {
  const hash = createHash('sha256');
  for (const file of files.toSorted((a, b) => a.localeCompare(b, 'en'))) {
    hash.update(file);
    hash.update('\0');
    hash.update(readFileSync(SRC + file, 'utf8').replaceAll('\r\n', '\n'));
    hash.update('\0');
  }
  return hash.digest('hex').slice(0, 12);
}

/** 英文和简体中文的问题：缺一种、占位符不一致、句子里写了数字；以及依据的规则文件改过。 */
export function draftProblems(draft: Draft): string[] {
  return Object.entries(draft).flatMap(([key, entry]) => {
    const { rules } = entry;
    const all = [...forms(entry.en), ...forms(entry['zh-Hans'])];
    const problems: string[] = [];
    // marks.space 是两个句子之间的字符，中文本来就是空串。
    if (key !== 'marks.space' && all.some((text) => text.trim() === '')) {
      problems.push(`${key}：中文或英文是空的`);
    }
    if (new Set(all.map((text) => placeholders(text).join())).size > 1) {
      problems.push(`${key}：两种语言或单复数两种写法的占位符不一样`);
    }
    if (/\d/.test(all.join(' ').replaceAll(/\{[\w.-]+\}/g, ''))) {
      problems.push(`${key}：新写的句子里不写数字，数字用占位符从取数结果填`);
    }
    if (rules !== undefined) {
      const now = digestOf(rules.files);
      if (now !== rules.digest) {
        problems.push(
          `${key}：依据的规则文件改过（${rules.files.join('、')}），核对这句话以后把 digest 改成 '${now}'`,
        );
      }
    }
    return problems;
  });
}
