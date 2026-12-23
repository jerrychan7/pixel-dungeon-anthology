import { describe, expect, test } from 'vitest';
import { hantProblems, punctuationProblems } from './punctuation.ts';

const check = (text: string): string[] => punctuationProblems('logic/items', 'Foo.bar', text);

test('繁体中文不用的写法会查出来', () => {
  expect(hantProblems('您在裏面沈睡')).toEqual(['您', '裏', '沈']);
  expect(hantProblems('這只有袋鼠，你在裡面沉睡。沈先生')).toEqual([]);
});

describe('简体中文的标点', () => {
  test('半角标点和单个省略号会查出来', () => {
    expect(check('你死了...')).toEqual(['.']);
    expect(check('希望…')).toEqual(['…']);
    expect(check('(古神) "说服"')).toEqual(['(', ')', '"']);
    expect(check('好,走!')).toEqual([',', '!']);
  });

  test('正确写法和照原样保留的写法不报', () => {
    expect(check('咕……咕……（好）“说服”')).toEqual([]);
    expect(check('损坏的{item} :{str}')).toEqual([]);
    expect(check('在赏金的前提下：)')).toEqual([]);
    expect(check('Pixel Dungeon: Web Edition 1.9.1')).toEqual([]);
    expect(
      punctuationProblems('logic/items/scrolls', 'Scroll.unknownName', '"{rune}"卷轴'),
    ).toEqual([]);
  });
});
