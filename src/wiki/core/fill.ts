// 草稿句子里的占位符，写成 {name}。

import type { JSX } from '@solidjs/web';
import type { TextValues } from './page-context';

/** 按占位符拆开句子，逐段填值。缺值时抛错。 */
export function fill(template: string, values: TextValues): JSX.Element[] {
  return template.split(/\{([\w.-]+)\}/).map((piece, i) => {
    if (i % 2 === 0) {
      return piece;
    }
    if (!Object.hasOwn(values, piece)) {
      throw new Error(`「${template}」的占位符 {${piece}} 没有值。`);
    }
    return values[piece];
  });
}

/** 句子里用到的占位符名字，去掉重复、排好序。 */
export function placeholders(template: string): string[] {
  return [...new Set([...template.matchAll(/\{([\w.-]+)\}/g)].map((m) => m[1] ?? ''))].toSorted(
    (a, b) => a.localeCompare(b, 'en'),
  );
}
