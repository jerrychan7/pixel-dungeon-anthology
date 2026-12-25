// 草稿的格式和检查。新写的句子先放在各分类的 draft.ts（共用标签在 core/draft.ts），定稿以后迁进
// i18n/。每一条写中文、英文；讲规则的句子再写依据的规则文件和这些文件的内容摘要，文件改了检查
// 会失败，看过句子还对不对以后换上新摘要。

import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import type { LanguageCode } from '@shared/languages';
import { placeholders } from './fill';

/** 随数量变的写法，和词条里的复数一样按 Intl.PluralRules 选；数量取占位符 {n} 或 {count}。 */
export interface PluralText {
  readonly one?: string;
  readonly other: string;
}

export interface DraftEntry {
  readonly en: string | PluralText;
  readonly 'zh-Hans': string | PluralText;
  /** 这句话依据的规则文件（从 src/ 起的路径）和它们的内容摘要。只是标签时不写。 */
  readonly rules?: { readonly files: readonly string[]; readonly digest: string };
}

export type Draft = Readonly<Record<string, DraftEntry>>;

/** 草稿阶段只有简体中文和英文，别的语言显示英文。count 用来选单复数。 */
export function draftText(entry: DraftEntry, language: LanguageCode, count?: number): string {
  const shown = language === 'zh-Hans' ? 'zh-Hans' : 'en';
  const text = entry[shown];
  if (typeof text === 'string') {
    return text;
  }
  const one = count !== undefined && new Intl.PluralRules(shown).select(count) === 'one';
  return (one ? text.one : undefined) ?? text.other;
}

function forms(text: string | PluralText): string[] {
  if (typeof text === 'string') {
    return [text];
  }
  return text.one === undefined ? [text.other] : [text.one, text.other];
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

/** 草稿里的问题：缺译、占位符不一致、句子里写了数字、依据的规则文件改过。 */
export function draftProblems(draft: Draft): string[] {
  return Object.entries(draft).flatMap(([key, entry]) => {
    const { rules } = entry;
    const all = [...forms(entry.en), ...forms(entry['zh-Hans'])];
    const problems: string[] = [];
    if (all.some((text) => text.trim() === '')) {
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
