// 生成器的缓存键要包括生成它的代码。这里沿 import 找出一个文件用到的全部源文件，免得手写清单漏掉。新写的。

import { createHash } from 'node:crypto';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../../..', import.meta.url));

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

/** 按这些文件的内容算一个哈希。路径按相对项目根、用 `/` 分隔的写法算，和机器、系统无关。 */
export function hashFiles(hash: ReturnType<typeof createHash>, files: readonly string[]): void {
  for (const path of files.toSorted()) {
    const content = readFileSync(path);
    const name = relative(ROOT, path).replaceAll('\\', '/');
    hash.update(`\0${name}\0${content.length}\0`).update(content);
  }
}

export interface CodeSnapshot {
  readonly files: readonly string[];
  /** 调用 snapshotCode 那一刻这些文件内容的哈希。 */
  readonly digest: string;
}

/**
 * 生成器在模块载入时调用一次。进程执行的是载入时的代码，之后磁盘上的代码改了也还在跑旧的，
 * 所以缓存键里代码的部分不能等用到时再读。
 */
export function snapshotCode(...entries: readonly string[]): CodeSnapshot {
  const files = codeFiles(...entries);
  const hash = createHash('sha256');
  hashFiles(hash, files);
  return { files, digest: hash.digest('hex') };
}
