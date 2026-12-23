// 画布的位图字体只有 ASCII，遇到别的字会抛错。画在画布上的词条在每种语言里都只能用它有的字。

import { expect, test } from 'vitest';
import { messagesOf } from '@logic/testing/use-language';
import { LATIN_FULL } from '@shared/bitmap-font';
import { LANGUAGE_CODES } from '@shared/languages';
import { en } from './i18n/en';

const tables = LANGUAGE_CODES.map(
  (code) => [code, code === 'en' ? en : messagesOf(code)['logic/items/potions']] as const,
).filter(([, table]) => table !== undefined);

test.each(tables)('%s：药水的飘字只用位图字体里的字', (_code, table) => {
  for (const potion of ['PotionOfMight', 'PotionOfStrength']) {
    const entry: unknown = Reflect.get(Object(table), potion);
    const status: unknown = Reflect.get(Object(entry), 'status') ?? '';
    expect(typeof status).toBe('string');
    expect(Array.from(String(status)).filter((char) => !LATIN_FULL.includes(char))).toEqual([]);
  }
});
