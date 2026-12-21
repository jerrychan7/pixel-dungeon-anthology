// 打开 pd.ignore/ 下各仓库的 CodeGraph 索引，给「行号 → 方法」的归属用（scripts/lib/mdg/source.ts）。
//
// 索引以只读方式打开：不建立也不更新索引，与 `pnpm run refs` 核对时的做法相同。打不开时
// （本机没下载上游源码、没建索引、索引被别的进程占着）查询照常进行，只是行号归不到方法，
// 按文件级归拢 —— 索引只影响归属分到方法还是文件，不影响哪些文档引用了这个文件。
//
// 打开索引是异步的，而各条子命令都是同步函数，所以入口在跑命令之前一次打开，再把查节点的
// 函数传进去。命令跑完后入口调 close 关掉。
import { existsSync, readdirSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { openSymbolIndex, type SymbolIndex } from '../refs/codegraph.ts';
import { SOURCE_ROOT, type SymbolAnswer, type SymbolLookup } from './source.ts';

export interface SymbolSource {
  readonly lookup: SymbolLookup;
  close(): void;
}

/**
 * 没有打开索引的那一份：除 `refs` 外的子命令都不用把源码行号归到方法，入口给它们这一份，
 * 省掉打开各仓库索引的时间（本机约半秒多）。真要用到时说明原因，不假装查过。
 */
export const NO_SYMBOLS: SymbolSource = {
  lookup: () => ({ nodes: undefined, problem: '这条命令没有打开 CodeGraph 索引' }),
  close: () => {},
};

/**
 * 打开上游源码能用到的全部索引。索引根是 pd.ignore/ 下直接带 .codegraph 的目录：
 * pd.ignore/original/ 下两个仓库共用一个，pd.ignore/ 下其余仓库各用一个。哪个仓库用哪个索引、
 * 钉住的提交是哪一个，都只在 scripts/lib/refs/lock.ts 里定（locateRepo、loadLock），这里与它一致。
 * 某个索引打不开不影响其余的，用到它时在结果里说明原因。
 */
export async function openSymbols(repoRoot: string): Promise<SymbolSource> {
  const root = join(repoRoot, SOURCE_ROOT);
  const opened = new Map<string, SymbolIndex>();
  const problems = new Map<string, string>();
  if (existsSync(root)) {
    for (const name of readdirSync(root)) {
      const dir = join(root, name);
      if (!existsSync(join(dir, '.codegraph'))) continue;
      try {
        opened.set(dir, await openSymbolIndex(dir));
      } catch (error) {
        problems.set(dir, error instanceof Error ? error.message : String(error));
      }
    }
  }
  const label = (dir: string): string => relative(repoRoot, dir).split(sep).join('/');
  const lookup = (file: string): SymbolAnswer => {
    const abs = resolve(repoRoot, file);
    const indexRoot = indexRootOf(root, abs);
    if (indexRoot === null)
      return {
        nodes: undefined,
        problem: `${SOURCE_ROOT}/ 下没有覆盖 ${file} 的 .codegraph 索引(按 README「目录」一节重建)`,
      };
    const failed = problems.get(indexRoot);
    if (failed !== undefined) return { nodes: undefined, problem: `${label(indexRoot)}:${failed}` };
    const index = opened.get(indexRoot);
    if (index === undefined)
      return { nodes: undefined, problem: `${label(indexRoot)} 的索引没有打开` };
    const nodes = index.nodesIn(relative(indexRoot, abs).split(sep).join('/'));
    return {
      nodes,
      problem: nodes === undefined ? `${file} 不在索引里(${label(indexRoot)})` : null,
    };
  };
  return {
    lookup,
    close: () => {
      for (const index of opened.values()) index.close();
    },
  };
}

/** 覆盖这个文件的索引根：从文件所在目录往上走，走到带 .codegraph 的目录为止，不走出 pd.ignore/。 */
function indexRootOf(root: string, abs: string): string | null {
  let dir = dirname(abs);
  while (dir === root || dir.startsWith(root + sep)) {
    if (existsSync(join(dir, '.codegraph'))) return dir;
    if (dir === root) return null;
    dir = dirname(dir);
  }
  return null;
}
