// 索引没建好、索引不是按钉住的提交建的时候，终端上说的原因和该怎么做，都在这一个文件里。
// 调研覆盖（pnpm run refs -- coverage）、porting status 的互查、全量核对（scripts/check-refs.ts）三处都从这里取句子，不各写一套。
// 这里只看 .codegraph 目录和里面的库文件在不开索引时就能看出的情况；开了索引以后出的错由各处自己写原因，做法还是从这里取。
import { existsSync } from 'node:fs';
import { join } from 'node:path';

/** 一个索引目录在打开以前能看出的三种情况。 */
export type IndexState =
  // .codegraph 目录不在。
  | 'missing'
  // .codegraph 目录在，里面没有 codegraph.db：索引没建完，或者建过又删了库文件。
  | 'noDatabase'
  // 库文件在：建没建好要开了才知道，交给 codegraph 判断。
  | 'present';

/** 索引目录下的 .codegraph 目录在不在、里面有没有 codegraph.db。 */
export function indexStateOf(indexRoot: string): IndexState {
  const dir = join(indexRoot, '.codegraph');
  if (!existsSync(dir)) return 'missing';
  return existsSync(join(dir, 'codegraph.db')) ? 'present' : 'noDatabase';
}

/** .codegraph 目录在、里面没有建好的索引（缺 codegraph.db）。打开索引以前就发现，不去开它。 */
export class IndexNotBuiltError extends Error {
  readonly indexRoot: string;
  constructor(indexRoot: string) {
    super(noIndexSentence(indexRoot));
    this.name = 'IndexNotBuiltError';
    this.indexRoot = indexRoot;
  }
}

/** .codegraph 目录在、里面没有建好的索引时的原因。indexDir 是索引目录，调用方按自己在终端上写路径的习惯给。 */
export function noIndexSentence(indexDir: string): string {
  return `${indexDir} 的 .codegraph 目录里没有建好的索引（缺 codegraph.db）`;
}

/**
 * 索引不存在（没有 .codegraph 目录，或者目录里没有 codegraph.db）时的做法：建索引，一句。
 * indexDir 是索引目录相对仓库根的路径，如 pd.ignore/original。README 把第一次建索引也写在「目录」一节里。
 */
export function rebuildIndexRemedy(indexDir: string): string {
  return `按 README.md「目录」一节重建索引后再跑：cd ${indexDir} && pnpm exec codegraph init --yes --local-only`;
}

/**
 * 索引与钉住提交的内容不一致（索引过期）时的做法：同步索引。前面按句子接「先」或「再」。
 * codegraph init 对已经建好的索引不做任何事，所以这里不是 init。
 */
function syncIndex(indexDir: string): string {
  return `同步索引：${indexDir} && pnpm exec codegraph sync`;
}

/**
 * 索引打不开、或者索引里没有记录文件内容的哈希时的做法：删掉旧的索引，再按 README「目录」一节重建，一句。
 * 写明要删的是哪个目录；codegraph init 见到 .codegraph 目录已经存在就什么都不做，所以要先删。
 */
export function recreateIndexRemedy(indexDir: string): string {
  return `按 README.md「目录」一节重建索引后再跑：先删掉 ${indexDir}/.codegraph，再 cd ${indexDir} && pnpm exec codegraph init --yes --local-only`;
}

/**
 * 开索引失败时该怎么做，看索引目录现在的样子：.codegraph 目录不在、或者里面没有 codegraph.db 的，建索引就够；
 * 库文件在却打不开的，要删掉旧的再重建。
 */
export function indexOpenFailureRemedy(indexRoot: string, indexDir: string): string {
  return indexStateOf(indexRoot) === 'present'
    ? recreateIndexRemedy(indexDir)
    : rebuildIndexRemedy(indexDir);
}

/**
 * 开索引失败时的原因里写明的一个事实：.codegraph 目录和 codegraph.db 都在却打不开时，接在「索引打不开」后面。
 * codegraph 对这种情况也只说「没有 .codegraph 索引」，照抄会让人以为索引没建。索引确实不存在时是空串。
 */
export function indexUnopenableNote(indexRoot: string): string {
  return indexStateOf(indexRoot) === 'present' ? '（.codegraph 目录和 codegraph.db 都在）' : '';
}

/** 工作区不在钉住的提交上时接在原因句末尾的半句；在钉住的提交上、或者取不到 HEAD 时是空串。 */
export function headNote(head: string | null, commit: string): string {
  return head !== null && head !== commit ? `；工作区现在在 ${head.slice(0, 7)}` : '';
}

/** 判定「索引不是按钉住的提交建的」时给做法要知道的几样东西。 */
export interface StaleIndexContext {
  /** upstream.lock.json 里的仓库键。 */
  readonly repoKey: string;
  /** 钉住的提交，完整写。 */
  readonly commit: string;
  /** 工作区现在的 HEAD（lock.ts 的 headOf）；取不到时是 null，按「在钉住的提交上」给做法。 */
  readonly head: string | null;
  /** 索引目录相对仓库根的路径。 */
  readonly indexDir: string;
}

/**
 * 索引不是按钉住的提交建的时候该怎么做：同步索引。工作区不在钉住的提交上时先检出到钉住的提交再同步（工作区不对的时候同步，
 * 同步出来的还是错的索引），这一句接在带「工作区现在在 …」的原因句后面；在的话同步索引就够了。
 * 原因句只写哪些文件对不上，不说「索引不是按钉住的提交建的」；工作区在钉住的提交上时，这句只在做法里出现。
 */
export function staleIndexRemedy(context: StaleIndexContext): string {
  if (context.head !== null && context.head !== context.commit)
    return `先到 pd.ignore/${context.repoKey} 下执行 git checkout ${context.commit}，再${syncIndex(context.indexDir)}`;
  return `索引不是按钉住的提交建的，先${syncIndex(context.indexDir)}`;
}
