// 链接目标到仓库相对路径的换算。核对与查询共用这一份，两边对同一个链接的路径解释才不会走样。
import { existsSync, readdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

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

/** 仓库相对路径在磁盘上找的结果。variant 为 true 表示命中的写法与引用写法不一致，note 说明差在哪里。 */
export interface ExistingPath {
  readonly repoRel: string;
  readonly variant: boolean;
  readonly note: string;
}

const VARIANT_NOTE = '文件名里的引号或空格写法与引用不一致';

/**
 * 判断仓库相对路径在磁盘上是否存在，resolveRepoPath 只做字符串换算，碰磁盘的判断走这里。
 * 按原样找不到时依次再试三种变体：① NFC 归一化；② 在 ① 之后把弯引号换成直引号、不换行空格换成普通空格、删掉零宽字符；
 * ③ 逐级目录用同样的宽容规则比对实际的名字，两边都归一化后比，所以磁盘上的名字带弯引号、引用写直引号也能对上。
 * 变体命中时返回实际存在的写法；都找不到时返回 null。
 */
export function resolveExistingPath(repoRoot: string, repoRel: string): ExistingPath | null {
  if (existsSync(join(repoRoot, repoRel))) return { repoRel, variant: false, note: '' };
  const candidates = [...new Set([repoRel.normalize('NFC'), tolerantOf(repoRel)])].filter(
    (candidate) => candidate !== repoRel,
  );
  for (const candidate of candidates) {
    if (existsSync(join(repoRoot, candidate)))
      return { repoRel: candidate, variant: true, note: VARIANT_NOTE };
  }
  const lookedUp = tolerantLookup(repoRoot, repoRel);
  if (lookedUp !== null && lookedUp !== repoRel)
    return { repoRel: lookedUp, variant: true, note: VARIANT_NOTE };
  return null;
}

/** 宽容比较用的归一化：NFC 之后弯引号当直引号、不换行空格当普通空格、零宽字符删掉。 */
function tolerantOf(text: string): string {
  return text
    .normalize('NFC')
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/\u00A0/g, ' ')
    .replace(/\u{200B}|\u{200C}|\u{200D}|\u{FEFF}/gu, '');
}

/**
 * 按宽容规则逐级往下找实际的名字，返回拼好的仓库相对路径。
 * 引用与磁盘的写法差异可能出在任何一段，所以每一级都拿目录项来比，而不是只对整条路径做字符替换。
 */
function tolerantLookup(repoRoot: string, repoRel: string): string | null {
  const segments = repoRel.split('/');
  if (segments.some((segment) => segment === '' || segment === '..' || segment === '.'))
    return null;
  let dir = repoRoot;
  const actual: string[] = [];
  for (const segment of segments) {
    let entry: string | undefined;
    try {
      entry = readdirSync(dir).find((name) => tolerantOf(name) === tolerantOf(segment));
    } catch {
      return null;
    }
    if (entry === undefined) return null;
    actual.push(entry);
    dir = join(dir, entry);
  }
  return actual.join('/');
}
