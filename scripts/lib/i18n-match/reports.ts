// 覆盖情况、和已提交词条的对照。新写的。

import { at, type Catalog, textAt, translated } from './load.ts';
import { type Index, match, type Options, type Result } from './match.ts';

/** 一种语言的一个键：项目里现在的译文和出处，以及脚本从头配出来的结果。 */
export interface Row {
  readonly scope: string;
  readonly dir: string;
  readonly key: string;
  readonly en: string;
  readonly current: string | undefined;
  readonly origin: unknown;
  readonly result: Result;
}

export async function rows(
  root: string,
  list: readonly Catalog[],
  indexes: readonly Index[],
  options: Options,
): Promise<Row[]> {
  const found = await Promise.all(
    list.map(async ({ dir, scope, en, keys }) => {
      const { table, sources } = await translated(root, dir, options.code);
      return keys.map((key): Row => {
        const english = textAt(en, key) ?? '';
        const result = match({ scope, key, en: english }, indexes, options);
        const origin: unknown =
          typeof sources === 'object' && sources !== null ? Reflect.get(sources, key) : undefined;
        return {
          scope,
          dir,
          key,
          en: english,
          current: textAt(table, key),
          origin,
          // 复数词条每种形式要各写一条，脚本不自动填。
          result:
            result.status === 'auto' && typeof at(en, key) !== 'string'
              ? {
                  status: 'review',
                  why: '复数词条要按形式写',
                  candidates: [result.picked.candidate],
                }
              : result,
        };
      });
    }),
  );
  return found.flat();
}

export function groupOf(scope: string): string {
  const found = /^(?:logic\/)?(items|actors|levels|ui|content)\b/.exec(scope)?.[1];
  return found ?? 'logic 其他';
}

export interface Coverage {
  total: number;
  filled: number;
  /** 缺，但来源里有对得上或接近的条目，要人看过再填。 */
  ready: number;
  /** 缺，来源里什么都没有。 */
  nothing: number;
}

export function coverage(list: readonly Row[], group: (row: Row) => string): Map<string, Coverage> {
  const found = new Map<string, Coverage>();
  for (const row of list) {
    const name = group(row);
    const sum = found.get(name) ?? { total: 0, filled: 0, ready: 0, nothing: 0 };
    found.set(name, sum);
    sum.total += 1;
    if (row.current !== undefined) {
      sum.filled += 1;
    } else if (row.result.status === 'none') {
      sum.nothing += 1;
    } else {
      sum.ready += 1;
    }
  }
  return found;
}

export type Difference =
  /** 脚本配出来的和项目里的一样。 */
  | '一致'
  /** 项目里是自译或改过字的，出处里写了原因。 */
  | '人工改过或自译'
  /** 项目里照抄的那一条，在脚本列给人看的条目里，或者和脚本取的译文不同但列得出来。 */
  | '人从候选里挑的'
  /** 项目里照抄某个来源，脚本取了另一条或者根本没找到它。 */
  | '取了别的或没找到'
  /** 项目里没填，脚本会填。 */
  | '脚本多填';

function listed(row: Row): boolean {
  if (!Array.isArray(row.origin) || row.result.status !== 'review') {
    return false;
  }
  const [repo, key] = row.origin as unknown[];
  return row.result.candidates.some((one) => one.source === repo && one.key === key);
}

/** 两边都没有时返回 null。首尾空格不算差别。 */
export function difference(row: Row): Difference | null {
  const auto = row.result.status === 'auto' ? row.result.picked.text : undefined;
  if (row.current === undefined) {
    return auto === undefined ? null : '脚本多填';
  }
  if (auto?.replaceAll(/^ +| +$/g, '') === row.current.replaceAll(/^ +| +$/g, '')) {
    return '一致';
  }
  if (typeof row.origin === 'object' && row.origin !== null && !Array.isArray(row.origin)) {
    return '人工改过或自译';
  }
  return listed(row) ? '人从候选里挑的' : '取了别的或没找到';
}
