// errorText 的用例：错误对象写成句子里的那段文字时长什么样。重点是索引库、git 的错误信息常以「.」结尾，不能带进中文句子。
import { describe, expect, it } from 'vitest';
import { errorText } from './errors.ts';

describe('errorText', () => {
  it.each([
    ['Error 取 message，结尾的句号去掉', new Error('database is locked.'), 'database is locked'],
    ['句号后面的空白、换行一起去掉', new Error('not a git repository. \n'), 'not a git repository'],
    ['结尾几个句号、问号、叹号都去掉', new Error('Really?!'), 'Really'],
    ['只是空白时去掉', new Error('  坏了  '), '坏了'],
    ['中间的句号不动', new Error('a.\nb.'), 'a.\nb'],
    ['去掉以后什么都不剩时照原文给', new Error('...'), '...'],
    ['不是 Error 的值用 String()', '字符串.', '字符串'],
    ['数字', 42, '42'],
    ['undefined', undefined, 'undefined'],
    ['没有文字的对象', {}, '[object Object]'],
  ])('%s', (_title, error, expected) => {
    expect(errorText(error)).toBe(expected);
  });
});
