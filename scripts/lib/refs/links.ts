// 链接目标的解释：外链、指向所在文件、仓库内路径、越出仓库。核对与查询共用这一份。
import { cleanLinkTarget, decode, matchLinks } from './markdown.ts';
import { resolveRepoPath } from './paths.ts';
import { analyzeTs, positionOf } from './ts-comments.ts';

export interface LinkTarget {
  readonly raw: string;
  readonly external: boolean;
  /** 目标相对仓库根；外链和越出仓库时为 undefined。纯锚点返回所在文件自己。 */
  readonly repoRel: string | undefined;
  /** # 后面的原文（未解码、未拆项）；没有片段时为 undefined。 */
  readonly anchor: string | undefined;
  /** 非外链但解析后越出仓库。 */
  readonly outside: boolean;
}

const EXTERNAL = /^(?:https?:\/\/|mailto:|tel:)/i;

export function resolveLinkTarget(sourceRel: string, raw: string): LinkTarget {
  if (EXTERNAL.test(raw))
    return { raw, external: true, repoRel: undefined, anchor: undefined, outside: false };
  const hash = raw.indexOf('#');
  const pathPart = hash === -1 ? raw : raw.slice(0, hash);
  const anchor = hash === -1 ? undefined : raw.slice(hash + 1);
  if (pathPart.length === 0)
    return { raw, external: false, repoRel: sourceRel, anchor, outside: false };
  const repoRel = resolveRepoPath(sourceRel, decode(pathPart));
  return { raw, external: false, repoRel, anchor, outside: repoRel === undefined };
}

export interface SourceLink {
  readonly line: number;
  readonly col: number;
  readonly target: string;
}

export interface SourceScan {
  /** 源码解析失败时大于 0；此时 links 是空数组，查询与核对都不采信。 */
  readonly diagnostics: number;
  readonly links: readonly SourceLink[];
}

/** TS 注释里的链接；解析失败的文件一个链接也不给。 */
export function scanSource(fileAbs: string, text: string): SourceScan {
  const info = analyzeTs(fileAbs, text);
  if (info.diagnostics > 0) return { diagnostics: info.diagnostics, links: [] };
  const links: SourceLink[] = [];
  for (const comment of info.comments) {
    for (const match of matchLinks(comment.text)) {
      const position = positionOf(info.lineStarts, comment.start + (match.index ?? 0));
      const target = cleanLinkTarget(match[1] ?? '');
      if (target.length > 0) links.push({ line: position.line, col: position.col, target });
    }
  }
  return { diagnostics: 0, links };
}
