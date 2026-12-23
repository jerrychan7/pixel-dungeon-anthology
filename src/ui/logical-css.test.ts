// src/ui 的样式不新增写死左右的写法：从右往左的语言里这些位置不会跟着翻。新样式用逻辑属性
// （inset-inline-start、margin-inline-end、text-align: start 这类）。现有的按文件记数，只许减少；
// 改掉几处以后把记录改小。新写的。

import { readdirSync, readFileSync } from 'node:fs';
import { expect, test } from 'vitest';

const RECORDED: Readonly<Record<string, number>> = {
  'hud/hud.css': 33,
  'pages/pages.css': 6,
  'pages/scenes.css': 2,
  'widgets/widgets.css': 5,
  'windows/windows.css': 1,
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
      .map((file): [string, number] => [file, count(readFileSync(new URL(file, root), 'utf8'))])
      .filter(([, n]) => n > 0),
  );
  expect(found).toEqual(RECORDED);
});
