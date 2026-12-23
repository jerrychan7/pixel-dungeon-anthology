// 生成器的缓存键要包括生成它的代码。这里沿 import 找出一个文件用到的全部源文件，免得手写清单漏掉。新写的。

import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';

// 相对路径的 import 和 export … from。只 import 类型的语句不影响运行结果，不算；npm 包也不算。
const RELATIVE = /^(?:import|export)\s+(?!type\s)(?:[^'";]*?\sfrom\s+)?['"](\.{1,2}\/[^'"]+)['"]/gm;

const isFile = (path: string): boolean => existsSync(path) && statSync(path).isFile();

function resolve(from: string, specifier: string): string {
  const base = join(dirname(from), specifier);
  const found = [base, `${base}.ts`, join(base, 'index.ts')].find(isFile);
  if (found === undefined) {
    throw new Error(`${from} 引用的 ${specifier} 找不到。`);
  }
  return found;
}

/** entries 和它们直接、间接引用的全部文件，绝对路径。 */
export function codeFiles(...entries: readonly string[]): string[] {
  const seen = new Set<string>();
  const waiting = [...entries];
  for (let file = waiting.pop(); file !== undefined; file = waiting.pop()) {
    if (!seen.has(file)) {
      seen.add(file);
      for (const [, specifier = ''] of readFileSync(file, 'utf8').matchAll(RELATIVE)) {
        waiting.push(resolve(file, specifier));
      }
    }
  }
  return [...seen].toSorted();
}
