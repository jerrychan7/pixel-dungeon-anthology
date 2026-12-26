// 一种语言在术语对照表里的那一列：导出成一个文件给一个代理填，填完核对、写回 glossary.json。几种语言
// 可以同时写回，靠锁排队，每次只改自己那一列。怎样用见 docs/operations/translating.md。新写的。

import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, renameSync, rmdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { glossaryFile, type Line, OWN, type TermEntry, uses } from './glossary.ts';

/** 文件里的一条。没改的条目原样留着。 */
export interface ColumnTerm {
  /** 说明和原来的译法，写回时不看。 */
  readonly note?: string;
  readonly tr: readonly string[];
  readonly from?: string;
  readonly grammar?: string;
  /** 改掉表里已经定下的译法时写原因。 */
  readonly reason?: string;
}

/** 键是 `类别/英文`。 */
export type Column = Readonly<Record<string, ColumnTerm>>;

export const columnKey = (entry: TermEntry): string => `${entry.category}/${entry.en}`;

const has = (entry: TermEntry, lang: string): boolean => (entry.tr[lang] ?? []).length > 0;

/** 这种语言还没有译法的条目。 */
export function unfilled(entries: readonly TermEntry[], lang: string): TermEntry[] {
  return entries.filter((entry) => !has(entry, lang));
}

/** 全部条目排成一个文件，一条一行；已经有的译法填好，没有的 tr 是空的。 */
export function columnText(entries: readonly TermEntry[], lang: string): string {
  const rows = entries.map((entry) => {
    const term: ColumnTerm = {
      ...(entry.note === undefined ? {} : { note: entry.note }),
      tr: entry.tr[lang] ?? [],
      ...(has(entry, lang) && entry.from?.[lang] === undefined
        ? {}
        : { from: entry.from?.[lang] ?? '' }),
      ...(entry.grammar?.[lang] === undefined ? {} : { grammar: entry.grammar[lang] }),
    };
    return `  ${JSON.stringify(columnKey(entry))}: ${JSON.stringify(term)}`;
  });
  return `{\n${rows.join(',\n')}\n}\n`;
}

function isText(value: unknown): value is string {
  return typeof value === 'string' && value.trim() !== '';
}

const FIELDS: ReadonlySet<string> = new Set(['note', 'tr', 'from', 'grammar', 'reason']);

function termProblems(value: unknown): string[] {
  if (typeof value !== 'object' || value === null) {
    return ['要写成 { "tr": [...], "from": "..." }'];
  }
  const problems = Object.keys(value)
    .filter((key) => !FIELDS.has(key))
    .map((key) => `不认识 ${key}`);
  const tr: unknown = Reflect.get(value, 'tr');
  if (!Array.isArray(tr) || !tr.every(isText)) {
    problems.push('tr 要是一组不为空的词');
  }
  for (const key of ['from', 'grammar', 'reason']) {
    const text: unknown = Reflect.get(value, key);
    if (text !== undefined && typeof text !== 'string') {
      problems.push(`${key} 要是文字`);
    }
  }
  return problems;
}

/** 读一个文件，写法不对的逐条报出来。 */
export function parseColumn(text: string): { column: Column; problems: string[] } {
  const data: unknown = JSON.parse(text);
  const entries: [string, unknown][] =
    typeof data === 'object' && data !== null && !Array.isArray(data) ? Object.entries(data) : [];
  const problems = entries.flatMap(([key, value]) =>
    termProblems(value).map((one) => `${key}：${one}`),
  );
  const column: Record<string, ColumnTerm> = {};
  if (problems.length === 0) {
    for (const [key, value] of entries) {
      // termProblems 查过这一条的每个字段。
      // oxlint-disable-next-line typescript/no-unsafe-type-assertion
      column[key] = value as ColumnTerm;
    }
  }
  return { column, problems };
}

/** 出处写得对不对：`词条目录:键` 要有这一条，而且译文里用着这个词。 */
function sourceProblem(
  lang: string,
  term: ColumnTerm,
  lines: ReadonlyMap<string, Line>,
): string | null {
  const from = term.from ?? '';
  if (from === OWN || /^(shattered|espd|remixed) \S+$/.test(from)) {
    return null;
  }
  const line = lines.get(from);
  if (line === undefined) {
    return `from 要写 词条目录:键、仓库 键（shattered、espd、remixed）或者 ${OWN}，现在是「${from}」`;
  }
  return uses(lang, line.text, term.tr) ? null : `${from} 里没有这个词：${line.text}`;
}

const same = (a: readonly string[], b: readonly string[]): boolean =>
  a.length === b.length && a.every((one, index) => one === b[index]);

/** 不认识的条目、没填的条目、没写出处的条目、改了旧译法没写原因的条目。lines 是这种语言的词条。 */
export function columnProblems(
  entries: readonly TermEntry[],
  lang: string,
  column: Column,
  lines: readonly Line[],
): string[] {
  const known = new Map(entries.map((entry) => [columnKey(entry), entry]));
  const byKey = new Map(lines.map((line) => [line.where, line]));
  const unknown = Object.keys(column)
    .filter((key) => !known.has(key))
    .map((key) => `${key}：表里没有这一条。要加的词写进报告，不写在这里`);
  const wrong = [...known].flatMap(([key, entry]) => {
    const term = column[key];
    const old = entry.tr[lang] ?? [];
    if (term === undefined || term.tr.length === 0) {
      return old.length === 0 || term !== undefined ? [`${key}：没有填`] : [];
    }
    if (same(term.tr, old)) {
      return [];
    }
    const source = sourceProblem(lang, term, byKey);
    return [
      ...(old.length > 0 && !isText(term.reason)
        ? [`${key}：改掉了表里的「${old.join('、')}」，要写 reason`]
        : []),
      ...(source === null ? [] : [`${key}：${source}`]),
    ];
  });
  return [...unknown, ...wrong];
}

/** 把一列写进条目里，别的语言不动。返回新的条目和改掉的旧译法。 */
export function withColumn(
  entries: readonly TermEntry[],
  lang: string,
  column: Column,
): { entries: TermEntry[]; changed: string[] } {
  const changed: string[] = [];
  const next = entries.map((entry): TermEntry => {
    const term = column[columnKey(entry)];
    if (term === undefined) {
      return entry;
    }
    const old = entry.tr[lang] ?? [];
    const grammar = isText(term.grammar)
      ? { grammar: { ...entry.grammar, [lang]: term.grammar } }
      : {};
    if (same(term.tr, old)) {
      return { ...entry, ...grammar };
    }
    if (old.length > 0) {
      changed.push(
        `${columnKey(entry)}：「${old.join('、')}」改成「${term.tr.join('、')}」，${term.reason ?? ''}`,
      );
    }
    return {
      ...entry,
      tr: { ...entry.tr, [lang]: term.tr },
      from: { ...entry.from, [lang]: term.from ?? '' },
      ...grammar,
    };
  });
  return { entries: next, changed };
}

function pause(milliseconds: number): void {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, milliseconds);
}

/** 占着锁做一件事。锁是一个目录，建得成就是占到了。 */
function locked<T>(lock: string, act: () => T): T {
  for (let tries = 0; ; tries += 1) {
    try {
      mkdirSync(lock);
      break;
    } catch (error) {
      if (tries >= 300) {
        throw new Error(`等了半分钟还占不到 ${lock}。没有别的 glossary 命令在跑时删掉它再来`, {
          cause: error,
        });
      }
      pause(100);
    }
  }
  try {
    return act();
  } finally {
    rmdirSync(lock);
  }
}

function readTable(file: string): { data: object; terms: TermEntry[] } {
  const data: unknown = JSON.parse(readFileSync(file, 'utf8'));
  const terms: unknown =
    typeof data === 'object' && data !== null ? Reflect.get(data, 'terms') : undefined;
  if (typeof data !== 'object' || data === null || !Array.isArray(terms)) {
    throw new Error(`${file} 不是术语表`);
  }
  // 表的格式由 glossary.test.ts 核对。
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  return { data, terms: terms as TermEntry[] };
}

/**
 * 在锁里读表、改表、写表：几种语言同时写回也不会互相盖掉。先写到旁边的文件、排好版再改名，
 * 别的命令不会读到写了一半的表。
 */
export function updateTable(
  root: string,
  change: (entries: readonly TermEntry[]) => TermEntry[],
  file = glossaryFile(''),
): void {
  locked(`${file}.lock`, () => {
    const { data, terms } = readTable(file);
    const temporary = `${file}.${process.pid}.json`;
    writeFileSync(temporary, `${JSON.stringify({ ...data, terms: change(terms) }, null, 2)}\n`);
    // Windows 不能直接执行 .bin 里的脚本，用 Node 启动 oxfmt 的命令行入口。
    const oxfmt = join(root, 'node_modules/oxfmt/bin/oxfmt');
    execFileSync(process.execPath, [oxfmt, temporary], { stdio: 'pipe' });
    renameSync(temporary, file);
  });
}
