// 排除清单：docs/porting/exclude.json 是手写的，写明哪些条目不移植、为什么。
// status 把命中的条目标成「排除」；一条都没命中的排除项是写错了，报出来。
import type { ExcludeEntry, Ledger, LedgerItem, LedgerJavaFile } from './types.ts';

export const EXCLUDE_FILE = 'docs/porting/exclude.json';

export interface Exclusion {
  /** 条目 id 到排除原因。 */
  readonly ids: ReadonlyMap<string, string>;
  /** 没有命中任何清单条目的排除项，一条一句。 */
  readonly errors: readonly string[];
}

export function excludeIds(ledger: Ledger, entries: readonly ExcludeEntry[]): Exclusion {
  const files = new Map<string, LedgerJavaFile[]>();
  for (const repo of ledger.repos)
    for (const file of repo.java) {
      const key = `${repo.repo}/${file.file}`;
      files.set(key, [...(files.get(key) ?? []), file]);
    }
  const ids = new Map<string, string>();
  const errors: string[] = [];
  entries.forEach((entry, index) => {
    const named = (files.get(`${entry.repo}/${entry.file}`) ?? []).flatMap((file) =>
      entry.name === undefined ? file.items : file.items.filter((item) => item.name === entry.name),
    );
    const matched = atLines(named, entry.lines);
    if (named.length > 0 && entry.lines !== undefined) {
      const problem = linesProblem(named, matched, entry.lines);
      if (problem !== null) {
        errors.push(
          `${EXCLUDE_FILE} 第 ${index + 1} 条的 lines ${problem}：${entry.repo}/${entry.file} 的 ${entry.name ?? '全部条目'}`,
        );
        return;
      }
    }
    if (matched.length === 0) {
      errors.push(
        `${EXCLUDE_FILE} 第 ${index + 1} 条没有命中任何条目：${entry.repo}/${entry.file}${entry.name === undefined ? '' : ` 的 ${entry.name}`}`,
      );
      return;
    }
    // 没写 reason 的条目已经由 parseExclude 报成错误；排除照样生效，原因写成一句说明，
    // 写出去的 coverage.json 里才不会出现空字符串（types.ts 里 ExcludeEntry 的 reason 不能是空的）。
    for (const item of matched) ids.set(item.id, entry.reason === '' ? NO_REASON : entry.reason);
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
    const named =
      entry.name === undefined ? items : items.filter((item) => item.name === entry.name);
    for (const item of atLines(named, entry.lines)) ids.add(item.id);
  }
  return ids;
}

function atLines(items: readonly LedgerItem[], lines: string | undefined): readonly LedgerItem[] {
  if (lines === undefined) return items;
  return items.filter((item) => rangeOf(item) === lines);
}

function rangeOf(item: LedgerItem): string {
  return `${item.startLine}-${item.endLine}`;
}

/** 行号段用错了时，返回说明；没有错返回 null。 */
function linesProblem(
  named: readonly LedgerItem[],
  matched: readonly LedgerItem[],
  lines: string,
): string | null {
  // 没有同名的就不许写：行号会随钉住的提交变，能不写就不写。
  if (named.length === 1) return `不用写，这个名字只有一个条目`;
  if (matched.length > 0) return null;
  return `是 ${lines}，对不上任何条目，同名的条目在 ${named.map(rangeOf).join('、')}`;
}

const NO_REASON = 'exclude.json 里没有写原因';
