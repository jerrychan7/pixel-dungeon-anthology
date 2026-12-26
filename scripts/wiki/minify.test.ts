// 省掉的只有 HTML 标准允许省、紧挨着下一个标签的结束标签，和用不着的引号。

import { describe, expect, test } from 'vitest';
import { minify } from './minify.ts';
import { normalize } from './normalize.ts';

describe('省掉结束标签和引号', () => {
  test.each([
    ['<ul><li>a</li><li>b</li></ul>', '<ul><li>a<li>b</ul>'],
    ['<dl><dt>a</dt><dd>b</dd></dl>', '<dl><dt>a<dd>b</dl>'],
    [
      '<table><thead><tr><th>a</th></tr></thead><tbody><tr><td>1</td><td>2</td></tr></tbody></table>',
      '<table><thead><tr><th>a<tbody><tr><td>1<td>2</table>',
    ],
    ['<div><p>a</p><p>b</p></div>', '<div><p>a<p>b</div>'],
    ['<p class="x" id="y-1">a</p> b', '<p class=x id=y-1>a</p> b'],
    ['<a href="../">home</a>', '<a href=../>home</a>'],
    ['<script src="a.js" data-key="k:v"></script>', '<script src=a.js data-key=k:v></script>'],
  ])('%s', (from, to) => {
    expect(minify(from)).toBe(to);
    expect(normalize(to)).toBe(from);
  });

  test.each([
    // 中间隔着文字或空白。
    '<ul><li>a</li> <li>b</li> </ul>',
    // 父元素是 <a> 时末尾的 </p> 要留着；后面跟着文字时也要留着。
    '<a href=#x><p>a</p></a>',
    '<div><p>a</p>b</div>',
    // <span> 不在可以省掉 </p> 的开始标签里。
    '<p>a</p><span>b</span>',
    // <dt>、<thead> 的结束标签在父元素末尾不能省。
    '<dl><dt>a</dt></dl>',
    '<table><thead></thead></table>',
    // 空值和带空格、等号的值保留引号。
    '<p title="" lang="a b" data-x="a=b">a</p> ',
    '<meta charset="utf-8"><link rel="icon" href="a.png">',
    '<svg width="18"><use href="a.svg#x"></use></svg>',
    '<script>const a = \'<p class="x"></p><p>\';</script>',
  ])('原样保留：%s', (html) => {
    expect(minify(html)).toBe(html);
  });
});
