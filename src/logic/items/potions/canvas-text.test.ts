// 画布的位图字体只有 ASCII，遇到别的字会抛错。画在画布上的词条在两种语言里都只能用它有的字。

import { expect, test } from 'vitest';
import { LATIN_FULL } from '@shared/bitmap-font';
import { en } from './i18n/en';
import { zh } from './i18n/zh';

test.each([en, zh])('药水的飘字只用位图字体里的字', (table) => {
  const { PotionOfMight, PotionOfStrength } = table;
  for (const text of [PotionOfMight.status, PotionOfStrength.status]) {
    expect(Array.from(text).filter((char) => !LATIN_FULL.includes(char))).toEqual([]);
  }
});
