// 语料：哪些 .md 算数、怎么读进来。
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { repoRelOf } from '../refs/paths.ts';
import { listMarkdown } from '../refs/scan.ts';
import { type Doc, parseDoc } from './sections.ts';

/**
 * 只用来指路的小节，`find` / `explore` 默认跳过，`--all` 才算进来。
 *
 * 这些小节命中数天然最高，而它们恰恰是最不该读的：一份索引逐条提到全库每个主题，任何关键词
 * 都能在里面撞上好几次，按命中数排序时稳居第一 —— 但它的作用是告诉你去读哪一份，不是回答
 * 问题。判据是显式名单，不按内容特征自动判定：按链接密度之类的阈值去猜，先砍掉的往往是
 * 论证最扎实的小节。
 *
 * 本仓的索引只有 docs/README.md 一份（见 docs/conventions/documentation.md），它整份就是
 * 「文件 → 一句话」的清单，所以名单里是它的顶级标题。
 */
export const INDEX_SECTIONS = new Set(['docs/README.md#文档']);

/** 名单里的小节所在的整份文档。`refs` 数源码位置的入度时整份都不算，`find` / `explore` 只跳过名单里那几节。 */
export function inIndexDoc(file: string): boolean {
  return [...INDEX_SECTIONS].some((id) => id.split('#')[0] === file);
}

/**
 * 默认语料里一份文档的目录层数：docs/ 当层与仓库根级都是 1，与 `find -maxdepth` 同一套计法，
 * 所以 `-D 1` 就是「只扫这一层，不进子目录」。
 */
function depthOf(file: string): number {
  return file.split('/').length - (file.startsWith('docs/') ? 1 : 0);
}

/**
 * 默认语料：docs/ 下全部 .md（递归）+ 仓库根级 .md，路径相对仓库根，按路径排序。
 * 与 `pnpm run refs` 核对的范围是同一份清单（同一个 listMarkdown）。`dirDepth` 给了值时
 * 只留 docs/ 下目录层数不超过它的文档；仓库根级的 .md 不受它限制。
 */
export function corpusFiles(repoRoot: string, dirDepth: number): string[] {
  return listMarkdown(repoRoot)
    .map((abs) => repoRelOf(repoRoot, abs))
    .filter((file) => dirDepth === Number.POSITIVE_INFINITY || depthOf(file) <= dirDepth)
    .sort();
}

/** 路径参数展开：目录 → 其下全部 .md（受目录层数限制）；文件原样，不存在也原样返回。 */
export function expand(target: string, dirDepth: number): string[] {
  const abs = resolve(target);
  if (!existsSync(abs) || !statSync(abs).isDirectory()) return [abs];
  const out: string[] = [];
  walkMd(abs, out, 1, dirDepth);
  return out.sort();
}

/** 递归收集 .md。起点的直接子项算第 1 层，目录层数小于 `limit` 才再往里进。 */
function walkMd(dir: string, out: string[], depth: number, limit: number): void {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const child = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (depth < limit) walkMd(child, out, depth + 1, limit);
    } else if (entry.isFile() && entry.name.endsWith('.md')) out.push(child);
  }
}

/** 读一份文档；读不到（路径不存在，或不是文件）返回 null。 */
export function loadDoc(file: string, abs: string): Doc | null {
  let text: string;
  try {
    text = readFileSync(abs, 'utf8');
  } catch {
    return null;
  }
  return parseDoc(file, abs, text);
}

/** 一次查询用到的全部文档，以及按路径现读一份文档的办法。 */
export interface Corpus {
  readonly repoRoot: string;
  /** 本次扫描范围内的文档，路径相对仓库根。 */
  readonly docs: readonly Doc[];
  /** 按相对仓库根的路径取文档：在 docs 里的直接给，不在的现读并记住结果；读不到返回 null。 */
  readonly load: (file: string) => Doc | null;
}

/**
 * 装入一次查询用的语料。`files` 是相对仓库根的路径，不在默认语料里的文件也读得进来。
 * 现读的结果按路径缓存：出边的目标文档会被同一条命令反复取用，不缓存的话每条指向它的
 * 链接都要重新解析一遍整份文档。
 */
export function openCorpus(repoRoot: string, files: readonly string[]): Corpus {
  const cache = new Map<string, Doc | null>();
  const load = (file: string): Doc | null => {
    if (!cache.has(file)) cache.set(file, loadDoc(file, resolve(repoRoot, file)));
    return cache.get(file) ?? null;
  };
  const docs: Doc[] = [];
  for (const file of files) {
    const doc = load(file);
    if (doc !== null) docs.push(doc);
  }
  return { repoRoot, docs, load };
}
