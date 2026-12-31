// AI 查 wiki 用的规则：按名字找页面和小节，列目录，取一节，过长时分段。
// 这里只处理数据，搜索数据和页面文字由调用者取来。原版没有内置 wiki。新写的。

import type { WikiHit, WikiResult } from './types';

/** 一次返回最多这么多字符，包括末尾的 `more: part N`。 */
export const WIKI_LIMIT = 2000;

// 给末尾那一行留的位置。
const MORE_ROOM = '\nmore: part 999'.length;

/** 搜索数据里的一项。 */
export interface WikiEntry {
  readonly name: string;
  readonly english: string;
  readonly aliases: readonly string[];
  /** 搜索数据里写的地址，相对当前语言的 wiki 首页，不带锚点。 */
  readonly path: string;
  /** 页面名，例如 `potions`、`mechanics/hunger`。 */
  readonly page: string;
  /** 页面自己这一项是空串。 */
  readonly anchor: string;
}

/** 页面里抽出来的文字，一行一段。小标题行带级别。 */
export interface WikiLine {
  readonly text: string;
  readonly level?: number;
}

export interface WikiAnchor {
  readonly id: string;
  readonly start: number;
  /** 不含这一行。没有时这是小标题上的锚点，到下一个同级或更高级的小标题为止。 */
  readonly end?: number;
}

export interface WikiPageText {
  readonly lines: readonly WikiLine[];
  readonly anchors: readonly WikiAnchor[];
}

/** 找到的结果。page 要页面文字时，调用者按 path 取来再交给 answerPage。 */
export type WikiFound =
  | { readonly type: 'answer'; readonly result: WikiResult }
  | {
      readonly type: 'page';
      readonly page: string;
      readonly path: string;
      /** null 是要这一页的小节列表。 */
      readonly anchor: string | null;
      /** 搜索数据里这一页各锚点（小写）的名字。 */
      readonly names: ReadonlyMap<string, string>;
    };

/** 不给 AI 的页面：interface/ 下的页面讲界面怎么操作，example 只在本地预览里有。 */
function hidden(page: string): boolean {
  return page.startsWith('interface/') || page === 'example';
}

function pageOf(path: string): string {
  return path.replace(/^(\.\.\/)+([A-Za-z]{2,3}(-[A-Za-z]+)?\/)?/, '').replace(/\/$/, '');
}

const isString = (value: unknown): value is string => typeof value === 'string';

/** 解析搜索数据。每一项是 [名字, 英文名, 地址, 别的叫法?]。格式不对时抛错。 */
export function parseSearch(data: unknown): WikiEntry[] {
  if (!Array.isArray(data)) {
    throw new Error('搜索数据不是数组。');
  }
  const entries = data.map((item: unknown): WikiEntry => {
    const fields: readonly unknown[] = Array.isArray(item) ? item : [];
    const [name, english, url, aliases] = fields;
    if (!isString(name) || !isString(english) || !isString(url)) {
      throw new Error('搜索数据里有一项认不出。');
    }
    const [path = '', anchor = ''] = url.split('#');
    return {
      name,
      english,
      aliases: Array.isArray(aliases) ? aliases.filter(isString) : [],
      path,
      page: pageOf(path),
      anchor,
    };
  });
  return entries.filter((entry) => !hidden(entry.page));
}

const fold = (text: string): string => text.trim().toLowerCase();

const addressOf = ({ page, anchor }: WikiEntry): string =>
  anchor === '' ? page : `${page}#${anchor}`;

const namesOf = (entry: WikiEntry): string[] =>
  [entry.name, entry.english, ...entry.aliases].map(fold);

// 同一个地址只留第一项。
function distinct(entries: readonly WikiEntry[]): WikiEntry[] {
  const found = new Map<string, WikiEntry>();
  for (const entry of entries) {
    if (!found.has(addressOf(entry))) {
      found.set(addressOf(entry), entry);
    }
  }
  return [...found.values()];
}

// 超长的一行按长度切开，不把一个字符的两半分到两段里。
function slices(line: string, limit: number): string[] {
  const found: string[] = [];
  let rest = line;
  while (rest.length > limit) {
    const last = rest.charCodeAt(limit - 1);
    const at = last >= 0xd800 && last <= 0xdbff ? limit - 1 : limit;
    found.push(rest.slice(0, at));
    rest = rest.slice(at);
  }
  return [...found, rest];
}

// 按小标题分块，尽量整块放进一段；一块放不下时按行切。
function split(lines: readonly WikiLine[]): string[] {
  const limit = WIKI_LIMIT - MORE_ROOM;
  const blocks: string[][] = [];
  for (const { text, level } of lines) {
    const last = blocks.at(-1);
    if (level === undefined && last !== undefined) {
      last.push(text);
    } else {
      blocks.push([text]);
    }
  }
  const parts: string[] = [];
  let current = '';
  const add = (piece: string): void => {
    const joined = current === '' ? piece : `${current}\n${piece}`;
    if (joined.length <= limit) {
      current = joined;
    } else {
      parts.push(current);
      current = piece;
    }
  };
  for (const block of blocks) {
    const whole = block.join('\n');
    if (whole.length <= limit) {
      add(whole);
    } else {
      // 放不下的块另起一段，它的小标题不会单独留在上一段末尾。
      if (current !== '') {
        parts.push(current);
        current = '';
      }
      for (const piece of block.flatMap((line) => slices(line, limit))) {
        add(piece);
      }
    }
  }
  return current === '' ? parts : [...parts, current];
}

function failure(
  status: 'notFound' | 'loading' | 'offline' | 'unavailable',
  text: string,
): WikiResult {
  return { status, text, address: null, hits: [], part: 1, more: null };
}

/** 离线缓存不含 wiki，见 scripts/offline.plugin.ts。 */
export const offlineResult = (): WikiResult =>
  failure('offline', 'the wiki needs a network connection');

/** generating：开发服务器第一次请求时现场生成页面。 */
export const loadingResult = (generating: boolean): WikiResult =>
  failure(
    'loading',
    generating
      ? 'the wiki is still being generated; try again shortly'
      : 'the wiki has not arrived yet; try again shortly',
  );

export const unavailableResult = (why: string): WikiResult =>
  failure('unavailable', `the wiki could not be read (${why}); try again later`);

function paged(
  lines: readonly WikiLine[],
  part: number,
  rest: Pick<WikiResult, 'status' | 'address' | 'hits'>,
): WikiResult {
  const parts = split(lines);
  const text = parts[part - 1];
  if (text === undefined) {
    return failure('notFound', `no part ${part}; this has ${parts.length}`);
  }
  return { ...rest, text, part, more: part < parts.length ? part + 1 : null };
}

/** 超过这么多条的匹配结果只列前面的。 */
const MATCHES = 20;

/** notFound 带回的查询最多这么长。 */
const ECHO = 60;

const missing = (q: string): WikiResult =>
  failure('notFound', `not found: ${q.length > ECHO ? `${q.slice(0, ECHO)}…` : q}`);

const notFound = (q: string): WikiFound => ({ type: 'answer', result: missing(q) });

function listed(
  hits: readonly WikiHit[],
  part: number,
  { address = null, title, tail }: { address?: string | null; title?: string; tail?: string } = {},
): WikiResult {
  const lines = [
    ...(title === undefined ? [] : [title]),
    ...hits.map((hit) => `${hit.name} → ${hit.address}`),
    ...(tail === undefined ? [] : [tail]),
  ].map((text) => ({ text }));
  return paged(lines, part, { status: 'list', address, hits });
}

function matches(entries: readonly WikiEntry[], part: number): WikiFound {
  const hits = entries
    .slice(0, MATCHES)
    .map((entry) => ({ name: entry.name, address: addressOf(entry) }));
  const rest = entries.length - hits.length;
  const tail = rest > 0 ? `(+${rest} more; use a longer q)` : undefined;
  return { type: 'answer', result: listed(hits, part, tail === undefined ? {} : { tail }) };
}

function wanted(entries: readonly WikiEntry[], entry: WikiEntry, anchor: string | null): WikiFound {
  const names = new Map(
    entries
      .filter((one) => one.page === entry.page && one.anchor !== '')
      .map((one) => [fold(one.anchor), one.name]),
  );
  return { type: 'page', page: entry.page, path: entry.path, anchor, names };
}

const withoutSlash = (text: string): string => text.replace(/\/+$/, '');

// `页#小节`：页可以写页面名或页面的名字；小节依次按锚点、名字、别的叫法找。
function hashFound(entries: readonly WikiEntry[], q: string): WikiFound {
  const [before = '', right = ''] = fold(q).split('#');
  const left = withoutSlash(before);
  const page = entries.find(
    (entry) => entry.anchor === '' && (entry.page === left || namesOf(entry).includes(left)),
  );
  if (page === undefined) {
    return notFound(q);
  }
  if (right === '') {
    return wanted(entries, page, null);
  }
  const sections = entries.filter((entry) => entry.page === page.page && entry.anchor !== '');
  const section =
    sections.find((entry) => fold(entry.anchor) === right) ??
    sections.find((entry) => [fold(entry.name), fold(entry.english)].includes(right)) ??
    sections.find((entry) => namesOf(entry).includes(right));
  // 搜索数据里没有的小节由页面自己认：标题文字、intro 等。
  return wanted(entries, page, section?.anchor ?? right);
}

export function findWiki(entries: readonly WikiEntry[], q: string, part = 1): WikiFound {
  const query = withoutSlash(fold(q));
  if (query === '') {
    const pages = entries.filter((entry) => entry.anchor === '');
    const hits = pages.map((entry) => ({ name: entry.name, address: addressOf(entry) }));
    return { type: 'answer', result: listed(hits, part) };
  }
  if (query.includes('#')) {
    return hashFound(entries, q);
  }
  const exact = entries.filter(
    (entry) => namesOf(entry).includes(query) || (entry.anchor === '' && entry.page === query),
  );
  const page = exact.find((entry) => entry.anchor === '');
  if (page !== undefined) {
    return wanted(entries, page, null);
  }
  const same = distinct(exact);
  const [only] = same;
  if (only !== undefined) {
    return same.length === 1 ? wanted(entries, only, only.anchor) : matches(same, part);
  }
  const near = distinct(
    entries.filter((entry) => namesOf(entry).some((name) => name.includes(query))),
  );
  return near.length === 0 ? notFound(q) : matches(near, part);
}

/** 页面列表里的一项和它在页面里的行，不含 end。 */
interface Item {
  readonly id: string;
  readonly name: string;
  readonly start: number;
  readonly end: number;
}

const bare = (text: string): string => text.replace(/^(## |- )/, '');

// 小标题管到下一个同级或更高级的小标题为止。
function headingEnd(lines: readonly WikiLine[], start: number): number {
  const level = lines[start]?.level ?? 0;
  const next = lines.findIndex(
    (line, i) => i > start && line.level !== undefined && line.level <= level,
  );
  return next === -1 ? lines.length : next;
}

// 带锚点的项目：从小标题开始的各节，和搜索数据里有名字的列表项、表格行。
function anchored(text: WikiPageText, names: ReadonlyMap<string, string>): Item[] {
  return text.anchors.flatMap(({ id, start, end }) => {
    const line = text.lines[start];
    const name = names.get(fold(id));
    const heading = line?.level !== undefined;
    if (line === undefined || line.level === 1 || (!heading && name === undefined)) {
      return [];
    }
    return [
      {
        id,
        name: heading ? bare(line.text) : (name ?? id),
        start,
        end: end ?? headingEnd(text.lines, start),
      },
    ];
  });
}

// 没有锚点、也不在某个带锚点小节里的小标题，用标题文字作地址。
function titled(text: WikiPageText, taken: readonly Item[]): Item[] {
  const used = new Map<string, number>();
  return text.lines.flatMap((line, start) => {
    if (
      line.level === undefined ||
      line.level === 1 ||
      taken.some((item) => start >= item.start && start < item.end)
    ) {
      return [];
    }
    const name = bare(line.text);
    const count = (used.get(name) ?? 0) + 1;
    used.set(name, count);
    const id = count === 1 ? name : `${name} (${count})`;
    return [{ id, name, start, end: headingEnd(text.lines, start) }];
  });
}

// 上面两种都没有包括的行：开头的叫 intro，别处的叫 other。
function leftover(text: WikiPageText, taken: readonly Item[]): Item[] {
  const covered = new Set(
    taken.flatMap(({ start, end }) => Array.from({ length: end - start }, (_, i) => start + i)),
  );
  const runs: { start: number; end: number }[] = [];
  for (let i = 0; i < text.lines.length; i += 1) {
    if (covered.has(i)) continue;
    const last = runs.at(-1);
    if (last?.end === i) {
      last.end = i + 1;
    } else {
      runs.push({ start: i, end: i + 1 });
    }
  }
  let others = 0;
  return runs.flatMap(({ start, end }) => {
    const first = text.lines.slice(start, end).find((line) => line.level !== 1);
    if (first === undefined) return [];
    others += start === 0 ? 0 : 1;
    const id = start === 0 ? 'intro' : `other${others === 1 ? '' : `-${others}`}`;
    return [{ id, name: bare(first.text).slice(0, 40), start, end }];
  });
}

/** 一页的全部项目，按页面顺序。页面上没有小节时是空的。 */
function outline(text: WikiPageText, names: ReadonlyMap<string, string>): Item[] {
  const withAnchor = anchored(text, names);
  const items = [...withAnchor, ...titled(text, withAnchor)];
  return items.length === 0
    ? []
    : [...items, ...leftover(text, items)].toSorted((a, b) => a.start - b.start);
}

// 一节的行。里面另外列出的小节只写名字和地址。
function linesOf(
  text: WikiPageText,
  page: string,
  items: readonly Item[],
  { start, end }: Pick<Item, 'start' | 'end'>,
): WikiLine[] {
  const found: WikiLine[] = [];
  let i = start;
  while (i < end) {
    const line = text.lines[i];
    if (line === undefined) break;
    const inner =
      i > start && line.level !== undefined
        ? items.find((item) => item.start === i && item.end <= end)
        : undefined;
    found.push(inner === undefined ? line : { text: `- ${inner.name} → ${page}#${inner.id}` });
    i = inner === undefined ? i + 1 : inner.end;
  }
  return found;
}

// 搜索数据和列表都认不出时，页面上的任何锚点也可以取。
function anyAnchor(text: WikiPageText, wantedId: string): Item | undefined {
  const anchor = text.anchors.find((one) => fold(one.id) === wantedId);
  return anchor === undefined
    ? undefined
    : {
        id: anchor.id,
        name: anchor.id,
        start: anchor.start,
        end: anchor.end ?? headingEnd(text.lines, anchor.start),
      };
}

export function answerPage(
  found: {
    readonly page: string;
    readonly anchor: string | null;
    readonly names?: ReadonlyMap<string, string>;
  },
  text: WikiPageText,
  part = 1,
): WikiResult {
  const { page } = found;
  const items = outline(text, found.names ?? new Map());
  if (found.anchor === null) {
    if (items.length === 0) {
      return paged(text.lines, part, { status: 'text', address: page, hits: [] });
    }
    const hits = items.map(({ id, name }) => ({ name, address: `${page}#${id}` }));
    const title = `## ${bare(text.lines[0]?.text ?? page)}`;
    return listed(hits, part, { address: page, title });
  }
  const anchor = fold(found.anchor);
  const item =
    items.find((one) => fold(one.id) === anchor) ??
    anyAnchor(text, anchor) ??
    items.find((one) => fold(one.name) === anchor);
  if (item === undefined) {
    return missing(`${page}#${found.anchor}`);
  }
  return paged(linesOf(text, page, items, item), part, {
    status: 'text',
    address: `${page}#${item.id}`,
    hits: [],
  });
}

/** 给 AI 看的文字。 */
export function wikiText(result: WikiResult): string {
  return result.more === null ? result.text : `${result.text}\nmore: part ${result.more}`;
}
