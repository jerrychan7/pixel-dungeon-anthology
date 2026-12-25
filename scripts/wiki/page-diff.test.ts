import { describe, expect, test } from 'vitest';
import { differences, piecesOf } from './page-diff.ts';

const same = (a: string, b: string): void => {
  expect(differences(a, b)).toEqual([]);
};
const differs = (a: string, b: string): void => {
  expect(differences(a, b)).not.toEqual([]);
};

describe('浏览器解析以后没有区别的写法不算不同', () => {
  test('属性的次序、空属性、引号、转义、自己结束的标签', () => {
    same(
      `<input type="checkbox"  id='a' hidden /><br />don&#39;t &gt; &quot;x&quot;`,
      `<input hidden="" id="a" type="checkbox"><br>don't > "x"`,
    );
    same(
      '<svg viewBox="0 0 1 1"><path d="M1"/> <g/></svg>',
      '<svg viewBox="0 0 1 1"><path d="M1"></path><g></g></svg>',
    );
    same('<!DOCTYPE html><p>a&nbsp;b</p>', '<!doctype html><p>a\u00A0b</p>');
  });

  test('块的边上、连着的空白', () => {
    same('<ul>\n  <li>\n  a\n b </li>\n</ul>', '<ul><li>a b</li></ul>');
    same('<p>a <b>b </b></p> <p>c</p>', '<p>a <b>b</b></p><p>c</p>');
    same('<p>a<br /> b</p>', '<p>a <br>b</p>');
    same(
      '<table> <tr> <td> 1 </td> <td>2</td></tr></table>',
      '<table><tr><td>1</td><td>2</td></tr></table>',
    );
    same('<p>a</p> <script> x </script> <p>b</p>', '<p>a</p><script>x</script><p>b</p>');
  });

  test('上级是 flex 或 grid 的元素之间的空白', () => {
    same('<header><a>x</a> <a>y</a></header>', '<header><a>x</a><a>y</a></header>');
    same(
      '<ul class="tiles"><li> <span class="icon"> <i></i> </span> <small>1</small></li></ul>',
      '<ul class="tiles"><li><span class="icon"><i></i></span><small>1</small></li></ul>',
    );
    same(
      '<p class="spoiler-choices"><a>x</a> <a>y</a></p>',
      '<p class="spoiler-choices"><a>x</a><a>y</a></p>',
    );
  });
});

describe('看得见的差别要报', () => {
  test('行内元素之间的空格', () => {
    differs('<p>a <b>b</b></p>', '<p>a<b>b</b></p>');
    differs('<p><a>a</a> <a>b</a></p>', '<p><a>a</a><a>b</a></p>');
    differs('<li><span class="sprite"></span> x</li>', '<li><span class="sprite"></span>x</li>');
    differs('<p>x <span class="sprite"></span></p>', '<p>x<span class="sprite"></span></p>');
    differs('<p>a<a> b</a></p>', '<p>a <a>b</a></p>');
    differs('<p>1&nbsp;b</p>', '<p>1 b</p>');
  });

  test('文字、属性、标签、注释、脚本', () => {
    differs('<p>a</p>', '<p>b</p>');
    differs('<p>a</p>', '<p>&lt;b></p>');
    differs('<p class="a">x</p>', '<p class="b">x</p>');
    differs('<p lang="en">x</p>', '<p>x</p>');
    differs('<h2>x</h2>', '<h3>x</h3>');
    differs('<p>a<!--!$-->b</p>', '<p>ab</p>');
    differs('<script>a</script>', '<script>b</script>');
    differs('<bdi dir="ltr">1</bdi>', '1');
  });

  test('写明在页面的哪里，后面相同的部分照样对上', () => {
    const page = (first: string, last: string): string =>
      `<main><section id="goo"><ul><li>a</li><li>${first}</li></ul><p>b</p><p>c</p></section><p>${last}</p></main>`;
    expect(differences(page('x', 'y'), page('<b>x</b>', 'z'))).toEqual([
      {
        place: 'section#goo > ul > li[2]',
        before: '<li>x</li>',
        after: '<li><b>x</b></li>',
      },
      { place: 'main > p', before: '<p>y</p>', after: '<p>z</p>' },
    ]);
  });
});

test('标签对不上、转义不认识、漏了转义时抛错', () => {
  expect(() => piecesOf('<p><b>x</p>')).toThrow('对不上');
  expect(() => piecesOf('<p>x')).toThrow('没有结束');
  expect(() => piecesOf('<p>&copy;</p>')).toThrow('转义');
  expect(() => piecesOf('<p>a < b</p>')).toThrow('不是标签');
  expect(() => piecesOf('<div/>')).toThrow('没有结束');
  expect(() => piecesOf('<p id="a" id="b"></p>')).toThrow('两次');
});
