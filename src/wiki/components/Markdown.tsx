// 把机制说明的 Markdown 变成页面。认哪几种写法见 core/markdown.ts 开头。

import { Terrain } from '@logic/levels/Terrain';
import type { JSX } from '@solidjs/web';
import { headingOf, headings } from '../core/markdown';
import { terrainSprite } from '../core/png';
import type { TextValues } from '../core/page-context';
import { isPage } from '../core/pages';
import { EntryLink, PageLink } from './links';
import { List } from './List';
import { ltr } from './numbers';
import { Heading } from './sections';
import { Sprite } from './Sprite';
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

/** 正文里的一栏是哪一种：规则，或者按规则推出的建议。 */
export type AsideKind = 'fact' | 'advice';

/** 单独占一行的 {rules} 或 {advice} 开一栏，到下一栏或下一个标题为止。各语言的正文都这样写。 */
const ASIDE = /^\{(rules|advice)\}$/;
const KINDS = { rules: 'fact', advice: 'advice' } as const;

interface Part {
  /** null 是不在栏里的内容。 */
  readonly kind: AsideKind | null;
  readonly label: JSX.Element;
  readonly blocks: string[];
}

/** 两种栏在页面上显示的名字。 */
export type AsideLabels = Readonly<Record<AsideKind, JSX.Element>>;

// 按栏分开。标题结束一栏。
function partsOf(blocks: readonly string[], asides: AsideLabels | undefined): Part[] {
  let open: Part = { kind: null, label: '', blocks: [] };
  const parts = [open];
  const start = (part: Part): void => {
    open = part;
    parts.push(part);
  };
  for (const block of blocks) {
    const marker = ASIDE.exec(block)?.[1];
    if (marker === 'rules' || marker === 'advice') {
      if (asides === undefined) {
        throw new Error(`这一页的正文不分栏，不能写 {${marker}}。`);
      }
      const kind = KINDS[marker];
      start({ kind, label: asides[kind], blocks: [] });
      continue;
    }
    if (headingOf(block) !== null && open.kind !== null) {
      start({ kind: null, label: '', blocks: [] });
    }
    open.blocks.push(block);
  }
  return parts.filter(({ kind, blocks: own }) => kind !== null || own.length > 0);
}

// 一条规则后面紧跟着建议时，两栏放在一组。
function grouped(parts: readonly Part[]): Part[][] {
  const groups: Part[][] = [];
  for (const part of parts) {
    const group = groups.at(-1);
    if (part.kind === 'advice' && group?.at(-1)?.kind === 'fact') {
      group.push(part);
    } else {
      groups.push([part]);
    }
  }
  return groups;
}

/** 游戏里写着提示的木牌。 */
const SIGN = terrainSprite(Terrain.SIGN);

// 不含表格的一段。
function Text(props: { source: string; values: TextValues; asides: AsideLabels | undefined }) {
  const blocks = props.source
    .replaceAll('\r\n', '\n')
    .replaceAll(/^ *<!--.*--> *$/gm, '')
    .replaceAll(/^(#{1,4} .*|\{(?:rules|advice)\} *)$/gm, '\n$1\n')
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter((part) => part !== '');
  const top = Math.min(...headings(props.source).map(({ depth }) => depth));
  const written = (part: Part) => {
    const inside = part.blocks.map((block) => (
      <Block lines={block.split('\n')} values={props.values} top={top} />
    ));
    // 建议前面画一块木牌。
    return part.kind === null ? (
      inside
    ) : (
      <div class={part.kind}>
        <p class="kind">
          {part.kind === 'advice' && <Sprite of={SIGN} />}
          {part.label}
        </p>
        {inside}
      </div>
    );
  };
  return grouped(partsOf(blocks, props.asides)).map((group) =>
    group.length > 1 ? <div class="pair">{group.map(written)}</div> : group.map(written),
  );
}

/**
 * 一篇机制说明。占位符 {名字} 从 values 填，值是数时套上从左往右的标记；单独占一行的 {table.名字} 换成
 * tables 里的那张表。正文分栏写规则和建议时（打法页），asides 给出两种栏显示的名字。
 */
export function Markdown(props: {
  source: string;
  values: TextValues;
  tables?: Readonly<Record<string, JSX.Element>>;
  asides?: AsideLabels;
}) {
  return props.source.split(/^\{table\.(\w+)\}$/m).map((part, i) => {
    if (i % 2 === 0) {
      return <Text source={part} values={props.values} asides={props.asides} />;
    }
    const table = props.tables?.[part];
    if (table === undefined) {
      throw new Error(`没有叫 ${part} 的表。`);
    }
    return table;
  });
}
