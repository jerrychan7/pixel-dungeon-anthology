// 词条句子里的占位符，写成 {name}。

import { capitalizeShown } from '@shared/i18n';
import type { JSX } from '@solidjs/web';
import type { TextValues } from './page-context';

// 前面这段话写完以后，接下去的词是一句的开头。
const startsSentence = (before: string, first: boolean): boolean =>
  (first && before === '') || /(?:[.!?]\s+|。)$/.test(before);

/**
 * 按占位符拆开句子，逐段填值。缺值时抛错。填在句首的文字首字母大写：职业名这类词在句子中间按
 * 小写传进来。
 */
export function fill(template: string, values: TextValues): JSX.Element[] {
  const pieces = template.split(/\{([\w.-]+)\}/);
  return pieces.map((piece, i) => {
    if (i % 2 === 0) {
      return piece;
    }
    if (!Object.hasOwn(values, piece)) {
      throw new Error(`「${template}」的占位符 {${piece}} 没有值。`);
    }
    const value = values[piece];
    return typeof value === 'string' && startsSentence(pieces[i - 1] ?? '', i === 1)
      ? capitalizeShown(value)
      : value;
  });
}

/** 句子里用到的占位符名字，去掉重复、排好序。 */
export function placeholders(template: string): string[] {
  return [...new Set([...template.matchAll(/\{([\w.-]+)\}/g)].map((m) => m[1] ?? ''))].toSorted(
    (a, b) => a.localeCompare(b, 'en'),
  );
}
