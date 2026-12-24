// 扫描规则代码里的随机数、伤害和挂状态，核对负责的分类都说明过：要么取到了某个字段，要么写明
// 为什么不取。用解析器找调用处，不看行号，所以别处的改动不会让说明对不上。

import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parseSync } from 'vite';
import { ANCHORS, SAME_AS } from './anchors';
import type { CategoryName, EntryId } from './types';
import { SCAN_TABLE, type ScanKind } from './scan-table';

/**
 * read 写取数结果里的字段名，这个字段要出现在对应条目的数据里；skip 写为什么不取。
 * 对应哪个条目按文件和类名推出；推不出（父类、Char 这类）或者推得不对时写 entry。
 */
export type SiteNote =
  | { readonly read: string; readonly entry?: EntryId }
  | { readonly skip: string };

/** 文件（从 src/logic/ 起）→ 调用处 → 说明。调用处的写法是「类.方法: 调用的源码」。 */
export type SiteTable = Readonly<Record<string, Readonly<Record<string, SiteNote>>>>;

const LOGIC = fileURLToPath(new URL('../../logic/', import.meta.url));

interface Node {
  readonly type: string;
  readonly start: number;
  readonly end: number;
  readonly [key: string]: unknown;
}

function isNode(value: unknown): value is Node {
  return typeof value === 'object' && value !== null && 'type' in value && 'start' in value;
}

export interface Site {
  readonly key: string;
  readonly kind: ScanKind;
}

function kindOf(callee: string): ScanKind | null {
  if (/^Random\.\w+$/.test(callee)) {
    return 'random';
  }
  if (callee.endsWith('.damage')) {
    return 'damage';
  }
  return /\.attachTo$|^Buff\.(affect|append|prolong)$/.test(callee) ? 'attach' : null;
}

// 类、方法和顶层变量进调用处的名字；方法里的局部变量不进，改个变量名不该让说明对不上。
function scopeOf(
  node: Node,
  scope: readonly string[],
  text: (node: unknown) => string,
): readonly string[] {
  const local = node.type === 'VariableDeclarator' && scope.length > 0;
  if (local || !NAMED.has(node.type)) {
    return scope;
  }
  const name = text(node.type === 'MethodDefinition' ? node['key'] : node['id']);
  return name === '' ? scope : [...scope, name];
}

const NAMED: ReadonlySet<string> = new Set([
  'ClassDeclaration',
  'FunctionDeclaration',
  'MethodDefinition',
  'VariableDeclarator',
]);

/** 一个文件里的全部调用处。同样的写法出现几次时，后面的接 #2、#3。 */
export function findSites(file: string, source: string): Site[] {
  const sites: Site[] = [];
  const seen = new Map<string, number>();
  const text = (node: unknown): string =>
    isNode(node) ? source.slice(node.start, node.end).replaceAll(/\s+/g, ' ') : '';
  const add = (scope: readonly string[], kind: ScanKind, node: Node): void => {
    const base = `${scope.join('.')}: ${text(node)}`;
    const count = (seen.get(base) ?? 0) + 1;
    seen.set(base, count);
    sites.push({ key: count === 1 ? base : `${base} #${count}`, kind });
  };
  const walk = (value: unknown, scope: readonly string[]): void => {
    if (Array.isArray(value)) {
      for (const child of value) {
        walk(child, scope);
      }
      return;
    }
    if (!isNode(value)) {
      return;
    }
    const inner = scopeOf(value, scope, text);
    if (value.type === 'CallExpression') {
      const kind = kindOf(text(value['callee']));
      if (kind !== null) {
        add(inner, kind, value);
      }
    }
    if (
      value.type === 'AssignmentExpression' &&
      /\.(HT|defenseSkillValue)$/.test(text(value['left'])) &&
      inner.at(-1) !== 'constructor'
    ) {
      add(inner, 'value', value);
    }
    for (const child of Object.values(value)) {
      walk(child, inner);
    }
  };
  walk(parseSync(file, source).program, []);
  return sites;
}

/** src/logic/ 下参加扫描的文件：不含测试和测试工具。 */
export function ruleFiles(): string[] {
  return readdirSync(LOGIC, { recursive: true, encoding: 'utf8' })
    .map((file) => file.replaceAll('\\', '/'))
    .filter((file) => file.endsWith('.ts') && !/\.test\.ts$|(^|\/)(testing|i18n)\//.test(file))
    .toSorted((a, b) => a.localeCompare(b, 'en'));
}

export function ownerOf(file: string): (typeof SCAN_TABLE)[number] | null {
  return (
    SCAN_TABLE.find(([path]) => (path.endsWith('/') ? file.startsWith(path) : file === path)) ??
    null
  );
}

function sitesOf(file: string): Site[] {
  return findSites(file, readFileSync(LOGIC + file, 'utf8'));
}

/** 有调用处、却没有归到任何分类的文件。 */
export function unownedFiles(): string[] {
  return ruleFiles().filter((file) => ownerOf(file) === null && sitesOf(file).length > 0);
}

/** 这个分类负责的文件里要说明的调用处，按文件分。 */
export function sitesFor(category: CategoryName): Record<string, string[]> {
  const found: Record<string, string[]> = {};
  for (const file of ruleFiles()) {
    const row = ownerOf(file);
    if (row !== null && row[1] === category) {
      const keys = sitesOf(file)
        .filter(({ kind }) => row[2].includes(kind))
        .map(({ key }) => key);
      if (keys.length > 0) {
        found[file] = keys;
      }
    }
  }
  return found;
}

/** 这一处按文件和类名对应哪个条目；推不出时返回 null。 */
export function entryOfSite(file: string, key: string): EntryId | null {
  const path = file.replace(/\.ts$/, '').replaceAll('/', '.');
  const name = /^\w+/.exec(key)?.[0] ?? '';
  const candidates = [`${path}.${name}`, path, `${path}.Seed`];
  const found = candidates.find((id) => ANCHORS[SAME_AS[id] ?? id] !== undefined);
  return found === undefined ? null : (SAME_AS[found] ?? found);
}

function noteProblem(
  file: string,
  key: string,
  note: SiteNote,
  fields: (id: EntryId) => ReadonlySet<string>,
): string | null {
  if ('skip' in note) {
    return note.skip === '' ? `${file} ${key}：skip 没写原因` : null;
  }
  const entry = note.entry ?? entryOfSite(file, key);
  if (entry === null) {
    return `${file} ${key}：推不出是哪个条目，在说明里写 entry`;
  }
  return fields(entry).has(note.read)
    ? null
    : `${file} ${key}：取数结果里 ${entry} 的数据没有叫 ${note.read} 的字段`;
}

/**
 * 说明表和实际的调用处对不上的地方。required 是要说明的调用处，data 是取数结果。缺说明的按可以
 * 直接粘进 sites.ts 的写法列出。
 */
export function siteProblems(
  required: Readonly<Record<string, readonly string[]>>,
  table: SiteTable,
  data: unknown,
): string[] {
  const known = new Map<EntryId, ReadonlySet<string>>();
  const fields = (id: EntryId): ReadonlySet<string> => {
    const found = known.get(id) ?? fieldsAbout(data, id);
    known.set(id, found);
    return found;
  };
  const problems: string[] = [];
  for (const [file, keys] of Object.entries(required)) {
    for (const key of keys) {
      const note = table[file]?.[key];
      const problem =
        note === undefined
          ? `没有说明：'${file}': { ${JSON.stringify(key)}: { skip: '' } }`
          : noteProblem(file, key, note, fields);
      if (problem !== null) {
        problems.push(problem);
      }
    }
  }
  for (const [file, notes] of Object.entries(table)) {
    for (const key of Object.keys(notes)) {
      if (!(required[file]?.includes(key) ?? false)) {
        problems.push(`规则代码里没有这一处了，删掉：'${file}' ${key}`);
      }
    }
  }
  return problems;
}

function fieldsOf(data: unknown, into: Set<string>): Set<string> {
  if (Array.isArray(data)) {
    for (const item of data) {
      fieldsOf(item, into);
    }
  } else if (typeof data === 'object' && data !== null) {
    for (const [key, value] of Object.entries(data)) {
      into.add(key);
      fieldsOf(value, into);
    }
  }
  return into;
}

/**
 * 取数结果里属于一个条目的全部字段名。属于它的部分是：键等于它编号的值，和 id 字段等于它编号
 * 的对象。
 */
export function fieldsAbout(
  data: unknown,
  id: EntryId,
  into: Set<string> = new Set(),
): Set<string> {
  if (Array.isArray(data)) {
    for (const item of data) {
      fieldsAbout(item, id, into);
    }
  } else if (typeof data === 'object' && data !== null) {
    if ('id' in data && data.id === id) {
      return fieldsOf(data, into);
    }
    for (const [key, value] of Object.entries(data)) {
      if (key === id) {
        fieldsOf(value, into);
      } else {
        fieldsAbout(value, id, into);
      }
    }
  }
  return into;
}
