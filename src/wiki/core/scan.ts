// 扫描规则代码里的随机数、伤害和挂状态，核对负责的分类都说明过：要么取到了某个字段，要么写明
// 为什么不取。用解析器找调用处，不看行号，所以别处的改动不会让说明对不上。

import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parseSync } from 'vite';
import type { CategoryName } from './types';
import { SCAN_TABLE, type ScanKind } from './scan-table';

/** read 写取数结果里的字段名；skip 写为什么不取。 */
export type SiteNote = { readonly read: string } | { readonly skip: string };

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

/**
 * 说明表和实际的调用处对不上的地方。required 是要说明的调用处，fields 是取数结果里出现过的
 * 全部字段名。缺说明的按可以直接粘进 sites.ts 的写法列出。
 */
export function siteProblems(
  required: Readonly<Record<string, readonly string[]>>,
  table: SiteTable,
  fields: ReadonlySet<string>,
): string[] {
  const problems: string[] = [];
  for (const [file, keys] of Object.entries(required)) {
    for (const key of keys) {
      const note = table[file]?.[key];
      if (note === undefined) {
        problems.push(`没有说明：'${file}': { ${JSON.stringify(key)}: { skip: '' } }`);
      } else if ('skip' in note ? note.skip === '' : !fields.has(note.read)) {
        problems.push(
          'skip' in note
            ? `${file} ${key}：skip 没写原因`
            : `${file} ${key}：取数结果里没有叫 ${note.read} 的字段`,
        );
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

/** 数据里出现过的全部字段名。 */
export function fieldsOf(data: unknown, into: Set<string> = new Set()): Set<string> {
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
