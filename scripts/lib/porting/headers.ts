// 源文件头注释里的声明：源文件用「对应 …」写移植了哪些 Java 条目，测试文件用「覆盖：…」写验证了哪些。
// 引用的写法见 docs/conventions/references.md，声明的写法见 docs/conventions/testing.md。
import { splitItems } from '../refs/items.ts';
import { cleanLinkTarget, decode, matchLinks } from '../refs/markdown.ts';
import { analyzeTs, positionOf, type TsComment, type TsInfo } from '../refs/ts-comments.ts';
import type { Marker } from './types.ts';

/** 引用的写法：Markdown 链接、反引号里的路径、裸路径。 */
export type RefForm = 'link' | 'code' | 'plain';

/** 声明行里的一处 Java 引用。 */
export interface ParsedRef {
  readonly form: RefForm;
  /** 写的路径：链接目标里 # 之前的路径，或者反引号、裸路径本身。 */
  readonly path: string;
  /** 链接片段里的项；不是链接或没有片段时是空数组。 */
  readonly items: readonly string[];
  /** 链接后面、「含 a()、b()」或「的 a()」里的名字。 */
  readonly names: readonly string[];
  /** 「第 N–M 行」；没写时是 null。 */
  readonly range: readonly [number, number] | null;
}

export interface HeaderLine {
  readonly line: number;
  readonly col: number;
}

/** 一处引用和它在这一行里的列（从 1 起）。 */
export interface RefAt extends ParsedRef {
  readonly col: number;
}

export interface ClaimLine extends HeaderLine {
  readonly marker: Marker;
  readonly refs: readonly RefAt[];
  /** 「含 …」或「第 N 行」前面没有紧挨着的 Java 引用，这些写法没有被采信。 */
  readonly stray: boolean;
}

/** 没有采信的一行；reason 说明为什么没有采信。 */
export interface SkippedLine extends HeaderLine {
  readonly reason: string;
  readonly refs: readonly RefAt[];
}

export interface Header {
  /** 文件头的声明行，按出现顺序。 */
  readonly claims: readonly ClaimLine[];
  /**
   * 看到 Java 引用但没有采信的行：文件头里不是以该文件的标记开头的行、标记与文件种类不符的行，
   * 以及写在文件头之外的声明行。列出来是为了不让这些行悄悄漏掉。
   */
  readonly skipped: readonly SkippedLine[];
  /** 源码解析失败的 diagnostics 数；大于 0 时 claims 与 skipped 都是空的，不能当成没有声明。 */
  readonly diagnostics: number;
}

interface Span {
  readonly start: number;
  readonly end: number;
}

interface RawRef extends Span {
  readonly form: RefForm;
  readonly path: string;
  readonly items: readonly string[];
}

/** 注释里的一行：在文件里的行号与起始列，和这一行的文字。 */
interface CommentLine {
  readonly line: number;
  readonly col: number;
  readonly text: string;
}

// 行首的注释装饰：`//`、`/*`、`/**`、`*/`，以及块注释续行行首的 `*`。
const DECORATION = /^[\t ]*(?:\/\/+|\/\*+|\*\/)?[\t ]*\*?[\t ]?/;
const CODE = /`([^`\n]+)`/g;
const BARE = /[A-Za-z0-9_.$/-]+\.java(?![A-Za-z0-9_])/g;
// 「含 a()、b()」或「的 a()、b()」：名字后面跟一对空括号，多个用顿号或逗号分开。
// 名字前面不能紧挨着字母、数字、下划线或点，`obj.method()` 这种调用写法不算。
const NAMES =
  /(?<![A-Za-z0-9_$.])([A-Za-z_$][A-Za-z0-9_$]*)\(\s*\)((?:\s*[、，,]\s*[A-Za-z_$][A-Za-z0-9_$]*\(\s*\))*)/g;
const RANGE = /第\s*(\d+)\s*(?:[-–—~至到]\s*(\d+))?\s*行/;
// 「对应」后面不能紧跟字母、数字或下划线，「对应关系」也算；「覆盖」后面必须紧跟冒号。
const SOURCE_MARKER = /^对应(?:关系)?(?![\p{L}\p{N}_$])/u;
const TEST_MARKER = /^覆盖[：:]/;

export function isTestFile(fileName: string): boolean {
  return /\.test\.tsx?$/.test(fileName);
}

/**
 * 文件头：文件开头连续的注释，注释之间只有空白。
 * 源文件只认「对应」开头的行，测试文件（*.test.ts、*.test.tsx）只认「覆盖：」开头的行。
 * 写在文件头之外的声明行、文件头里带 Java 引用却不是以该标记开头的行，都列进 skipped，不采信。
 */
export function headerOf(fileName: string, text: string): Header {
  const info = analyzeTs(fileName, text);
  if (info.diagnostics > 0) return { claims: [], skipped: [], diagnostics: info.diagnostics };
  const test = isTestFile(fileName);
  const claims: ClaimLine[] = [];
  const skipped: SkippedLine[] = [];
  const comments = [...info.comments].sort((left, right) => left.start - right.start);
  const { header, body } = splitHeader(text, comments);
  for (const comment of header)
    for (const line of commentLines(info, comment)) classify(line, test, claims, skipped);
  for (const comment of body)
    for (const line of commentLines(info, comment)) outsideHeader(line, skipped);
  return { claims, skipped, diagnostics: 0 };
}

/** 把注释分成文件头（文件开头连续的注释，注释之间只有空白）与其余的。 */
function splitHeader(
  text: string,
  comments: readonly TsComment[],
): { readonly header: readonly TsComment[]; readonly body: readonly TsComment[] } {
  const header: TsComment[] = [];
  let cursor = 0;
  for (const comment of comments) {
    if (text.slice(cursor, comment.start).trim() !== '') break;
    header.push(comment);
    cursor = comment.start + comment.text.length;
  }
  return { header, body: comments.slice(header.length) };
}

/** 注释拆成一行一项，行号和列按注释在文件里的位置算。 */
function commentLines(info: TsInfo, comment: TsComment): CommentLine[] {
  const lines: CommentLine[] = [];
  let start = comment.start;
  let cursor = 0;
  const push = (end: number): void => {
    const position = positionOf(info.lineStarts, start);
    lines.push({ line: position.line, col: position.col, text: comment.text.slice(cursor, end) });
  };
  for (const match of comment.text.matchAll(/\r\n|\r|\n/g)) {
    const at = match.index;
    push(at);
    start += at + match[0].length - cursor;
    cursor = at + match[0].length;
  }
  push(comment.text.length);
  return lines;
}

function classify(
  line: CommentLine,
  test: boolean,
  claims: ClaimLine[],
  skipped: SkippedLine[],
): void {
  const { body, col } = undecorated(line);
  const marker = markerOf(body);
  const wanted: Marker = test ? '覆盖' : '对应';
  if (marker === wanted) {
    claims.push({
      line: line.line,
      col,
      marker,
      ...parseRefs(body.slice(marker.length), col + marker.length),
    });
    return;
  }
  if (marker !== null)
    skipped.push({
      refs: parseRefs(body, col).refs,
      line: line.line,
      col,
      reason: test ? '测试文件只认「覆盖：」开头的行' : '源文件只认「对应」开头的行',
    });
  else if (rawRefs(body).length > 0)
    skipped.push({
      refs: parseRefs(body, col).refs,
      line: line.line,
      col,
      reason: test ? '有 Java 引用，但不是以「覆盖：」开头' : '有 Java 引用，但不是以「对应」开头',
    });
}

/** 文件头之外的声明行：以「对应」或「覆盖：」开头、带 Java 引用的注释行。 */
function outsideHeader(line: CommentLine, skipped: SkippedLine[]): void {
  const { body, col } = undecorated(line);
  if (markerOf(body) !== null && rawRefs(body).length > 0)
    skipped.push({
      refs: parseRefs(body, col).refs,
      line: line.line,
      col,
      reason: '声明不在文件头（文件开头连续的注释才算文件头）',
    });
}

/** 去掉行首的注释装饰，返回正文和正文开始处的列。 */
function undecorated(line: CommentLine): { readonly body: string; readonly col: number } {
  const decoration = DECORATION.exec(line.text)?.[0].length ?? 0;
  return { body: line.text.slice(decoration), col: line.col + decoration };
}

/** 行首的标记：源文件的「对应」（或「对应关系」），或测试文件的「覆盖：」「覆盖:」。 */
function markerOf(body: string): Marker | null {
  if (TEST_MARKER.test(body)) return '覆盖';
  return SOURCE_MARKER.test(body) ? '对应' : null;
}

/** 一行声明里的引用。col 是这一行正文开始处的列；每个引用后面的「含 …」「第 N 行」都归它。 */
export function parseRefs(text: string, col: number): Pick<ClaimLine, 'refs' | 'stray'> {
  const raw = rawRefs(text);
  const first = raw[0];
  return {
    stray: first === undefined ? hasQualifier(text) : hasQualifier(text.slice(0, first.start)),
    refs: raw.map((ref, index) => {
      const next = raw[index + 1];
      const tail = text.slice(ref.end, next?.start ?? text.length);
      return {
        form: ref.form,
        path: ref.path,
        items: ref.items,
        col: col + ref.start,
        names: namesIn(tail),
        range: rangeIn(tail),
      };
    }),
  };
}

/** 依次找三种写法的 Java 引用：先把找到的换成等长空格，后面的写法才不会把前面的一部分再找一遍。 */
function rawRefs(text: string): RawRef[] {
  const refs: RawRef[] = [];
  const spans: Span[] = [];
  for (const match of matchLinks(text)) {
    const start = match.index ?? 0;
    spans.push({ start, end: start + match[0].length });
    const target = cleanLinkTarget(match[1] ?? '');
    const hash = target.indexOf('#');
    const path = decode(hash === -1 ? target : target.slice(0, hash));
    if (isJavaPath(path))
      refs.push({
        start,
        end: start + match[0].length,
        form: 'link',
        path,
        items: splitItems(hash === -1 ? '' : target.slice(hash + 1)),
      });
  }
  const noLinks = mask(text, spans);
  spans.length = 0;
  for (const match of noLinks.matchAll(CODE)) {
    const start = match.index;
    spans.push({ start, end: start + match[0].length });
    const path = (match[1] ?? '').trim();
    if (isJavaPath(path))
      refs.push({ start, end: start + match[0].length, form: 'code', path, items: [] });
  }
  const noCode = mask(noLinks, spans);
  for (const match of noCode.matchAll(BARE)) {
    const path = withRepo(noCode, match.index, match[0]);
    refs.push({
      start: match.index,
      end: match.index + match[0].length,
      form: 'plain',
      path,
      items: [],
    });
  }
  return refs.sort((left, right) => left.start - right.start);
}

function mask(text: string, spans: readonly Span[]): string {
  let masked = '';
  let cursor = 0;
  for (const span of spans) {
    masked += text.slice(cursor, span.start) + ' '.repeat(span.end - span.start);
    cursor = span.end;
  }
  return masked + text.slice(cursor);
}

function isJavaPath(path: string): boolean {
  return path.endsWith('.java');
}

/** 裸路径前面是「pd.ignore/<仓库> 的」时，把仓库路径接上，写成完整的路径。 */
function withRepo(text: string, start: number, path: string): string {
  let index = backOverSpace(text, start);
  if (text[index - 1] !== '的') return path;
  index = backOverSpace(text, index - 1);
  let begin = index;
  while (begin > 0 && !/[\s，,。；;、]/.test(text[begin - 1] ?? '')) begin -= 1;
  const repo = text.slice(begin, index);
  return repo.startsWith('pd.ignore/') ? `${repo}/${path}` : path;
}

function backOverSpace(text: string, index: number): number {
  let at = index;
  while (at > 0 && /\s/.test(text[at - 1] ?? '')) at -= 1;
  return at;
}

function namesIn(tail: string): readonly string[] {
  const names: string[] = [];
  for (const match of tail.matchAll(NAMES)) {
    names.push(match[1] ?? '');
    for (const part of (match[2] ?? '').split(/[、，,]/))
      names.push(part.trim().replace(/\(\s*\)$/, ''));
  }
  return names.filter((name) => name.length > 0);
}

function rangeIn(tail: string): readonly [number, number] | null {
  const match = RANGE.exec(tail);
  if (match === null || match[1] === undefined) return null;
  const start = Number(match[1]);
  return [start, match[2] === undefined ? start : Number(match[2])];
}

function hasQualifier(text: string): boolean {
  return namesIn(text).length > 0 || RANGE.test(text);
}
