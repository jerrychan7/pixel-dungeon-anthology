// 机制说明用的 Markdown。只认这几种写法：# 到 #### 的标题、段落、- 开头的列表、| 分隔的表格、
// **粗体**、`代码`、链接。链接的地址写 entry:条目编号 或 page:页面名。文字里的 {名字} 是占位符，
// 由取数结果填；正文里的数字只能来自占位符。

import type { RenderContext } from './category';
import { html, type Html, type HtmlValue, ltr, placeholders, table, toHtml } from './html';
import { isPage } from './pages';

export type Values = Readonly<Record<string, HtmlValue>>;

function link(label: Html, target: string, ctx: RenderContext): Html {
  if (target.startsWith('entry:')) {
    return ctx.link(target.slice('entry:'.length), label);
  }
  const page = target.slice('page:'.length);
  if (!target.startsWith('page:') || !isPage(page)) {
    throw new Error(`机制说明的链接只能写 entry: 或 page:，收到 ${target}。`);
  }
  return ctx.pageLink(page, label);
}

function inline(text: string, values: Values, ctx: RenderContext): Html {
  const pattern = /\{([\w.-]+)\}|\*\*(.+?)\*\*|`([^`]+)`|\[([^\]]+)\]\(([^)]+)\)/g;
  const parts: HtmlValue[] = [];
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    const [whole, name, bold, code, label, target] = match;
    parts.push(text.slice(last, match.index));
    last = match.index + whole.length;
    if (name !== undefined) {
      const value = values[name];
      if (value === undefined) {
        throw new Error(`占位符 {${name}} 没有值。`);
      }
      parts.push(typeof value === 'number' ? ltr(value) : value);
    } else if (bold !== undefined) {
      parts.push(html`<strong>${inline(bold, values, ctx)}</strong>`);
    } else if (code !== undefined) {
      parts.push(html`<code>${code}</code>`);
    } else if (label !== undefined && target !== undefined) {
      parts.push(link(inline(label, values, ctx), target, ctx));
    }
  }
  parts.push(text.slice(last));
  return toHtml(parts);
}

function cells(line: string): string[] {
  return line
    .trim()
    .replace(/^\||\|$/g, '')
    .split('|')
    .map((cell) => cell.trim());
}

function block(lines: readonly string[], values: Values, ctx: RenderContext): Html {
  const [first = ''] = lines;
  const heading = /^(#{1,4}) +(.*)$/.exec(first);
  if (heading !== null && lines.length === 1) {
    return ctx.heading(inline(heading[2] ?? '', values, ctx));
  }
  if (first.startsWith('- ')) {
    const items: string[] = [];
    for (const line of lines) {
      if (line.startsWith('- ')) {
        items.push(line.slice(2));
      } else {
        items.push(`${items.pop() ?? ''} ${line.trim()}`);
      }
    }
    return html`<ul>
      ${items.map((item) => html`<li>${inline(item, values, ctx)}</li>`)}
    </ul>`;
  }
  if (first.startsWith('|')) {
    const [head = '', , ...rows] = lines;
    const row = (line: string): Html[] => cells(line).map((cell) => inline(cell, values, ctx));
    return table(row(head), rows.map(row));
  }
  // 中日韩文字之间换行不加空格。
  const text = lines
    .join('\n')
    .replaceAll(/(?<=[\u3000-\u9fff\uff00-\uffef])\n(?=[\u3000-\u9fff\uff00-\uffef])/g, '')
    .replaceAll('\n', ' ');
  return html`<p>${inline(text, values, ctx)}</p>`;
}

export function renderMarkdown(source: string, values: Values, ctx: RenderContext): Html {
  const blocks = source
    .replaceAll('\r\n', '\n')
    .replaceAll(/^(#{1,4} .*)$/gm, '\n$1\n')
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter((part) => part !== '');
  return toHtml(blocks.map((part) => block(part.split('\n'), values, ctx)));
}

/**
 * 同一页几种语言的 Markdown 里的问题：占位符不一样，或者正文里写了数字。allowed 是允许直接写的
 * 数字，逐个列出。
 */
export function markdownProblems(
  sources: Readonly<Record<string, string>>,
  allowed: readonly string[] = [],
): string[] {
  const problems: string[] = [];
  const used = Object.entries(sources).map(
    ([language, text]) => [language, placeholders(text).join()] as const,
  );
  for (const [language, names] of used) {
    if (names !== used[0]?.[1]) {
      problems.push(`${language} 用的占位符和 ${used[0]?.[0]} 不一样`);
    }
  }
  for (const [language, text] of Object.entries(sources)) {
    const bare = text.replaceAll(/\{[\w.-]+\}|\]\([^)]+\)/g, '');
    for (const [number] of bare.matchAll(/\d+(\.\d+)?/g)) {
      if (!allowed.includes(number)) {
        problems.push(`${language} 正文里直接写了数字 ${number}`);
      }
    }
  }
  return problems;
}
