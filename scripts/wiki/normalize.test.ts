// 省掉的结束标签和属性引号补得回来，别的字节不动。

import { describe, expect, test } from 'vitest';
import { normalize } from './normalize.ts';

describe('补回省掉的结束标签和引号', () => {
  test.each([
    ['<ul><li>a<li>b</ul>', '<ul><li>a</li><li>b</li></ul>'],
    ['<dl><dt>a<dd>b<dt>c<dd>d</dl>', '<dl><dt>a</dt><dd>b</dd><dt>c</dt><dd>d</dd></dl>'],
    [
      '<table><thead><tr><th>a<th>b<tbody><tr><td>1<td>2<tr><td>3</table>',
      '<table><thead><tr><th>a</th><th>b</th></tr></thead><tbody><tr><td>1</td><td>2</td></tr><tr><td>3</td></tr></tbody></table>',
    ],
    ['<div><p>a<p>b</div>', '<div><p>a</p><p>b</p></div>'],
    ['<div><p>a<ul></ul></div>', '<div><p>a</p><ul></ul></div>'],
    ['<p class=x id=y-1>a</p>', '<p class="x" id="y-1">a</p>'],
    ['<a href=../>home</a>', '<a href="../">home</a>'],
  ])('%s', (from, to) => {
    expect(normalize(from)).toBe(to);
  });

  test.each([
    '<!doctype html>\n<html lang="en"><head><meta charset="utf-8"></head><body><p>a &amp; b</p> <input type="radio" checked></body></html>',
    '<svg><use href="a.svg#x"></use></svg>',
    '<script>const a = "<li>";</script><ul><li>x</li></ul>',
  ])('齐全的写法原样返回：%s', (html) => {
    expect(normalize(html)).toBe(html);
  });
});
