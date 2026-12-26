// src/ui 的样式不新增写死左右的写法：从右往左的语言里这些位置不会跟着翻。新样式用逻辑属性
// （inset-inline-start、margin-inline-end、text-align: start 这类）。现有的按文件记数，只许减少；
// 改掉几处以后把记录改小。记着的这些不该跟着翻：居中的写法、叠在不翻的图片上、本身左右相等。
//
// 定位元素自己改了方向（dir、<bdo>）时，逻辑属性按它自己的方向换算，不再跟着页面翻。所以要固定
// 方向的数字在定位元素里面包一层 <bdi dir="ltr">，dir 只许写在 <bdi> 上。新写的。

import { readdirSync, readFileSync } from 'node:fs';
import { expect, test } from 'vitest';

const RECORDED: Readonly<Record<string, number>> = {
  'hud/hud.css': 9,
  'pages/pages.css': 3,
  'pages/scenes.css': 2,
  'widgets/widgets.css': 1,
};

// 属性名里带 left 或 right 的声明，和取值是 left 或 right 的对齐、浮动。
const PHYSICAL =
  /(?<=[{;]\s*)(?:(?:[\w-]+-)?(?:left|right)(?:-[\w-]+)?\s*:|(?:text-align|float|clear)\s*:\s*(?:left|right)\b)/g;

function count(css: string): number {
  return css.replaceAll(/\/\*[\s\S]*?\*\//g, '').match(PHYSICAL)?.length ?? 0;
}

test('认得出写死左右的写法', () => {
  expect(count('a { left: 0; margin-right: 1px; border-top-left-radius: 2px; }')).toBe(3);
  expect(count('a { text-align: right; float: left }')).toBe(2);
  expect(count('a:hover { inset-inline-start: 0; text-align: start; /* left: 0; */ }')).toBe(0);
  expect(count('a { mask-image: linear-gradient(to right, red); }')).toBe(0);
});

test('各样式文件里写死左右的处数和记录一致', () => {
  const root = new URL('.', import.meta.url);
  const found = Object.fromEntries(
    readdirSync(root, { recursive: true, encoding: 'utf8' })
      .filter((file) => file.endsWith('.css'))
      .map((file) => file.replaceAll('\\', '/'))
      .map((file): [string, number] => [file, count(readFileSync(new URL(file, root), 'utf8'))])
      .filter(([, n]) => n > 0),
  );
  expect(found).toEqual(RECORDED);
});

// 写着 dir 属性的开始标签叫什么。
function tagsWithDir(source: string): string[] {
  return [...source.matchAll(/<([A-Za-z][\w.]*)(?=(?:[^<>]|=>)*?\sdir=)/g)].map(
    ([, tag = '']) => tag,
  );
}

test('认得出写着 dir 的标签', () => {
  expect(tagsWithDir('<span\n  dir="ltr"\n  onClick={() => 1}>')).toEqual(['span']);
  expect(tagsWithDir('<bdi dir="ltr">1</bdi><span class="a">')).toEqual(['bdi']);
});

test('界面组件里 dir 只写在 bdi 上，不用 bdo', () => {
  const root = new URL('.', import.meta.url);
  const wrong = readdirSync(root, { recursive: true, encoding: 'utf8' })
    .filter((file) => file.endsWith('.tsx') && !/\.test\.|^testing/.test(file))
    .flatMap((file) => {
      const source = readFileSync(new URL(file, root), 'utf8');
      return [
        ...tagsWithDir(source).filter((tag) => tag !== 'bdi'),
        ...(source.match(/<bdo\b/g) ?? []),
      ].map((tag) => `${file} ${tag}`);
    });
  expect(wrong).toEqual([]);
});

// plaintext 按文字里第一个有方向的字母定整段的方向，而且跳过隔离符里的字：整段只有参数的句子和
// DM-300 开头的句子会排成从左往右。整段一律跟着页面的方向，要从左往右排的那一行自己加隔离符。
test('样式里不用 unicode-bidi: plaintext', () => {
  const root = new URL('.', import.meta.url);
  const using = readdirSync(root, { recursive: true, encoding: 'utf8' })
    .filter((file) => file.endsWith('.css'))
    .filter((file) => /unicode-bidi:\s*plaintext/.test(readFileSync(new URL(file, root), 'utf8')));
  expect(using).toEqual([]);
});
