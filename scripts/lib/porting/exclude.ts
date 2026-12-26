// 排除清单：docs/porting/exclude.json 是手写的，写明哪些条目不移植、为什么。
// status 把命中的条目标成「排除」；一条都没命中的排除项是写错了，报出来。
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { matchesScope, variantOf, type VariantId } from '../variants.ts';
import { parseExclude, readJson } from './json.ts';
import type { ExcludeEntry, Ledger, LedgerItem, LedgerJavaFile } from './types.ts';

export const EXCLUDE_FILE = 'docs/porting/exclude.json';

export function excludeFile(variant: VariantId): string {
  return variant === 'original' ? EXCLUDE_FILE : `docs/porting/${variant}/exclude.json`;
}

/** 只读所选变体的排除项，别的变体即使有同名的文件也不能套用。 */
export function loadExcludes(
  repoRoot: string,
  variant: VariantId,
  errors: string[],
): readonly ExcludeEntry[] {
  const path = excludeFile(variant);
  const file = join(repoRoot, path);
  if (!existsSync(file)) {
    errors.push(`没有 ${path}。`);
    return [];
  }
  try {
    const parsed = parseExclude(readJson(file), { validOnly: true });
    for (const error of parsed.errors) errors.push(`${path} 形状不对：${error}`);
    return parsed.value.filter((entry, index) => {
      if (variantOf(entry.repo) === variant) return true;
      errors.push(`${path} 第 ${index + 1} 条的仓库 ${entry.repo} 不属于 ${variant}。`);
      return false;
    });
  } catch (error) {
    errors.push(error instanceof Error ? error.message : String(error));
    return [];
  }
}

export interface Exclusion {
  /** 条目 id 到排除原因。 */
  readonly ids: ReadonlyMap<string, string>;
  /** 没有命中任何清单条目的排除项，一条一句。 */
  readonly errors: readonly string[];
}

export function excludeIds(
  ledger: Ledger,
  entries: readonly ExcludeEntry[],
  variant: VariantId = 'original',
  scope?: string,
): Exclusion {
  const files = new Map<string, LedgerJavaFile[]>();
  for (const repo of ledger.repos)
    for (const file of repo.java) {
      const key = `${repo.repo}/${file.file}`;
      files.set(key, [...(files.get(key) ?? []), file]);
    }
  const ids = new Map<string, string>();
  const errors: string[] = [];
  entries.forEach((entry, index) => {
    if (!matchesScope(entry.repo, entry.file, scope)) return;
    const items = (files.get(`${entry.repo}/${entry.file}`) ?? []).flatMap((file) => file.items);
    const matched = matchEntry(items, entry);
    if (typeof matched === 'string') {
      errors.push(
        `${excludeFile(variant)} 第 ${index + 1} 条${matched}：${entry.repo}/${entry.file}${entry.name === undefined ? '' : ` 的 ${entry.name}`}`,
      );
      return;
    }
    for (const item of matched) ids.set(item.id, entry.reason);
  });
  return { ids, errors };
}

/** 一个文件的排除项命中了这个文件的哪些条目：匹配的办法和 excludeIds 一样，不报错。 */
export function excludedIdsIn(
  items: readonly LedgerItem[],
  entries: readonly ExcludeEntry[],
): ReadonlySet<string> {
  const ids = new Set<string>();
  for (const entry of entries) {
    const matched = matchEntry(items, entry);
    if (typeof matched !== 'string') for (const item of matched) ids.add(item.id);
  }
  return ids;
}

/** 调研覆盖和移植进度用同一条规则。返回错误说明的排除项，两边都不采信。 */
function matchEntry(
  items: readonly LedgerItem[],
  entry: ExcludeEntry,
): readonly LedgerItem[] | string {
  if (!entry.reason.trim()) return '没有写排除理由';
  const named = entry.name === undefined ? items : items.filter((item) => item.name === entry.name);
  if (named.length === 0) return '没有命中任何条目';
  if (entry.lines === undefined) return named;
  if (entry.name === undefined) return '写了 lines，就要同时写 name';
  if (named.length === 1) return '的 lines 不用写，这个名字只有一个条目';
  const matched = named.filter((item) => rangeOf(item) === entry.lines);
  if (matched.length === 1) return matched;
  if (matched.length > 1) return `的 lines ${entry.lines} 同时命中多个条目`;
  return `的 lines 是 ${entry.lines}，对不上任何条目，同名的条目在 ${named.map(rangeOf).join('、')}`;
}

function rangeOf(item: LedgerItem): string {
  return `${item.startLine}-${item.endLine}`;
}
