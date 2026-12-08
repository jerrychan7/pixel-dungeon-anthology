// Markdown 查询层：把文档与 TS 注释里的引用整理成可以提问的索引。
// 解析复用核对用的 markdown.ts、ts-comments.ts、scan.ts，查询给出的答案就是核对认可的那些引用。
// 结构改写自 stardew.edit 的 md-graph（语料、小节切分、反向查询、关键词搜索），按本仓库的规则重写：
// 锚点按 markdown.ts 的规则算，小节范围算到「下一个层级不高于它的标题」，目标解析成相对仓库根的路径。
import { readdirSync, readFileSync, type Dirent } from 'node:fs';
import { dirname, join } from 'node:path';
import {
  analyzeMarkdown,
  anchorList,
  cleanLinkTarget,
  decode,
  matchLinks,
  type Heading,
  type LinkRef,
} from './markdown.ts';
import { repoRelOf, resolveRepoPath } from './paths.ts';
import { listMarkdown, listSource } from './scan.ts';
import { analyzeTs, positionOf } from './ts-comments.ts';

export interface DocSection {
  /** 归一化后的标题锚点，与 headings 子命令列出的相同。 */
  readonly anchor: string;
  readonly level: number;
  readonly title: string;
  /** 标题所在行，从 1 起。 */
  readonly line: number;
  /** 最后一行：下一个层级不高于它的标题的前一行，没有这样的标题就是文件末尾。含下面的子节。 */
  readonly endLine: number;
}

export interface DocInfo {
  /** 相对仓库根的路径，分隔符是 /。 */
  readonly rel: string;
  readonly abs: string;
  readonly text: string;
  readonly headings: readonly Heading[];
  readonly sections: readonly DocSection[];
  readonly links: readonly LinkRef[];
}

export interface ResolvedRef {
  /** 引用所在的文件，相对仓库根。 */
  readonly sourceRel: string;
  readonly line: number;
  readonly col: number;
  /** 链接目标，去掉角括号和标题之后的写法。 */
  readonly raw: string;
  /** 目标相对仓库根的路径；纯锚点是所在文件自己。外链和越出仓库的目标没有这一项。 */
  readonly repoRel?: string;
  /** # 后面的原文，可以有多项（如 ready,actInteract）；没有片段时没有这一项。 */
  readonly anchor?: string;
  readonly external: boolean;
}

export interface IndexData {
  /** 键是文档的 rel。 */
  readonly docs: ReadonlyMap<string, DocInfo>;
  /** 按所在文件、行列排好序。 */
  readonly refs: readonly ResolvedRef[];
}

type UncoveredPackage = { readonly rel: string; readonly files: number };

export interface CoverageRepo {
  readonly repoKey: string;
  readonly total: number;
  readonly covered: number;
  /** 没被引用的 Java 文件按目录汇总，文件多的在前，一样多按目录路径排。目录相对各自仓库的根。 */
  readonly uncoveredPackages: readonly UncoveredPackage[];
}

export interface Coverage {
  readonly repos: readonly CoverageRepo[];
  /** knownRepos 里一个 Java 文件都没有的仓库。 */
  readonly missing: readonly string[];
}

export interface ExploreHit {
  readonly rel: string;
  readonly anchor: string;
  readonly title: string;
  readonly line: number;
  readonly score: number;
  /** 正文里第一行含关键词的行；只有标题命中时是第一行非空行。截到 120 个字符。 */
  readonly snippet: string;
}

/** 入口文档：本来就是读文档的起点，没有别的文档链过来也不算没被引用。 */
export const ENTRY_DOCS = ['README.md', 'AGENTS.md', 'docs/README.md', 'docs/roadmap.md'] as const;

// 与 check-refs.ts 跳过外链的条件相同：这几种目标不联网，也解析不成仓库里的路径。
const EXTERNAL = /^(?:https?:\/\/|mailto:|tel:)/i;
// 上游仓库里生成物和工具自己的目录，里面的 Java 不是要对照的源码。
const JAVA_SKIP_DIRS = new Set([
  '.git',
  '.codegraph',
  'node_modules',
  'dist',
  'coverage',
  'build',
  '.gradle',
]);
// 标题里出现一次关键词，抵正文里出现十次：标题说明这一节讲什么，正文里的提到可能只是顺带。
const TITLE_HIT = 10;
const SNIPPET_LENGTH = 120;

function splitLines(text: string): string[] {
  return text.split(/\r\n|\r|\n/);
}

export function sectionsOf(text: string): DocSection[] {
  return sectionsFrom(analyzeMarkdown(text).headings, text);
}

function sectionsFrom(headings: readonly Heading[], text: string): DocSection[] {
  const anchors = anchorList(headings);
  const ends = sectionEndLines(headings, lastContentLine(text));
  return headings.map((heading, index) => ({
    anchor: anchors[index] ?? '',
    level: heading.level,
    title: heading.text,
    line: heading.line,
    endLine: ends[index] ?? heading.line,
  }));
}

/** 文件最后一个非空行的行号，整份都是空白时是 0。末尾的空行不属于任何一节。 */
function lastContentLine(text: string): number {
  const lines = splitLines(text);
  let last = lines.length;
  while (last > 0 && (lines[last - 1] ?? '').trim().length === 0) last -= 1;
  return last;
}

/**
 * 每个标题的结束行：右边第一个层级不高于它的标题的前一行，没有就是文件末尾。
 * 从后往前扫，栈里留的是右边仍可能落在当前标题范围里的小节。栈顶的层级比当前标题高，说明它在当前标题里面，
 * 弹掉；剩下的栈顶就是结束当前标题的那个标题。每个标题进出栈各一次，不用对每个标题再往后找一遍。
 */
function sectionEndLines(headings: readonly Heading[], fileEnd: number): number[] {
  const ends: number[] = [];
  const open: Heading[] = [];
  for (let index = headings.length - 1; index >= 0; index -= 1) {
    const heading = headings[index];
    if (heading === undefined) continue;
    // 栈顶层级比当前标题高，说明它在当前标题的里面，对当前标题的结束位置没有影响，弹掉。
    let top = open[open.length - 1];
    while (top !== undefined && top.level > heading.level) {
      open.pop();
      top = open[open.length - 1];
    }
    ends[index] = top === undefined ? fileEnd : top.line - 1;
    open.push(heading);
  }
  return ends;
}

/** 一节的文本，从标题行到结束行（含子节），行尾统一成 \n。 */
export function sectionText(text: string, section: DocSection): string {
  return splitLines(text)
    .slice(section.line - 1, section.endLine)
    .join('\n');
}

/** 把仓库里的文档与源码注释全部解析一遍。每次现算，不落文件，免得索引和内容对不上。 */
export function buildIndex(repoRoot: string): IndexData {
  const docs: DocInfo[] = [];
  const refs: ResolvedRef[] = [];
  for (const fileAbs of listMarkdown(repoRoot)) {
    const text = readFileSync(fileAbs, 'utf8');
    const info = analyzeMarkdown(text);
    const rel = repoRelOf(repoRoot, fileAbs);
    docs.push({
      rel,
      abs: fileAbs,
      text,
      headings: info.headings,
      sections: sectionsFrom(info.headings, text),
      links: info.links,
    });
    for (const link of info.links) refs.push(resolveRef(rel, link.line, link.col, link.target));
  }
  for (const fileAbs of listSource(repoRoot)) refs.push(...sourceRefs(repoRoot, fileAbs));
  refs.sort(byPosition);
  docs.sort((left, right) => (left.rel < right.rel ? -1 : 1));
  return { docs: new Map(docs.map((doc): [string, DocInfo] => [doc.rel, doc])), refs };
}

/** TS 注释里的链接。位置按链接在文件里的偏移换算成行列。 */
function sourceRefs(repoRoot: string, fileAbs: string): ResolvedRef[] {
  const text = readFileSync(fileAbs, 'utf8');
  const info = analyzeTs(fileAbs, text);
  const sourceRel = repoRelOf(repoRoot, fileAbs);
  const refs: ResolvedRef[] = [];
  for (const comment of info.comments) {
    for (const match of matchLinks(comment.text)) {
      const position = positionOf(info.lineStarts, comment.start + (match.index ?? 0));
      const raw = cleanLinkTarget(match[1] ?? '');
      refs.push(resolveRef(sourceRel, position.line, position.col, raw));
    }
  }
  return refs;
}

function resolveRef(sourceRel: string, line: number, col: number, raw: string): ResolvedRef {
  if (EXTERNAL.test(raw)) return { sourceRel, line, col, raw, external: true };
  const hash = raw.indexOf('#');
  const pathPart = hash === -1 ? raw : raw.slice(0, hash);
  const anchor = hash === -1 ? '' : raw.slice(hash + 1);
  const anchorPart = anchor.length > 0 ? { anchor } : {};
  if (pathPart.length === 0)
    return { sourceRel, line, col, raw, repoRel: sourceRel, ...anchorPart, external: false };
  return {
    sourceRel,
    line,
    col,
    raw,
    repoRel: resolveRepoPath(sourceRel, decode(pathPart)),
    ...anchorPart,
    external: false,
  };
}

function byPosition(left: ResolvedRef, right: ResolvedRef): number {
  if (left.sourceRel !== right.sourceRel) return left.sourceRel < right.sourceRel ? -1 : 1;
  if (left.line !== right.line) return left.line - right.line;
  return left.col - right.col;
}

/** 没被任何文档或源码注释引用的文档。引用自己的不算（文档里链到自己的小节很常见）；entries 里的入口文档也不算。 */
export function unusedDocs(index: IndexData, entries: readonly string[] = ENTRY_DOCS): string[] {
  const entryDocs = new Set(entries);
  const referenced = new Set<string>();
  for (const ref of index.refs) {
    if (ref.repoRel === undefined || ref.repoRel === ref.sourceRel) continue;
    referenced.add(ref.repoRel);
  }
  return [...index.docs.keys()].filter((rel) => !entryDocs.has(rel) && !referenced.has(rel)).sort();
}

/**
 * pd.ignore 下每个上游仓库的 Java 文件，路径相对各自仓库的根。
 * original/ 那层只是放原版两个仓库的容器，不算仓库，所以它的键带 original/ 前缀。键与 upstream.lock.json 的条目同名。
 * 不跟随目录符号链接：上游仓库里有指回自己上级的链接，跟进去会绕圈。
 */
export function listJavaFiles(repoRoot: string): Map<string, string[]> {
  const ignoreRoot = join(repoRoot, 'pd.ignore');
  const repos = new Map<string, string[]>();
  collectRepos(ignoreRoot, '', repos);
  collectRepos(join(ignoreRoot, 'original'), 'original/', repos);
  return repos;
}

function collectRepos(dir: string, prefix: string, repos: Map<string, string[]>): void {
  // pd.ignore 或 original 不存在（没下载上游仓库的机器）就是没有仓库，不是错误。
  const names = readDir(dir)
    .filter(
      (entry) =>
        entry.isDirectory() &&
        !entry.name.startsWith('.') &&
        (prefix.length > 0 || entry.name !== 'original'),
    )
    .map((entry) => entry.name)
    .sort();
  for (const name of names) {
    const files: string[] = [];
    collectJava(join(dir, name), '', files);
    files.sort();
    repos.set(`${prefix}${name}`, files);
  }
}

function collectJava(dir: string, prefix: string, files: string[]): void {
  for (const entry of readDir(dir)) {
    if (entry.isDirectory()) {
      if (!JAVA_SKIP_DIRS.has(entry.name))
        collectJava(join(dir, entry.name), `${prefix}${entry.name}/`, files);
    } else if (entry.name.endsWith('.java')) {
      files.push(`${prefix}${entry.name}`);
    }
  }
}

function readDir(dir: string): Dirent[] {
  try {
    return readdirSync(dir, { withFileTypes: true });
  } catch {
    return [];
  }
}

/** 各仓库 Java 文件被引用的情况。被引用指 refs 里有目标的 repoRel 是这个文件；只写行号段的引用也算。 */
export function aggregateCoverage(
  index: IndexData,
  javaByRepo: ReadonlyMap<string, readonly string[]>,
  knownRepos: readonly string[],
): Coverage {
  const covered = new Set<string>();
  for (const ref of index.refs) {
    if (ref.repoRel !== undefined && ref.repoRel.endsWith('.java')) covered.add(ref.repoRel);
  }
  const repos: CoverageRepo[] = [];
  for (const [repoKey, files] of javaByRepo) {
    // 一个 Java 文件都没有的仓库没有可以算覆盖率的分母，只会在 missing 里出现。
    if (files.length === 0) continue;
    const prefix = `pd.ignore/${repoKey}/`;
    const uncovered = files.filter((file) => !covered.has(prefix + file));
    repos.push({
      repoKey,
      total: files.length,
      covered: files.length - uncovered.length,
      uncoveredPackages: packageCounts(uncovered),
    });
  }
  repos.sort((left, right) => (left.repoKey < right.repoKey ? -1 : 1));
  const missing = knownRepos
    .filter((repoKey) => (javaByRepo.get(repoKey)?.length ?? 0) === 0)
    .sort();
  return { repos, missing };
}

function packageCounts(files: readonly string[]): UncoveredPackage[] {
  const counts = new Map<string, number>();
  for (const file of files) {
    const rel = dirname(file);
    counts.set(rel, (counts.get(rel) ?? 0) + 1);
  }
  return [...counts]
    .map(([rel, count]): UncoveredPackage => ({ rel, files: count }))
    .sort((left, right) => right.files - left.files || (left.rel < right.rel ? -1 : 1));
}

/**
 * 按关键词找小节。关键词按空白切开，不分大小写；标题里出现一个词加 10 分，正文里每出现一次加 1 分。
 * 正文只算这一节自己的文字：标题行之后、第一个下级标题之前。子节的正文不算，否则一级标题会把整份文档的
 * 命中都算到自己头上，长文档的父节永远压过子节；标题行也不算，标题的分量已经单独给了。
 */
export function exploreSections(index: IndexData, query: string, limit: number): ExploreHit[] {
  const words = query
    .toLowerCase()
    .split(/\s+/)
    .filter((word) => word.length > 0);
  if (words.length === 0) return [];
  const hits: ExploreHit[] = [];
  for (const doc of index.docs.values()) {
    const lines = splitLines(doc.text);
    const lower = lines.map((line) => line.toLowerCase());
    doc.sections.forEach((section, position) => {
      const end = ownBodyEnd(doc.sections, position, doc.text);
      const bodyLines = lines.slice(section.line, end);
      const bodyLower = lower.slice(section.line, end);
      let score = words.reduce(
        (sum, word) => sum + (section.title.toLowerCase().includes(word) ? TITLE_HIT : 0),
        0,
      );
      for (const line of bodyLower) for (const word of words) score += occurrences(line, word);
      if (score === 0) return;
      hits.push({
        rel: doc.rel,
        anchor: section.anchor,
        title: section.title,
        line: section.line,
        score,
        snippet: snippetOf(bodyLines, words),
      });
    });
  }
  hits.sort((left, right) => right.score - left.score || byLocation(left, right));
  return hits.slice(0, Math.max(0, limit));
}

/** 这一节自己的正文结束行（1 起）：下一个标题的前一行；没有下一个标题就是最后一个非空行。子节的正文不算。 */
function ownBodyEnd(sections: readonly DocSection[], position: number, text: string): number {
  const next = sections[position + 1];
  return next === undefined ? lastContentLine(text) : next.line - 1;
}

/** word 在 text 里不重叠地出现几次。两边都已经转成小写。 */
function occurrences(text: string, word: string): number {
  let count = 0;
  for (let at = text.indexOf(word); at !== -1; at = text.indexOf(word, at + word.length))
    count += 1;
  return count;
}

/** 摘录：正文里第一行含关键词的行；正文里没有（只有标题命中）就取第一行非空行。去掉首尾空白，截到 120 个字符。 */
function snippetOf(lines: readonly string[], words: readonly string[]): string {
  const hit = lines.find((line) => {
    const lower = line.toLowerCase();
    return words.some((word) => lower.includes(word));
  });
  const first = lines.find((line) => line.trim().length > 0);
  return (hit ?? first ?? '').trim().slice(0, SNIPPET_LENGTH);
}

function byLocation(left: ExploreHit, right: ExploreHit): number {
  if (left.rel !== right.rel) return left.rel < right.rel ? -1 : 1;
  return left.line - right.line;
}
