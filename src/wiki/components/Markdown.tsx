// 把机制说明的 Markdown 变成页面。认哪几种写法见 core/markdown.ts 开头。

import type { JSX } from '@solidjs/web';
import { headingOf, headings } from '../core/markdown';
import type { TextValues } from '../core/page-context';
import { isPage } from '../core/pages';
import { EntryLink, PageLink } from './links';
import { List } from './List';
import { ltr } from './numbers';
import { Heading } from './sections';
import { Table } from './Table';

function MarkdownLink(props: { target: string; children: JSX.Element }) {
  const { target } = props;
  if (target.startsWith('entry:')) {
    return <EntryLink id={target.slice('entry:'.length)}>{props.children}</EntryLink>;
  }
  const [page = '', anchor] = target.slice('page:'.length).split('#');
  if (!target.startsWith('page:') || !isPage(page)) {
    throw new Error(`机制说明的链接只能写 entry: 或 page:，收到 ${target}。`);
  }
  return (
    <PageLink page={page} anchor={anchor}>
      {props.children}
    </PageLink>
  );
}

// 一行文字里的占位符、粗体、代码和链接。
function inline(text: string, values: TextValues): JSX.Element {
  const pattern = /\{([\w.-]+)\}|\*\*(.+?)\*\*|`([^`]+)`|\[([^\]]+)\]\(([^)]+)\)/g;
  const parts: JSX.Element[] = [];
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
      parts.push(<strong>{inline(bold, values)}</strong>);
    } else if (code !== undefined) {
      parts.push(<code>{code}</code>);
    } else if (label !== undefined && target !== undefined) {
      parts.push(<MarkdownLink target={target}>{inline(label, values)}</MarkdownLink>);
    }
  }
  parts.push(text.slice(last));
  return parts;
}

function cells(line: string): string[] {
  return line
    .trim()
    .replace(/^\||\|$/g, '')
    .split('|')
    .map((cell) => cell.trim());
}

// 以 - 开头的每一行是一项，不以它开头的行接在前一项后面。
function listItems(lines: readonly string[]): string[] {
  const items: string[] = [];
  for (const line of lines) {
    if (line.startsWith('- ')) {
      items.push(line.slice(2));
    } else {
      items.push(`${items.pop() ?? ''} ${line.trim()}`);
    }
  }
  return items;
}

// 空行隔开的一段。top 是这篇里最浅的标题有几个 #，它对应页面上的顶层小标题。
function Block(props: { lines: readonly string[]; values: TextValues; top: number }) {
  const { lines, values, top } = props;
  const [first = ''] = lines;
  const heading = headingOf(first);
  if (heading !== null && lines.length === 1) {
    const { depth, text, anchor } = heading;
    if (anchor === null) {
      throw new Error(`机制说明的标题「${text}」没有写 {#锚点}。`);
    }
    return (
      <Heading anchor={anchor} depth={depth - top}>
        {inline(text, values)}
      </Heading>
    );
  }
  if (first.startsWith('- ')) {
    return <List items={listItems(lines).map((item) => inline(item, values))} />;
  }
  if (first.startsWith('|')) {
    const [head = '', , ...rows] = lines;
    const row = (line: string) => cells(line).map((cell) => inline(cell, values));
    return <Table head={row(head)} rows={rows.map(row)} />;
  }
  // 中日韩文字之间换行不加空格。
  const text = lines
    .join('\n')
    .replaceAll(/(?<=[\u3000-\u9fff\uff00-\uffef])\n(?=[\u3000-\u9fff\uff00-\uffef])/g, '')
    .replaceAll('\n', ' ');
  return <p>{inline(text, values)}</p>;
}

// 不含表格的一段。
function Text(props: { source: string; values: TextValues }) {
  const blocks = props.source
    .replaceAll('\r\n', '\n')
    .replaceAll(/^ *<!--.*--> *$/gm, '')
    .replaceAll(/^(#{1,4} .*)$/gm, '\n$1\n')
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter((part) => part !== '');
  const top = Math.min(...headings(props.source).map(({ depth }) => depth));
  return (
    <>
      {blocks.map((block) => (
        <Block lines={block.split('\n')} values={props.values} top={top} />
      ))}
    </>
  );
}

/**
 * 一篇机制说明。占位符 {名字} 从 values 填，值是数时套上从左往右的标记；单独占一行的 {table.名字} 换成
 * tables 里的那张表。
 */
export function Markdown(props: {
  source: string;
  values: TextValues;
  tables?: Readonly<Record<string, JSX.Element>>;
}) {
  return props.source.split(/^\{table\.(\w+)\}$/m).map((part, i) => {
    if (i % 2 === 0) {
      return <Text source={part} values={props.values} />;
    }
    const table = props.tables?.[part];
    if (table === undefined) {
      throw new Error(`没有叫 ${part} 的表。`);
    }
    return table;
  });
}
