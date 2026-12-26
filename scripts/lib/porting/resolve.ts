// 把头注释里的引用接到清单条目上：先按引用里写的路径找到清单里的文件，有片段就按片段挑条目，
// 没有片段就按「含」里的名字和行号段挑，两样都写了就合在一起。
// 条目包括类型、方法和属性（字段、常量、枚举常量）：写名字时同名的都算，行号段落在字段的声明行里时选中最里层的条目。
// 怎么挑在 scripts/lib/refs/select.ts 里。这里留着的只有两样：「含 a()、b()」这种写法的解析（见 headers.ts），
// 以及把挑的时候记下的问题拼成报错的句子。
import { resolveLinkTarget } from '../refs/links.ts';
import { splitUpstreamPath, UPSTREAM_DIR } from '../refs/lock.ts';
import { matchesScope, variantOf } from '../variants.ts';
import type { Game } from './selection.ts';
import { selectItems, selectLineRange, selectName } from '../refs/select.ts';
import type { FragmentSelection, SelectionProblem } from '../refs/select.ts';
import type { ParsedRef } from './headers.ts';
import { itemLabel } from './report.ts';
import type { Ledger, LedgerItem, LedgerJavaFile } from './types.ts';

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

/** 没写仓库键的旧声明只属于原版。先在全量清单找裸路径，不能让范围碰巧把重名文件筛成唯一一个。 */
export function includesRef(
  ref: ParsedRef,
  source: string,
  lookup: Lookup,
  game: Game,
  scope?: string,
): boolean {
  const path =
    ref.form === 'link'
      ? resolveLinkTarget(source, ref.path).repoRel
      : `${UPSTREAM_DIR}/${ref.path.replace(/^\//, '').replace(/^pd\.ignore\//, '')}`;
  const target = path === undefined ? null : splitUpstreamPath(path);
  if (target && variantOf(target.repoKey) !== undefined)
    return (
      variantOf(target.repoKey) === game && matchesScope(target.repoKey, target.filePath, scope)
    );
  if (game !== 'original') return false;
  if (scope === undefined) return true;
  const place = lookup.locate(ref, source);
  return place.kind === 'found'
    ? matchesScope(place.located.repo, place.located.file.file, scope)
    : matchesScope('', ref.path, scope);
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

/**
 * 片段优先。没有片段时按「含 a()、b()」里的名字和「第 N–M 行」的行号段挑：这两样取自引用后面同一段文字，可以同时有，
 * 同时有就各算各的再合在一起，同一个条目只算一次，两边的错误也都报出来；两样都没有时是整个文件。
 * 挑条目用的是声明规则，比调研文档的规则宽（见 docs/porting/README.md 的「声明怎么写」）。
 */
function select(file: LedgerJavaFile, ref: ParsedRef): Selection {
  const table = { members: file.items };
  if (ref.items.length > 0) return toSelection(file, selectItems(table, ref.items, 'declaration'));
  const parts: Selection[] = [];
  // 「含 a()、b()」里的名字只选方法和构造器，同名的重载都算。
  for (const name of ref.names)
    parts.push(
      toSelection(file, selectName(table, name, null, 'declaration', { methodsOnly: true })),
    );
  if (ref.range !== null)
    parts.push(toSelection(file, selectLineRange(table, ref.range, 'declaration')));
  if (parts.length === 0) return { items: file.items, errors: [] };
  const picked = new Set<LedgerItem>();
  const errors: string[] = [];
  for (const part of parts) merge(picked, errors, part);
  return { items: [...picked], errors };
}

/** 把 select.ts 记下的问题拼成报错的句子。声明写错了就要改，所以这里每一种问题都报出来。 */
function toSelection(file: LedgerJavaFile, picked: FragmentSelection<LedgerItem>): Selection {
  return {
    items: picked.selected,
    errors: picked.problems.map((problem) => describe(file, problem)),
  };
}

function lines(range: readonly [number, number]): string {
  return `第 ${range[0]}–${range[1]} 行`;
}

function describe(file: LedgerJavaFile, problem: SelectionProblem<LedgerItem>): string {
  switch (problem.kind) {
    case 'invalidRange':
      return `${file.file} 的行号段不合法：${lines(problem.range)}`;
    case 'emptyItem':
      return '片段里有空项';
    case 'malformedItem':
      return `片段项的写法不对：${problem.item}`;
    case 'nameNotFound':
      return problem.methodsOnly
        ? `${file.file} 里找不到方法：${problem.raw}()`
        : `${file.file} 里找不到条目：${problem.raw}${
            problem.range === null ? '' : `（第 ${problem.range[0]}–${problem.range[1]} 行）`
          }`;
    case 'partlyCovered':
      return `${file.file} ${lines(problem.range)}只盖住了 ${itemLabel(problem.member)} 的一部分${
        problem.selectedOthers ? '，没有算进去' : ''
      }`;
    case 'noMember':
      return `${file.file} ${lines(problem.range)}里没有清单条目`;
  }
}

function merge(picked: Set<LedgerItem>, errors: string[], selection: Selection): void {
  for (const item of selection.items) picked.add(item);
  errors.push(...selection.errors);
}
