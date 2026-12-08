// Markdown 查询层：把文档与 TS 注释里的引用整理成可以提问的索引。
// 解析复用核对用的 markdown.ts、scan.ts，链接目标的解释复用 links.ts，查询给出的答案就是核对认可的那些引用。
// 结构改写自 stardew.edit 的 md-graph（语料、小节切分、反向查询、关键词搜索），按本仓库的规则重写：
// 锚点按 markdown.ts 的规则算，小节范围算到「下一个层级不高于它的标题」，目标解析成相对仓库根的路径。
import { readdirSync, readFileSync, statSync, type Dirent } from 'node:fs';
import { dirname, join } from 'node:path';
import { analyzeMarkdown, anchorList, type Heading, type LinkRef } from './markdown.ts';
import { resolveLinkTarget, scanSource } from './links.ts';
import { repoRelOf } from './paths.ts';
import { gitTree, type PinnedEntry } from './lock.ts';
import { listMarkdown, listSource } from './scan.ts';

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
  /** 屏蔽掉围栏、行内代码和 HTML 注释之后的正文，行号与长度都和原文一致。 */
  readonly lines: readonly string[];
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
  /** 没被调研文档引用的 Java 文件按目录汇总，文件多的在前，一样多按目录路径排。目录相对各自仓库的根。 */
  readonly uncoveredPackages: readonly UncoveredPackage[];
  /** 没被调研文档引用过的文件，相对各自仓库的根。 */
  readonly uncovered: readonly string[];
}

export interface Coverage {
  readonly repos: readonly CoverageRepo[];
  /** 一个 Java 文件都没有的仓库。 */
  readonly missing: readonly string[];
}

/** 一个上游仓库的 Java 清单，路径相对仓库根；来自钉住的提交，读不到时退回工作区。 */
export interface JavaTree {
  readonly repoKey: string;
  readonly files: readonly string[];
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

/** 只有调研文档里的引用才算「Java 文件被文档覆盖」；源码注释、草稿、规范里的示例都不算。 */
const RESEARCH_PREFIX = 'docs/research/';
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
      lines: info.lines,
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
  const sourceRel = repoRelOf(repoRoot, fileAbs);
  const scan = scanSource(fileAbs, readFileSync(fileAbs, 'utf8'));
  return scan.links.map((link) => resolveRef(sourceRel, link.line, link.col, link.target));
}

function resolveRef(sourceRel: string, line: number, col: number, raw: string): ResolvedRef {
  const target = resolveLinkTarget(sourceRel, raw);
  if (target.external) return { sourceRel, line, col, raw, external: true };
  return {
    sourceRel,
    line,
    col,
    raw,
    ...(target.repoRel === undefined ? {} : { repoRel: target.repoRel }),
    ...(target.anchor === undefined ? {} : { anchor: target.anchor }),
    external: false,
  };
}

function byPosition(left: ResolvedRef, right: ResolvedRef): number {
  if (left.sourceRel !== right.sourceRel) return left.sourceRel < right.sourceRel ? -1 : 1;
  if (left.line !== right.line) return left.line - right.line;
  return left.col - right.col;
}

/**
 * 没被任何文档或源码注释引用的文档。引用自己的不算（文档里链到自己的小节很常见）；entries 里的入口文档也不算。
 * 链接指向目录时，目录下的文档都算被引用；链到来源文件自己所在目录的不算，带片段的目录链接也不算。
 * 路径都按小写比较。仓库可能放在不区分大小写的文件系统上（macOS、Windows），在那里链接写成 Docs/x.md
 * 一样打得开 docs/x.md，这份文档其实有被引用；按原样比较会把它列成没被引用。所以这里宁可认得宽一点，
 * 也不误报，大小写写错的链接留给核对去报。
 */
export function unusedDocs(
  index: IndexData,
  repoRoot: string,
  entries: readonly string[] = ENTRY_DOCS,
): string[] {
  const entryDocs = new Set(entries.map((rel) => rel.toLowerCase()));
  const referenced = new Set<string>();
  const linkedDirs = new Set<string>();
  for (const ref of index.refs) {
    if (ref.repoRel === undefined) continue;
    const target = ref.repoRel.toLowerCase();
    // 链到自己时大小写也可能写错，所以这一项也按小写比。
    if (target === ref.sourceRel.toLowerCase()) continue;
    referenced.add(target);
    if (linksDirectory(ref) && isDirectoryIgnoringCase(repoRoot, ref.repoRel))
      linkedDirs.add(target);
  }
  for (const rel of index.docs.keys())
    if ([...linkedDirs].some((dir) => rel.toLowerCase().startsWith(`${dir}/`)))
      referenced.add(rel.toLowerCase());
  return [...index.docs.keys()]
    .filter((rel) => {
      const lower = rel.toLowerCase();
      return !entryDocs.has(lower) && !referenced.has(lower);
    })
    .sort();
}

/**
 * 这条引用是不是把一个目录下的文档都算作被引用的目录链接。两种目录链接不算：
 * 链到来源文件自己所在的目录（[x](./) 只是回到这一层，不说明这一层的文档有谁引用）；
 * 带片段的目录链接（核对会把它报成「目录不能带片段」，是无效引用；片段是空的 sub/# 核对不报，照算）。
 */
function linksDirectory(ref: ResolvedRef): boolean {
  if ((ref.anchor ?? '').trim().length > 0) return false;
  return ref.repoRel !== undefined && ref.repoRel.toLowerCase() !== ownDirectoryOf(ref.sourceRel);
}

/** 来源文件所在目录，相对仓库根，已转成小写；在仓库根下时是空串。 */
function ownDirectoryOf(sourceRel: string): string {
  const cut = sourceRel.lastIndexOf('/');
  return (cut === -1 ? '' : sourceRel.slice(0, cut)).toLowerCase();
}

/**
 * rel 指向的是不是目录，大小写不同也算同一个路径。
 * 在区分大小写的文件系统上（Linux），按链接里写的路径去查是查不到的，而在不区分大小写的文件系统上
 * 这个链接打得开。所以按原样查不到时，从仓库根开始一段一段往下找名字只差大小写的那一项；
 * 能一路找到并且最后是目录，就按目录链接算。
 */
function isDirectoryIgnoringCase(repoRoot: string, rel: string): boolean {
  const abs = join(repoRoot, rel);
  if (isDirectory(abs)) return true;
  try {
    let dir = repoRoot;
    for (const segment of rel.split('/')) {
      const lower = segment.toLowerCase();
      const actual = readDir(dir).find((entry) => entry.name.toLowerCase() === lower)?.name;
      if (actual === undefined) return false;
      dir = join(dir, actual);
    }
    return isDirectory(dir);
  } catch {
    return false;
  }
}

function isDirectory(abs: string): boolean {
  try {
    return statSync(abs).isDirectory();
  } catch {
    return false;
  }
}

/**
 * pd.ignore 下每个上游仓库的 Java 清单。优先读 upstream.lock.json 钉住的提交的树，读不到时退回工作区。
 * original/ 那层只是放原版两个仓库的容器，不算仓库，所以它的键带 original/ 前缀；键与 upstream.lock.json 的条目同名。
 * 测试源码与生成文件（BuildConfig.java）不是要对照的源码，不计入分母。
 */
export function listJavaTrees(
  repoRoot: string,
  lock: ReadonlyMap<string, PinnedEntry>,
): JavaTree[] {
  const ignoreRoot = join(repoRoot, 'pd.ignore');
  return repoKeys(ignoreRoot).map((key) => ({
    repoKey: key,
    files: javaFilesOf(join(ignoreRoot, key), key, lock),
  }));
}

function repoKeys(ignoreRoot: string): string[] {
  const keys: string[] = [];
  for (const entry of readDir(ignoreRoot)) {
    if (!entry.isDirectory() || entry.name.startsWith('.')) continue;
    if (entry.name === 'original') {
      for (const inner of readDir(join(ignoreRoot, 'original')))
        if (inner.isDirectory() && !inner.name.startsWith('.')) keys.push(`original/${inner.name}`);
    } else {
      keys.push(entry.name);
    }
  }
  return keys.sort();
}

function javaFilesOf(
  repoPath: string,
  repoKey: string,
  lock: ReadonlyMap<string, PinnedEntry>,
): string[] {
  const commit = lock.get(repoKey)?.commit;
  const pinned = commit === undefined ? null : gitTree(repoPath, commit);
  const files = pinned ?? walkJavaFiles(repoPath);
  return files.filter(isCountedJava).sort();
}

function walkJavaFiles(dir: string, prefix = ''): string[] {
  const files: string[] = [];
  for (const entry of readDir(dir)) {
    if (entry.isDirectory()) {
      if (!JAVA_SKIP_DIRS.has(entry.name))
        files.push(...walkJavaFiles(join(dir, entry.name), `${prefix}${entry.name}/`));
    } else if (entry.name.endsWith('.java')) {
      files.push(prefix + entry.name);
    }
  }
  return files;
}

function isCountedJava(file: string): boolean {
  if (!file.endsWith('.java')) return false;
  const segments = file.split('/');
  if (segments.includes('test') || segments.includes('androidTest')) return false;
  return segments[segments.length - 1] !== 'BuildConfig.java';
}

function readDir(dir: string): Dirent[] {
  try {
    return readdirSync(dir, { withFileTypes: true });
  } catch (error) {
    const code = errorCode(error);
    // pd.ignore 或某个仓库不存在（没下载上游仓库的机器）就是没有文件，不是错误。
    if (code === 'ENOENT' || code === 'ENOTDIR') return [];
    throw error;
  }
}

function errorCode(error: unknown): string | undefined {
  if (typeof error !== 'object' || error === null || !('code' in error)) return undefined;
  return typeof error.code === 'string' ? error.code : undefined;
}

/** 各仓库 Java 文件被调研文档引用的情况：引用来自 docs/research/，只写行号段也算。 */
export function aggregateCoverage(index: IndexData, trees: readonly JavaTree[]): Coverage {
  const covered = new Set<string>();
  for (const ref of index.refs) {
    if (ref.repoRel === undefined || !ref.sourceRel.startsWith(RESEARCH_PREFIX)) continue;
    if (ref.repoRel.endsWith('.java')) covered.add(ref.repoRel);
  }
  const repos: CoverageRepo[] = [];
  for (const tree of trees) {
    // 一个 Java 文件都没有的仓库没有可以算覆盖率的分母，只会在 missing 里出现。
    if (tree.files.length === 0) continue;
    const prefix = `pd.ignore/${tree.repoKey}/`;
    const uncovered = tree.files.filter((file) => !covered.has(prefix + file));
    repos.push({
      repoKey: tree.repoKey,
      total: tree.files.length,
      covered: tree.files.length - uncovered.length,
      uncoveredPackages: packageCounts(uncovered),
      uncovered,
    });
  }
  repos.sort((left, right) => (left.repoKey < right.repoKey ? -1 : 1));
  const missing = trees
    .filter((tree) => tree.files.length === 0)
    .map((tree) => tree.repoKey)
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

interface SearchableSection {
  readonly anchor: string;
  readonly title: string;
  readonly line: number;
  /** 正文起点（0 起的行下标）。 */
  readonly start: number;
  /** 正文终点（0 起的行下标，不含）。 */
  readonly end: number;
}

/** 可供搜索的小节：第一个标题之前的内容和一个标题都没有的整份文档也算一节（锚点为空）。 */
function searchableSections(doc: DocInfo): SearchableSection[] {
  const first = doc.sections[0];
  if (first === undefined) {
    const end = lastContentLine(doc.text);
    return end >= 1 ? [{ anchor: '', title: '', line: 1, start: 0, end }] : [];
  }
  const sections: SearchableSection[] = [];
  if (first.line > 1) {
    const end = first.line - 1;
    const hasText = splitLines(doc.text)
      .slice(0, end)
      .some((line) => line.trim().length > 0);
    if (hasText) sections.push({ anchor: '', title: '', line: 1, start: 0, end });
  }
  doc.sections.forEach((section, position) => {
    const next = doc.sections[position + 1];
    const end = next === undefined ? lastContentLine(doc.text) : next.line - 1;
    sections.push({
      anchor: section.anchor,
      title: section.title,
      line: section.line,
      start: section.line,
      end,
    });
  });
  return sections;
}

/**
 * 按关键词找小节。关键词按空白切开，不分大小写；标题里出现一个词加 10 分，正文里每出现一次加 1 分。
 * 正文只算这一节自己的文字：标题行之后、第一个下级标题之前。子节的正文不算，否则一级标题会把整份文档的
 * 命中都算到自己头上，长文档的父节永远压过子节；标题行也不算，标题的分量已经单独给了。
 * 正文用屏蔽后的文本（围栏、行内代码、HTML 注释都是空格），注释内容不会进入计分和摘录。
 */
export function exploreSections(index: IndexData, query: string, limit: number): ExploreHit[] {
  const words = query
    .toLowerCase()
    .split(/\s+/)
    .filter((word) => word.length > 0);
  if (words.length === 0) return [];
  const hits: ExploreHit[] = [];
  for (const doc of index.docs.values()) {
    const lower = doc.lines.map((line) => line.toLowerCase());
    for (const section of searchableSections(doc)) {
      const bodyLines = doc.lines.slice(section.start, section.end);
      const bodyLower = lower.slice(section.start, section.end);
      let score = words.reduce(
        (sum, word) => sum + (section.title.toLowerCase().includes(word) ? TITLE_HIT : 0),
        0,
      );
      for (const line of bodyLower) for (const word of words) score += occurrences(line, word);
      if (score === 0) continue;
      hits.push({
        rel: doc.rel,
        anchor: section.anchor,
        title: section.title,
        line: section.line,
        score,
        snippet: snippetOf(bodyLines, words),
      });
    }
  }
  hits.sort((left, right) => right.score - left.score || byLocation(left, right));
  return hits.slice(0, Math.max(0, limit));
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
