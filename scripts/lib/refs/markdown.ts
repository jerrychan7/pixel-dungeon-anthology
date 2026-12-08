// Markdown 的屏蔽与提取：围栏代码、行内代码、HTML 注释换成等长空格，行号列号不变。
export interface LinkRef {
  readonly line: number;
  readonly col: number;
  readonly target: string;
}

export interface Heading {
  readonly line: number;
  readonly level: number;
  readonly text: string;
}

export interface MdInfo {
  readonly lines: readonly string[];
  readonly links: LinkRef[];
  readonly headings: Heading[];
  readonly acceptedAnchors: Set<string>;
}

const LINK = /\[[^[\]\n]*\]\(((?:[^()\n]|\([^()\n]*\))*)\)/g;
// 脚注定义（`[^1]: …`）不是引用式定义；角括号里的路径和普通路径都接。
const REF_DEF = /^ {0,3}\[(?!\^)[^\]\n]+\]:\s*(?:<([^>\n]+)>|(\S+))/;
const HEADING = /^(#{1,6})\s+(.+?)\s*$/;
const INLINE_CODE = /`[^`\n]*`/g;
const COMMENT_OPEN = '<!--';
const COMMENT_CLOSE = '-->';
// 围栏：允许引用前缀和任意缩进（缩进 4 格以上按 CommonMark 是缩进代码块，同样不算正文）。
const FENCE = /^[ \t]*(?:>[ \t]?)*(`{3,}|~{3,})(.*)$/;

function blank(text: string): string {
  return ' '.repeat(text.length);
}

/** 去掉链接目标里的角括号和标题，留下可解析的路径。 */
export function cleanLinkTarget(target: string): string {
  const trimmed = target.trim();
  const unwrapped =
    trimmed.startsWith('<') && trimmed.endsWith('>') ? trimmed.slice(1, -1) : trimmed;
  return unwrapped.replace(/\s+(?:"[^"]*"|'[^']*'|\([^()]*\))$/, '').trim();
}

/** 把 Markdown 里的链接写法全部找出来，位置按原文计算。 */
export function matchLinks(text: string): RegExpMatchArray[] {
  return [...text.matchAll(LINK)];
}

export function decode(text: string): string {
  try {
    return decodeURIComponent(text);
  } catch {
    return text;
  }
}

// 锚点按 GitHub 的规则归一化：保留文字、数字、连字符和下划线，去掉其余标点，空白换成连字符。
const SLUG_DROP = /[^\p{L}\p{N}\p{M}\-_\s]/gu;

export function normalizeAnchor(text: string): string {
  return text.normalize('NFC').toLowerCase().replace(SLUG_DROP, '').replace(/\s+/g, '-');
}

export function anchorList(headings: readonly Heading[]): string[] {
  const seen = new Map<string, number>();
  return headings.map((heading) => {
    const base = normalizeAnchor(decode(heading.text));
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    return count === 0 ? base : `${base}-${count}`;
  });
}

export function analyzeMarkdown(text: string): MdInfo {
  const rawLines = text.split(/\r\n|\r|\n/);
  const masked = maskText(rawLines);
  const extracted = extractFrom(masked.lines, rawLines, masked.blocked);
  return {
    lines: masked.lines,
    links: extracted.links,
    headings: extracted.headings,
    acceptedAnchors: acceptedAnchorsOf(extracted.headings),
  };
}

interface MaskedLines {
  /** 屏蔽后的行：长度和原文一样，行号也一致。 */
  readonly lines: string[];
  /** 整行都在围栏或 HTML 注释里：这些行不认标题。 */
  readonly blocked: boolean[];
}

/**
 * 按行屏蔽围栏代码、行内代码和 HTML 注释，保留行号与每行长度。
 * 围栏与注释谁先开始就按谁算：围栏里的 `<!--` 不是注释，注释里的 ``` 也不是围栏。
 */
interface Fence {
  readonly char: string;
  readonly length: number;
}

interface MaskedLine {
  readonly line: string;
  readonly blocked: boolean;
  readonly fence: Fence | null;
  readonly inComment: boolean;
}

function maskText(rawLines: readonly string[]): MaskedLines {
  const lines: string[] = [];
  const blocked: boolean[] = [];
  let fence: Fence | null = null;
  let inComment = false;
  for (const raw of rawLines) {
    const next = maskLine(raw, fence, inComment);
    lines.push(next.line);
    blocked.push(next.blocked);
    fence = next.fence;
    inComment = next.inComment;
  }
  return { lines, blocked };
}

function maskLine(raw: string, fence: Fence | null, inComment: boolean): MaskedLine {
  if (inComment) return maskInsideComment(raw);
  if (fence !== null) return maskInsideFence(raw, fence);
  return maskOutside(raw);
}

function maskInsideComment(raw: string): MaskedLine {
  const end = raw.indexOf(COMMENT_CLOSE);
  if (end === -1) return { line: blank(raw), blocked: true, fence: null, inComment: true };
  const masked =
    blank(raw.slice(0, end + COMMENT_CLOSE.length)) + raw.slice(end + COMMENT_CLOSE.length);
  return { line: masked, blocked: true, fence: null, inComment: false };
}

function maskInsideFence(raw: string, fence: Fence): MaskedLine {
  const mark = FENCE.exec(raw);
  const closes = mark !== null && closesFence(mark, fence);
  return { line: blank(raw), blocked: true, fence: closes ? null : fence, inComment: false };
}

function closesFence(mark: RegExpExecArray, fence: Fence): boolean {
  return (
    (mark[1]?.[0] ?? '') === fence.char &&
    (mark[1]?.length ?? 0) >= fence.length &&
    (mark[2] ?? '').trim().length === 0
  );
}

function maskOutside(raw: string): MaskedLine {
  const mark = FENCE.exec(raw);
  if (mark !== null) {
    const run = mark[1] ?? '';
    return {
      line: blank(raw),
      blocked: true,
      fence: { char: run[0] ?? '`', length: run.length },
      inComment: false,
    };
  }
  return maskCommentOpen(raw.replace(INLINE_CODE, (match) => blank(match)));
}

function maskCommentOpen(noCode: string): MaskedLine {
  const start = noCode.indexOf(COMMENT_OPEN);
  if (start === -1) return { line: noCode, blocked: false, fence: null, inComment: false };
  const end = noCode.indexOf(COMMENT_CLOSE, start);
  if (end === -1)
    return {
      line: noCode.slice(0, start) + blank(noCode.slice(start)),
      blocked: false,
      fence: null,
      inComment: true,
    };
  return {
    line:
      noCode.slice(0, start) +
      blank(noCode.slice(start, end + COMMENT_CLOSE.length)) +
      noCode.slice(end + COMMENT_CLOSE.length),
    blocked: false,
    fence: null,
    inComment: false,
  };
}

function extractFrom(
  masked: readonly string[],
  raw: readonly string[],
  blocked: readonly boolean[],
): { links: LinkRef[]; headings: Heading[] } {
  const links: LinkRef[] = [];
  const headings: Heading[] = [];
  masked.forEach((line, index) => {
    collectLinks(index + 1, line, links);
    if (blocked[index] !== true) collectHeading(index + 1, raw[index] ?? '', headings);
  });
  return { links, headings };
}

function collectLinks(lineNumber: number, line: string, links: LinkRef[]): void {
  for (const match of matchLinks(line)) {
    const target = cleanLinkTarget(match[1] ?? '');
    if (target.length > 0) links.push({ line: lineNumber, col: (match.index ?? 0) + 1, target });
  }
  const definition = REF_DEF.exec(line);
  if (definition !== null) {
    const target = cleanLinkTarget(definition[1] ?? definition[2] ?? '');
    if (target.length > 0) links.push({ line: lineNumber, col: definition.index + 1, target });
  }
}

function collectHeading(lineNumber: number, line: string, headings: Heading[]): void {
  const heading = HEADING.exec(line);
  if (heading === null) return;
  headings.push({
    line: lineNumber,
    level: (heading[1] ?? '').length,
    text: (heading[2] ?? '').trim(),
  });
}

function acceptedAnchorsOf(headings: readonly Heading[]): Set<string> {
  const accepted = new Set<string>();
  const anchors = anchorList(headings);
  headings.forEach((heading, index) => {
    const title = decode(heading.text);
    accepted.add(title);
    accepted.add(heading.text);
    accepted.add(normalizeAnchor(title));
    accepted.add(anchors[index] ?? '');
  });
  return accepted;
}
