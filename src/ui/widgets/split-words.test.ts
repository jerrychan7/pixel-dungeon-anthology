import { expect, test } from 'vitest';
import { splitWords } from './split-words';

test.each([
  ['To unlock  this,\nslay.', ['To', ' ', 'unlock', '  ', 'this,', '\n', 'slay.']],
  ['击败第3层的首领。', ['击', '败', '第', '3', '层', '的', '首', '领。']],
  ['用「火焰」', ['用', '「火', '焰」']],
  ['效果(例如卷轴),会', ['效', '果', '(例', '如', '卷', '轴),', '会']],
  ['a (b) c', ['a', ' ', '(b)', ' ', 'c']],
  ['ちょっとルーン', ['ちょっ', 'と', 'ルー', 'ン']],
  ['l’épée d‘or', ['l’épée', ' ', 'd‘or']],
  ['„Wort“ und ‚so‘.', ['„Wort“', ' ', 'und', ' ', '‚so‘.']],
  ['« L’œil » dell’arco', ['«', ' ', 'L’œil', ' ', '»', ' ', 'dell’arco']],
  ['说"火焰"吧', ['说', '"火', '焰"', '吧']],
  ["用'火'。", ['用', "'火'。"]],
  ['時々、人々', ['時々、', '人々']],
  ['いすゞのラーメン', ['い', 'すゞ', 'の', 'ラー', 'メ', 'ン']],
  ['セヵ月‼', ['セヵ', '月‼']],
  ['세 번째 보스', ['세', ' ', '번째', ' ', '보스']],
])('%s', (text, parts) => {
  expect(splitWords(text)).toEqual(parts);
  expect(splitWords(text).join('')).toBe(text);
});
