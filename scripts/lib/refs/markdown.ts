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
const INLINE_CODE = /`[^`\n]*`/;
const HTML_COMMENT = /<!--[\s\S]*?-->/g;
// 围栏：允许引用前缀和任意缩进（缩进 4 格以上按 CommonMark 是缩进代码块，同样不算正文）。
const FENCE = /^[ \t]*(?:>[ \t]?)*(`{3,}|~{3,})(.*)$/;

function blank(text: string): string {
  return ' '.repeat(text.length);
}

function blankKeepLines(text: string): string {
  return text.replace(/[^\n]/g, ' ');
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

export function normalizeAnchor(text: string): string {
  return text.trim().toLowerCase().replace(/\s+/g, '-');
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
  const lines = maskText(text);
  const extracted = extractFrom(lines);
  return {
    lines,
    links: extracted.links,
    headings: extracted.headings,
    acceptedAnchors: acceptedAnchorsOf(extracted.headings),
  };
}

function maskText(text: string): string[] {
  // 先屏蔽 HTML 注释（保留换行，行号不变），免得注释里的 ``` 翻转围栏状态。
  const withoutComments = text.replace(HTML_COMMENT, (match) => blankKeepLines(match));
  const masked: string[] = [];
  let fence: { readonly char: string; readonly length: number } | null = null;
  for (const line of withoutComments.split(/\r\n|\r|\n/)) {
    const mark = FENCE.exec(line);
    if (fence === null) {
      if (mark === null) {
        masked.push(line.replace(INLINE_CODE, (match) => blank(match)));
      } else {
        const run = mark[1] ?? '';
        fence = { char: run[0] ?? '`', length: run.length };
        masked.push(blank(line));
      }
      continue;
    }
    const closes =
      mark !== null &&
      (mark[1]?.[0] ?? '') === fence.char &&
      (mark[1]?.length ?? 0) >= fence.length &&
      (mark[2] ?? '').trim().length === 0;
    if (closes) fence = null;
    masked.push(blank(line));
  }
  return masked;
}

function extractFrom(lines: readonly string[]): { links: LinkRef[]; headings: Heading[] } {
  const links: LinkRef[] = [];
  const headings: Heading[] = [];
  lines.forEach((line, index) => {
    collectFromLine(index + 1, line, links, headings);
  });
  return { links, headings };
}

function collectFromLine(
  lineNumber: number,
  line: string,
  links: LinkRef[],
  headings: Heading[],
): void {
  for (const match of matchLinks(line)) {
    const target = cleanLinkTarget(match[1] ?? '');
    if (target.length > 0) links.push({ line: lineNumber, col: (match.index ?? 0) + 1, target });
  }
  const definition = REF_DEF.exec(line);
  if (definition !== null) {
    const target = cleanLinkTarget(definition[1] ?? definition[2] ?? '');
    if (target.length > 0) links.push({ line: lineNumber, col: definition.index + 1, target });
  }
  const heading = HEADING.exec(line);
  if (heading !== null)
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
    accepted.add(decode(heading.text));
    accepted.add(heading.text);
    accepted.add(anchors[index] ?? '');
  });
  return accepted;
}
