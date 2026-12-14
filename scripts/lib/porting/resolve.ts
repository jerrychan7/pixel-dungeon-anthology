// 把头注释里的引用接到清单条目上：先按引用里写的路径找到清单里的文件，再按片段、「含」里的名字或行号段挑出条目。
import { lineItem, symbolItem } from '../refs/items.ts';
import { resolveLinkTarget } from '../refs/links.ts';
import type { ParsedRef } from './headers.ts';
import { itemLabel } from './report.ts';
import type { Ledger, LedgerItem, LedgerJavaFile } from './types.ts';
import { UPSTREAM_DIR } from './upstream.ts';

export interface Located {
  readonly repo: string;
  readonly file: LedgerJavaFile;
}

/** 引用里写的路径在清单里找到了哪个文件；找不到，或者同名的文件不止一个。 */
export type Place =
  | { readonly kind: 'found'; readonly located: Located }
  | { readonly kind: 'missing'; readonly path: string }
  | { readonly kind: 'ambiguous'; readonly path: string };

export interface Selection {
  readonly items: readonly LedgerItem[];
  /** 引用指到了清单里没有的条目，一条一句。 */
  readonly errors: readonly string[];
}

export interface Lookup {
  /** 按引用里写的路径找清单里的文件。sourceRel 是写这个引用的文件相对仓库根的路径。 */
  locate(ref: ParsedRef, sourceRel: string): Place;
  /** 从一个清单文件的条目里挑出引用指到的那些。 */
  select(file: LedgerJavaFile, ref: ParsedRef): Selection;
}

export function createLookup(ledger: Ledger): Lookup {
  const direct = new Map<string, Located>();
  const suffixes = new Map<string, Located[]>();
  for (const repo of ledger.repos)
    for (const file of repo.java) {
      const located = { repo: repo.repo, file };
      direct.set(`${repo.repo}/${file.file}`, located);
      for (const suffix of suffixesOf(file.file)) {
        suffixes.set(suffix, [...(suffixes.get(suffix) ?? []), located]);
      }
    }
  return {
    locate: (ref, sourceRel) => locate(ref, sourceRel, direct, suffixes),
    select,
  };
}

function suffixesOf(path: string): readonly string[] {
  const parts = path.split('/');
  return parts.map((_, index) => parts.slice(index).join('/'));
}

function locate(
  ref: ParsedRef,
  sourceRel: string,
  direct: ReadonlyMap<string, Located>,
  suffixes: ReadonlyMap<string, readonly Located[]>,
): Place {
  if (ref.form === 'link') {
    const repoRel = resolveLinkTarget(sourceRel, ref.path).repoRel;
    const key =
      repoRel !== undefined && repoRel.startsWith(`${UPSTREAM_DIR}/`)
        ? repoRel.slice(UPSTREAM_DIR.length + 1)
        : undefined;
    const found = key === undefined ? undefined : direct.get(key);
    return found === undefined
      ? { kind: 'missing', path: ref.path }
      : { kind: 'found', located: found };
  }
  // 反引号或裸路径：开头的 / 与 pd.ignore/ 可以省略，写了也不碍事。
  const path = ref.path.replace(/^\//, '').replace(/^pd\.ignore\//, '');
  const exact = direct.get(path);
  if (exact !== undefined) return { kind: 'found', located: exact };
  const candidates = suffixes.get(path) ?? [];
  if (candidates.length === 1 && candidates[0] !== undefined)
    return { kind: 'found', located: candidates[0] };
  return candidates.length > 1
    ? { kind: 'ambiguous', path: ref.path }
    : { kind: 'missing', path: ref.path };
}

function select(file: LedgerJavaFile, ref: ParsedRef): Selection {
  if (ref.items.length > 0) return byFragment(file, ref.items);
  if (ref.names.length > 0) return byNames(file, ref.names);
  if (ref.range !== null) return byRange(file, ref.range);
  return { items: file.items, errors: [] };
}

/** 链接片段里的项：行号段、条目名、带行段的条目名。 */
function byFragment(file: LedgerJavaFile, parts: readonly string[]): Selection {
  const picked = new Set<LedgerItem>();
  const errors: string[] = [];
  for (const part of parts) {
    const line = lineItem(part);
    const symbol = symbolItem(part);
    if (part.length === 0) errors.push('片段里有空项');
    else if (line !== null) merge(picked, errors, byRange(file, line));
    else if (symbol === null) errors.push(`片段项的写法不对：${part}`);
    else merge(picked, errors, byName(file, symbol.name, symbol.range));
  }
  return { items: [...picked], errors };
}

/** 「含 a()、b()」里的名字：同名的方法全部重载都算。 */
function byNames(file: LedgerJavaFile, names: readonly string[]): Selection {
  const picked = new Set<LedgerItem>();
  const errors: string[] = [];
  for (const name of names) merge(picked, errors, byName(file, name, null));
  return { items: [...picked], errors };
}

function byName(
  file: LedgerJavaFile,
  raw: string,
  range: readonly [number, number] | null,
): Selection {
  const name = raw.replace(/\(\s*\)$/, '');
  const sameName = file.items.filter((item) => item.name === name);
  // 「名字:起-止」和 check-refs 是同一个意思：行段要落在符号的起始行与结束行之间，靠它挑出重载里的那一个。
  const found =
    range === null
      ? sameName
      : sameName.filter((item) => item.startLine <= range[0] && range[1] <= item.endLine);
  return found.length > 0
    ? { items: found, errors: [] }
    : {
        items: [],
        errors: [
          `${file.file} 里找不到条目：${raw}${range === null ? '' : `（第 ${range[0]}–${range[1]} 行）`}`,
        ],
      };
}

/**
 * 行号段：整个落在行号段里的条目都算，覆盖整个文件就是全部条目。
 * 一个条目都没整个落在行号段里、也没有条目被盖住一部分时（例如写在某个方法中间的几行，或者只有几个字段），
 * 算包住它的最里层那个条目。
 * 只盖住一部分的方法算不准，不算进去，报出来让写的人改成条目名或把行号段拉全；
 * 行号段里已经有整个条目时，类型被盖住一部分不用报，类型的状态本来就跟着它的方法走。
 */
function byRange(file: LedgerJavaFile, range: readonly [number, number]): Selection {
  const lines = `第 ${range[0]}–${range[1]} 行`;
  if (range[0] < 1 || range[1] < range[0])
    return { items: [], errors: [`${file.file} 的行号段不合法：${lines}`] };
  const inside = file.items.filter(
    (item) => range[0] <= item.startLine && item.endLine <= range[1],
  );
  if (inside.length === 0) return insideOneItem(file, range, lines);
  const partial = file.items.filter((item) => item.kind === 'method' && straddles(item, range));
  return {
    items: inside,
    errors: partial.map(
      (item) => `${file.file} ${lines}只盖住了 ${itemLabel(item)} 的一部分，没有算进去`,
    ),
  };
}

/**
 * 行号段里没有任何条目整个落在里面：有条目被盖住一部分就只报错；
 * 行号段整个在一个条目里面就算这个条目；都不沾就是没有条目。
 */
function insideOneItem(
  file: LedgerJavaFile,
  range: readonly [number, number],
  lines: string,
): Selection {
  const cut = file.items.filter((item) => straddles(item, range));
  if (cut.length > 0)
    return {
      items: [],
      errors: cut.map((item) => `${file.file} ${lines}只盖住了 ${itemLabel(item)} 的一部分`),
    };
  const hosts = file.items.filter((item) => item.startLine <= range[0] && range[1] <= item.endLine);
  const innermost = hosts.sort((left, right) => right.startLine - left.startLine)[0];
  return innermost !== undefined
    ? { items: [innermost], errors: [] }
    : { items: [], errors: [`${file.file} ${lines}里没有清单条目`] };
}

/** 条目和行号段有交集，但谁也不包含谁：条目被盖住了一部分。 */
function straddles(item: LedgerItem, range: readonly [number, number]): boolean {
  const overlaps = item.startLine <= range[1] && range[0] <= item.endLine;
  const nested =
    (range[0] <= item.startLine && item.endLine <= range[1]) ||
    (item.startLine <= range[0] && range[1] <= item.endLine);
  return overlaps && !nested;
}
function merge(picked: Set<LedgerItem>, errors: string[], selection: Selection): void {
  for (const item of selection.items) picked.add(item);
  errors.push(...selection.errors);
}
