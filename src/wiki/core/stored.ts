// 版本库里存下的取数结果。耗时的统计（例如关卡统计）由脚本算好存下，生成页面时只读。

import { existsSync, readFileSync } from 'node:fs';

/** 读一个存下的 JSON。文件还没有时返回 fallback。 */
export function readStored<T>(url: URL, fallback: T, check: (value: unknown) => value is T): T {
  if (!existsSync(url)) {
    return fallback;
  }
  const value: unknown = JSON.parse(readFileSync(url, 'utf8'));
  if (!check(value)) {
    throw new Error(`${url.pathname} 的内容和读它的代码对不上，重新生成它。`);
  }
  return value;
}
