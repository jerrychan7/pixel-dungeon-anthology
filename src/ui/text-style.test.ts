import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';

const DEFINING = 'text.css';
// bitmap-font-css.ts 写 --font-6 这些变量，snap-text.ts 读计算样式里的字体。
const ALLOWED = new Set([DEFINING, 'bitmap-font-css.ts', 'snap-text.ts']);

const read = (file: string) => readFileSync(join(import.meta.dirname, file), 'utf8');

const defined = new Set(
  Array.from(read(DEFINING).matchAll(/^\s*(--(?:text|color)-[\w-]+)\s*:/gm), (m) => m[1]),
);

/** 这段内容里不合规定的地方。 */
function violations(content: string): string[] {
  const found = Array.from(
    content.matchAll(
      /(?<![a-z])font-?family|(?<![a-z])font-?size|--font-(?:\d|1x)|style\??\.font\b|style\[\s*['"`]font|setProperty\(\s*['"`]font['"`]/gi,
    ),
    (m) => m[0],
  );
  // font: 后面只能是 inherit 或者按用途命名的变量。后面可以没有分号，键可以带引号。
  for (const m of content.matchAll(/(?<![-\w.])font['"`]?\s*:\s*([^;{}]*)/gi)) {
    if (!/^(inherit|var\(--text-[\w-]+\))$/.test((m[1] ?? '').trim())) {
      found.push(m[0].trim());
    }
  }
  for (const m of content.matchAll(/var\(\s*(--(?:text|color)-[\w-]+)/g)) {
    if (!defined.has(m[1])) {
      found.push(`没有定义的变量 ${m[1]}`);
    }
  }
  return found;
}

test('字体只在 text.css 里定，引用的变量都有定义', () => {
  const files = readdirSync(import.meta.dirname, { recursive: true, encoding: 'utf8' }).filter(
    (file) => /\.(css|tsx?)$/.test(file) && !/\.test\.tsx?$/.test(file) && !ALLOWED.has(file),
  );
  expect(files.length).toBeGreaterThan(0);
  expect(files.flatMap((file) => violations(read(file)).map((text) => `${file}: ${text}`))).toEqual(
    [],
  );
});

test.each([
  'font-family : serif;',
  'FONT-SIZE: 3px;',
  'a { font: 3px serif }',
  'a { Font : bold 3px x }',
  'font: var(--font-6);',
  "{ 'font': '3px serif' }",
  '{ "font": value }',
  'element.style.font = x;',
  "element.style['font'] = x;",
  "style.setProperty('font', x)",
  '{ fontSize: 3 }',
  'color: var(--color-nothing);',
  'font: var(--text-nothing);',
])('这样写要被查出来：%s', (content) => {
  expect(violations(content)).not.toEqual([]);
});

test.each([
  'font: inherit;',
  'a { font: var(--text-body) }',
  'font-synthesis: none;',
  'font-palette: --pd-parchment;',
  'color: var(--color-title);',
])('这样写可以：%s', (content) => {
  expect(violations(content)).toEqual([]);
});
