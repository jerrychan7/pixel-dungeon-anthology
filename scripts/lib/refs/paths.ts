// 链接目标到仓库相对路径的换算。核对与查询共用这一份，两边对同一个链接的路径解释才不会走样。
import { relative, sep } from 'node:path';

const PATH_SPLIT = /[\\/]/;

/** 绝对路径换成相对仓库根的路径，分隔符统一成 /，输出和比较都不随平台变。 */
export function repoRelOf(repoRoot: string, abs: string): string {
  return relative(repoRoot, abs).split(sep).join('/');
}

/**
 * 解析链接目标里的路径部分，返回相对仓库根的路径；越出仓库时返回 undefined。
 * 以 / 开头按仓库根算，否则按引用所在文件（fileRel，相对仓库根）的目录算。
 */
export function resolveRepoPath(fileRel: string, pathPart: string): string | undefined {
  // 所在文件的目录自己切，不交给 dirname：它只认当前平台的分隔符，而这里两种分隔符都可能收到。
  const cut = Math.max(fileRel.lastIndexOf('/'), fileRel.lastIndexOf('\\'));
  const base = cut === -1 ? '' : fileRel.slice(0, cut);
  const raw = pathPart.startsWith('/') ? pathPart.slice(1) : `${base}/${pathPart}`;
  const stack: string[] = [];
  for (const part of raw.split(PATH_SPLIT)) {
    if (part === '' || part === '.') continue;
    if (part === '..') {
      // 已经在仓库根还往上走就是越界。走到一半越界和走到最后越界是一回事，当场返回。
      if (stack.length === 0) return undefined;
      stack.pop();
      continue;
    }
    stack.push(part);
  }
  return stack.join('/');
}
