// 引用核对：按 docs/conventions/references.md 检查 md 文档与 TS 注释里的 Markdown 链接。
// 用法：node scripts/check-refs.ts                         全量核对
//       node scripts/check-refs.ts headings <md 文件>      列出标题与锚点
import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { analyzeMarkdown, anchorList, decode, matchLinks } from './lib/refs/markdown.ts';
import { analyzeTs, positionOf } from './lib/refs/ts-comments.ts';
import { openSymbolIndex } from './lib/refs/codegraph.ts';
import { gitShow, loadLock, pinnedState, repoRootOf } from './lib/refs/lock.ts';
import { listMarkdown, listSource } from './lib/refs/scan.ts';

interface Where {
  readonly fileAbs: string;
  readonly line: number;
  readonly col: number;
  readonly source: string;
}

interface Issue {
  readonly file: string;
  readonly line: number;
  readonly col: number;
  readonly message: string;
  readonly source: string;
}

interface SymbolRange {
  readonly startLine: number;
  readonly endLine: number;
}

type SymbolMap = Map<string, SymbolRange[]>;

interface Ctx {
  readonly repoRoot: string;
  readonly lock: Map<string, { commit: string }>;
  readonly issues: Issue[];
  readonly missingRepos: Set<string>;
  readonly mdCache: Map<string, Set<string>>;
  readonly sourceCache: Map<string, SymbolMap>;
  readonly symbols: Map<string, SymbolMap>;
  readonly indexErrors: string[];
  readonly gitCache: Map<string, { head: string; dirtyTracked: boolean } | null>;
  docs: number;
  sources: number;
  links: number;
  external: number;
}

const EXTERNAL = /^(?:https?:\/\/|mailto:|tel:)/i;
const LINE_ITEM = /^L(\d+)(?:-L(\d+))?$/;
const SYMBOL_ITEM = /^([^:]+?)(?::(\d+)-(\d+))?$/;

async function main(): Promise<number> {
  // pnpm run refs -- headings 会把 `--` 原样传过来，先去掉。
  const args = process.argv.slice(2);
  while (args[0] === '--') args.shift();
  const repoRoot = repoRootOf(process.cwd());
  if (args[0] === 'headings') {
    if (args[1] === undefined) {
      console.error('用法：node scripts/check-refs.ts headings <md 文件>');
      return 2;
    }
    return printHeadings(args[1]);
  }
  if (args.length > 0) {
    console.error('用法：node scripts/check-refs.ts [headings <md 文件>]');
    return 2;
  }
  return checkAll(repoRoot);
}

try {
  process.exitCode = await main();
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 2;
}

function printHeadings(fileArg: string): number {
  const info = analyzeMarkdown(readFileSync(resolve(process.cwd(), fileArg), 'utf8'));
  const anchors = anchorList(info.headings);
  info.headings.forEach((heading, index) => {
    console.log(`${heading.level}  ${heading.text}  ->  ${anchors[index] ?? ''}`);
  });
  return 0;
}

async function checkAll(repoRoot: string): Promise<number> {
  const ctx: Ctx = {
    repoRoot,
    lock: loadLock(repoRoot),
    issues: [],
    missingRepos: new Set(),
    mdCache: new Map(),
    sourceCache: new Map(),
    symbols: new Map(),
    indexErrors: [],
    gitCache: new Map(),
    docs: 0,
    sources: 0,
    links: 0,
    external: 0,
  };
  await prepareSymbols(ctx);
  for (const file of listMarkdown(repoRoot)) checkMarkdown(ctx, file);
  for (const file of listSource(repoRoot)) checkSource(ctx, file);
  printReport(ctx);
  return ctx.issues.length + ctx.indexErrors.length > 0 ? 1 : 0;
}

function checkMarkdown(ctx: Ctx, fileAbs: string): void {
  const text = readFileSync(fileAbs, 'utf8');
  const info = analyzeMarkdown(text);
  ctx.mdCache.set(fileAbs, info.acceptedAnchors);
  ctx.docs += 1;
  const rawLines = text.split(/\r\n|\r|\n/);
  for (const link of info.links) {
    const where: Where = {
      fileAbs,
      line: link.line,
      col: link.col,
      source: rawLines[link.line - 1] ?? '',
    };
    checkTarget(ctx, where, link.target);
  }
}

function checkSource(ctx: Ctx, fileAbs: string): void {
  const text = readFileSync(fileAbs, 'utf8');
  const info = analyzeTs(fileAbs, text);
  ctx.sources += 1;
  if (info.diagnostics > 0) {
    fail(ctx, { fileAbs, line: 1, col: 1, source: '' }, '源码解析失败，跳过该文件的引用核对');
    return;
  }
  const rawLines = text.split(/\r\n|\r|\n/);
  for (const comment of info.comments) {
    for (const match of matchLinks(comment.text)) {
      const position = positionOf(info.lineStarts, comment.start + (match.index ?? 0));
      const where: Where = {
        fileAbs,
        line: position.line,
        col: position.col,
        source: rawLines[position.line - 1] ?? '',
      };
      checkTarget(ctx, where, match[1] ?? '');
    }
  }
}

function checkTarget(ctx: Ctx, where: Where, rawTarget: string): void {
  ctx.links += 1;
  if (EXTERNAL.test(rawTarget)) {
    ctx.external += 1;
    return;
  }
  const target = stripAngleBrackets(rawTarget);
  const hash = target.indexOf('#');
  const pathPart = hash === -1 ? target : target.slice(0, hash);
  const fragment = hash === -1 ? '' : target.slice(hash + 1);
  if (pathPart.length === 0) {
    if (!where.fileAbs.endsWith('.md')) {
      fail(ctx, where, '纯锚点只能用在 Markdown 文档里');
      return;
    }
    checkAnchorInFile(ctx, where, fragment);
    return;
  }
  const repoRel = resolveRepoPath(ctx.repoRoot, where.fileAbs, decode(pathPart));
  if (repoRel === undefined) {
    fail(ctx, where, `路径越出仓库：${pathPart}`);
    return;
  }
  if (repoRel.split('/')[0] === 'pd.ignore') checkPinned(ctx, where, repoRel, fragment);
  else checkLocal(ctx, where, repoRel, fragment);
}

function checkAnchorInFile(ctx: Ctx, where: Where, fragment: string): void {
  const anchors =
    ctx.mdCache.get(where.fileAbs) ??
    analyzeMarkdown(readFileSync(where.fileAbs, 'utf8')).acceptedAnchors;
  ctx.mdCache.set(where.fileAbs, anchors);
  checkAnchorItems(ctx, where, fragment, anchors);
}

function checkAnchorItems(ctx: Ctx, where: Where, fragment: string, anchors: Set<string>): void {
  const items = splitItems(fragment);
  if (items.length === 0) {
    fail(ctx, where, '空片段');
    return;
  }
  for (const item of items) {
    if (item.length === 0) fail(ctx, where, '片段里有空项');
    else if (!anchors.has(item)) fail(ctx, where, `找不到标题锚点：${item}`);
  }
}

interface PinTarget {
  readonly key: string;
  readonly repoKey: string;
  readonly repoPath: string;
  readonly filePath: string;
  readonly indexRoot: string;
  readonly codegraphRel: string;
}

function pinTargetOf(ctx: Ctx, repoRel: string): PinTarget | undefined {
  const segments = repoRel.split('/');
  if (segments[0] !== 'pd.ignore') return undefined;
  const insideOriginal = segments[1] === 'original';
  const repoName = insideOriginal ? (segments[2] ?? '') : (segments[1] ?? '');
  const filePath = segments.slice(insideOriginal ? 3 : 2).join('/');
  if (repoName.length === 0 || filePath.length === 0) return undefined;
  const repoKey = insideOriginal ? `original/${repoName}` : repoName;
  const repoPath = insideOriginal
    ? join(ctx.repoRoot, 'pd.ignore', 'original', repoName)
    : join(ctx.repoRoot, 'pd.ignore', repoName);
  return {
    key: repoRel,
    repoKey,
    repoPath,
    filePath,
    indexRoot: insideOriginal ? join(ctx.repoRoot, 'pd.ignore', 'original') : repoPath,
    codegraphRel: insideOriginal ? `${repoName}/${filePath}` : filePath,
  };
}

function checkPinned(ctx: Ctx, where: Where, repoRel: string, fragment: string): void {
  const pin = pinTargetOf(ctx, repoRel);
  if (pin === undefined) {
    fail(ctx, where, `无法解析 ${repoRel} 的仓库与路径`);
    return;
  }
  const entry = ctx.lock.get(pin.repoKey);
  if (entry === undefined) {
    fail(ctx, where, `upstream.lock.json 里没有 ${pin.repoKey}`);
    return;
  }
  const state = gitState(ctx, pin.repoPath);
  if (state === null) {
    ctx.missingRepos.add(pin.repoKey);
    return;
  }
  if (state.head !== entry.commit)
    fail(ctx, where, `${pin.repoKey} 的 HEAD 是 ${state.head}，清单里钉的是 ${entry.commit}`);
  if (state.dirtyTracked) fail(ctx, where, `${pin.repoKey} 有未提交的已跟踪文件改动`);
  const content = gitShow(pin.repoPath, entry.commit, pin.filePath);
  if (content === null) {
    fail(ctx, where, `在 ${pin.repoKey} 的 ${entry.commit} 里找不到 ${pin.filePath}`);
    return;
  }
  checkContent(ctx, where, content, { rel: pin.filePath, symbolsRel: repoRel }, fragment);
}

function collectJavaTargets(ctx: Ctx): Map<string, PinTarget[]> {
  const seen = new Set<string>();
  const byRoot = new Map<string, PinTarget[]>();
  const collect = (fileAbs: string, rawTarget: string): void => {
    const target = stripAngleBrackets(rawTarget);
    const hash = target.indexOf('#');
    const pathPart = hash === -1 ? target : target.slice(0, hash);
    if (pathPart.length === 0) return;
    const repoRel = resolveRepoPath(ctx.repoRoot, fileAbs, decode(pathPart));
    if (repoRel === undefined) return;
    if (!repoRel.startsWith('pd.ignore/') || !repoRel.endsWith('.java')) return;
    if (seen.has(repoRel)) return;
    const pin = pinTargetOf(ctx, repoRel);
    if (pin === undefined || !existsSync(pin.repoPath)) return;
    seen.add(repoRel);
    const list = byRoot.get(pin.indexRoot) ?? [];
    list.push(pin);
    byRoot.set(pin.indexRoot, list);
  };
  for (const file of listMarkdown(ctx.repoRoot)) {
    const info = analyzeMarkdown(readFileSync(file, 'utf8'));
    for (const link of info.links) collect(file, link.target);
  }
  for (const file of listSource(ctx.repoRoot)) {
    const info = analyzeTs(file, readFileSync(file, 'utf8'));
    for (const comment of info.comments)
      for (const match of matchLinks(comment.text)) collect(file, match[1] ?? '');
  }
  return byRoot;
}

async function prepareSymbols(ctx: Ctx): Promise<void> {
  const byRoot = collectJavaTargets(ctx);
  const roots = [...byRoot.entries()].sort(([left], [right]) => (left < right ? -1 : 1));
  for (const [indexRoot, targets] of roots) {
    const label = relative(ctx.repoRoot, indexRoot).split(sep).join('/');
    try {
      const index = await openSymbolIndex(indexRoot);
      for (const target of targets) {
        const symbols = index.symbolsIn(target.codegraphRel);
        if (symbols !== undefined) ctx.symbols.set(target.key, symbols);
      }
      index.close();
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      ctx.indexErrors.push(
        `${label}：${message}。先按 README「目录」一节建索引：cd ${label} && pnpm exec codegraph init --yes --local-only`,
      );
    }
  }
}

function checkLocal(ctx: Ctx, where: Where, repoRel: string, fragment: string): void {
  const abs = join(ctx.repoRoot, repoRel);
  if (!existsSync(abs)) {
    fail(ctx, where, `目标不存在：${repoRel}`);
    return;
  }
  if (statSync(abs).isDirectory()) {
    if (fragment.trim().length > 0) fail(ctx, where, `目录不能带片段：${repoRel}`);
    return;
  }
  checkContent(ctx, where, readFileSync(abs, 'utf8'), { rel: repoRel }, fragment);
}

interface ContentTarget {
  readonly rel: string;
  readonly symbolsRel?: string;
}

function checkContent(
  ctx: Ctx,
  where: Where,
  content: string,
  target: ContentTarget,
  fragment: string,
): void {
  const targetRel = target.rel;
  const symbolsRel = target.symbolsRel ?? targetRel;
  const kind = kindOf(targetRel);
  if (fragment.trim().length === 0) return;
  if (kind === 'md') {
    const anchors =
      ctx.mdCache.get(join(ctx.repoRoot, targetRel)) ?? analyzeMarkdown(content).acceptedAnchors;
    checkAnchorItems(ctx, where, fragment, anchors);
    return;
  }
  const items = splitItems(fragment);
  if (items.length === 0) {
    fail(ctx, where, '空片段');
    return;
  }
  if (kind === 'other') {
    fail(ctx, where, `这类文件不能带片段：${targetRel}`);
    return;
  }
  let symbols: SymbolMap;
  if (kind === 'java') {
    const map = ctx.symbols.get(symbolsRel);
    if (map === undefined) {
      fail(ctx, where, `Java 符号要靠 CodeGraph 索引核对，索引里没有 ${symbolsRel}`);
      return;
    }
    symbols = map;
  } else {
    symbols = declarationsOf(ctx, targetRel, content);
  }
  const parsed = { lineCount: countLines(content), symbols };
  for (const item of items) checkItem(ctx, where, item, parsed);
}

function checkItem(
  ctx: Ctx,
  where: Where,
  item: string,
  target: { readonly lineCount: number; readonly symbols: SymbolMap },
): void {
  if (item.length === 0) {
    fail(ctx, where, '片段里有空项');
    return;
  }
  const lineRange = LINE_ITEM.exec(item);
  if (lineRange !== null) {
    const start = Number(lineRange[1]);
    const end = lineRange[2] === undefined ? start : Number(lineRange[2]);
    if (start < 1 || end < start) fail(ctx, where, `行号段不合法：${item}`);
    else if (end > target.lineCount)
      fail(ctx, where, `行号超出文件（共 ${target.lineCount} 行）：${item}`);
    return;
  }
  const symbol = SYMBOL_ITEM.exec(item);
  if (symbol === null) {
    fail(ctx, where, `片段项格式不对：${item}`);
    return;
  }
  const name = symbol[1] ?? '';
  const ranges = target.symbols.get(name);
  if (ranges === undefined) {
    fail(ctx, where, `找不到符号：${name}`);
    return;
  }
  if (symbol[2] === undefined) return;
  const rangeStart = Number(symbol[2]);
  const rangeEnd = Number(symbol[3]);
  if (!ranges.some((range) => range.startLine <= rangeStart && rangeEnd <= range.endLine)) {
    fail(ctx, where, `行段不在符号 ${name} 内部：${item}`);
  }
}

function resolveRepoPath(repoRoot: string, fileAbs: string, pathPart: string): string | undefined {
  const base = relative(repoRoot, dirname(fileAbs)).split(sep).join('/');
  const raw = pathPart.startsWith('/') ? pathPart.slice(1) : `${base}/${pathPart}`;
  const stack: string[] = [];
  for (const part of raw.split('/')) {
    if (part === '' || part === '.') continue;
    if (part === '..') {
      if (stack.length === 0) return undefined;
      stack.pop();
      continue;
    }
    stack.push(part);
  }
  return stack.join('/');
}

function gitState(ctx: Ctx, repoPath: string): { head: string; dirtyTracked: boolean } | null {
  const cached = ctx.gitCache.get(repoPath);
  if (cached !== undefined) return cached;
  const state = pinnedState(repoPath);
  ctx.gitCache.set(repoPath, state);
  return state;
}

function declarationsOf(ctx: Ctx, targetRel: string, content: string): SymbolMap {
  const abs = join(ctx.repoRoot, targetRel);
  const cached = ctx.sourceCache.get(abs);
  if (cached !== undefined) return cached;
  const declarations = analyzeTs(abs, content).declarations;
  ctx.sourceCache.set(abs, declarations);
  return declarations;
}

function kindOf(targetRel: string): 'md' | 'java' | 'ts' | 'other' {
  if (targetRel.endsWith('.md')) return 'md';
  if (targetRel.endsWith('.java')) return 'java';
  if (targetRel.endsWith('.ts') || targetRel.endsWith('.tsx')) return 'ts';
  return 'other';
}

function countLines(content: string): number {
  if (content.length === 0) return 0;
  const lines = content.split(/\r\n|\r|\n/);
  if ((lines[lines.length - 1] ?? '') === '') lines.pop();
  return lines.length;
}

function splitItems(fragment: string): string[] {
  if (fragment.trim().length === 0) return [];
  return fragment.split(',').map((part) => decode(part.trim()));
}

function stripAngleBrackets(target: string): string {
  if (target.startsWith('<') && target.endsWith('>')) return target.slice(1, -1);
  return target;
}

function fail(ctx: Ctx, where: Where, message: string): void {
  ctx.issues.push({
    file: relative(ctx.repoRoot, where.fileAbs).split(sep).join('/'),
    line: where.line,
    col: where.col,
    message,
    source: where.source,
  });
}

function printReport(ctx: Ctx): void {
  const sorted = [...ctx.issues].sort((left, right) => {
    if (left.file !== right.file) return left.file < right.file ? -1 : 1;
    if (left.line !== right.line) return left.line - right.line;
    return left.col - right.col;
  });
  for (const issue of sorted)
    console.log(`${issue.file}:${issue.line}:${issue.col}  ${issue.message}  ← ${issue.source}`);
  for (const repo of [...ctx.missingRepos].sort())
    console.log(`警告：pd.ignore/${repo} 不存在，跳过该仓库的引用核对。`);
  for (const error of ctx.indexErrors) console.log(`错误：${error}`);
  console.log('');
  console.log(
    `检查了 ${ctx.docs} 份文档、${ctx.sources} 份源码，共 ${ctx.links} 条引用（跳过 ${ctx.external} 条外链）：${ctx.issues.length + ctx.indexErrors.length} 个错误，${ctx.missingRepos.size} 个警告。`,
  );
}
