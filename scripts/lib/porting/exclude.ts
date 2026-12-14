// 排除清单：docs/porting/exclude.json 是手写的，写明哪些条目不移植、为什么。
// status 把命中的条目标成「排除」；一条都没命中的排除项是写错了，报出来。
import type { ExcludeEntry, Ledger, LedgerJavaFile } from './types.ts';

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
    const matched = (files.get(`${entry.repo}/${entry.file}`) ?? []).flatMap((file) =>
      entry.name === undefined ? file.items : file.items.filter((item) => item.name === entry.name),
    );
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

const NO_REASON = 'exclude.json 里没有写原因';
