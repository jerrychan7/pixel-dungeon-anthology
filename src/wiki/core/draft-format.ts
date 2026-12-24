// 草稿的格式和检查。新写的句子先放在各分类的 draft.ts（共用标签在 core/draft.ts），定稿以后迁进
// i18n/。每一条写中文、英文；讲规则的句子再写依据的规则文件和这些文件的内容摘要，文件改了检查
// 会失败，看过句子还对不对以后换上新摘要。

import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import type { LanguageCode } from '@shared/languages';
import { placeholders } from './html';

export interface DraftEntry {
  readonly en: string;
  readonly 'zh-Hans': string;
  /** 这句话依据的规则文件（从 src/ 起的路径）和它们的内容摘要。只是标签时不写。 */
  readonly rules?: { readonly files: readonly string[]; readonly digest: string };
}

export type Draft = Readonly<Record<string, DraftEntry>>;

/** 草稿阶段只有简体中文和英文，别的语言显示英文。 */
export function draftText(entry: DraftEntry, language: LanguageCode): string {
  return language === 'zh-Hans' ? entry['zh-Hans'] : entry.en;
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
    const { en, 'zh-Hans': zh, rules } = entry;
    const problems: string[] = [];
    if (en.trim() === '' || zh.trim() === '') {
      problems.push(`${key}：中文或英文是空的`);
    }
    if (placeholders(en).join() !== placeholders(zh).join()) {
      problems.push(`${key}：两种语言的占位符不一样`);
    }
    if (/\d/.test(`${en}${zh}`.replaceAll(/\{[\w.-]+\}/g, ''))) {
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
