// 设置里的语言按钮用界面字体写当前语言自己的名字，这里查每种语言的界面字体有这些字。新写的。

import { expect, test } from 'vitest';
import { present } from '../../../src/shared/at.ts';
import { LANGUAGE_CODES, LANGUAGES } from '../../../src/shared/languages.ts';
import { pixelLanguage } from '../../../src/shared/pixel-font.ts';
import { plannedSubsets } from './generator.ts';

/** 按钮上名字以外的字：冒号和空格、没译完时的百分比和括号。语言列表的按钮另有星号。 */
const AROUND = ': ()%*0123456789';

const pixel = LANGUAGE_CODES.filter((code) => pixelLanguage(code) !== null);

test.each(pixel)('%s 的每个像素字号都有自己名字、百分比和星号的字', async (code) => {
  const subsets = await plannedSubsets(present(pixelLanguage(code), code));
  expect(subsets.length).toBeGreaterThan(0);
  const wanted = [...new Set(LANGUAGES[code].name + AROUND)];
  for (const { file, chars, missing } of subsets) {
    expect(
      wanted.filter((char) => !chars.has(char) || missing.includes(char)),
      file,
    ).toEqual([]);
  }
});

// 不用像素字体的：英文用原版的位图字体，只查名字和百分比是 ASCII；阿拉伯语现在用系统字体。
test('英文的名字只用 ASCII 的字', () => {
  expect(pixelLanguage('en')).toBeNull();
  expect(Array.from(LANGUAGES.en.name + AROUND).filter((char) => !/[ -~]/.test(char))).toEqual([]);
});
