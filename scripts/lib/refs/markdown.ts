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

const FENCE_LINE = /^\s{0,3}(?:```|~~~)/;
const LINK = /\[[^[\]\n]*\]\(((?:[^()\n]|\([^()\n]*\))*)\)/g;
const REF_DEF = /^ {0,3}\[[^\]\n]+\]:\s+(\S+)/;
const HEADING = /^(#{1,6})\s+(.+?)\s*$/;
const INLINE_CODE = /`[^`\n]*`/;
const HTML_COMMENT = /<!--[\s\S]*?-->/g;

function blank(text: string): string {
  return ' '.repeat(text.length);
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
  const masked: string[] = [];
  let inFence = false;
  for (const line of text.split(/\r\n|\r|\n/)) {
    if (FENCE_LINE.test(line)) {
      inFence = !inFence;
      masked.push(blank(line));
    } else {
      masked.push(inFence ? blank(line) : line.replace(INLINE_CODE, (match) => blank(match)));
    }
  }
  return masked
    .join('\n')
    .replace(HTML_COMMENT, (match) => blank(match))
    .split('\n');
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
    const target = match[1] ?? '';
    if (target.length > 0) links.push({ line: lineNumber, col: (match.index ?? 0) + 1, target });
  }
  const definition = REF_DEF.exec(line);
  if (definition !== null) {
    const target = definition[1] ?? '';
    if (target.length > 0)
      links.push({
        line: lineNumber,
        col: definition.index + line.indexOf(target) + 1,
        target,
      });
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
