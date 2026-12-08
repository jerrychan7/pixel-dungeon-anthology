// 引用核对：按 docs/conventions/references.md 检查 md 文档与 TS 注释里的 Markdown 链接。
// 查询子命令用同一套解析回答「谁引用了它」「哪份文档没人引用」「上游 Java 被引用了多少」。
// 子命令的入口与参数解析改写自 stardew.edit 的 md-graph，输出格式按本仓库的约定。
// 用法：node scripts/check-refs.ts [--strict]                     全量核对
//       node scripts/check-refs.ts headings <md 文件>              列出标题与锚点
//       node scripts/check-refs.ts outline <md 文件>               小节树：缩进 = level-1 个两空格，行尾 (路径#锚点)
//       node scripts/check-refs.ts section <md 文件#锚点>          打印该节文本（含标题与子节）
//       node scripts/check-refs.ts find <路径[#片段]> [--json]     引用该目标的所有位置（md 与 TS 注释）
//       node scripts/check-refs.ts unused [--json]                 没被引用的文档，以及入口文档有哪些
//       node scripts/check-refs.ts coverage [--json]               各仓库 Java 覆盖、缺失仓库、未覆盖最多的包
//       node scripts/check-refs.ts explore <关键词> [--limit N] [--json]   按小节搜，默认 10 条
// 查询结果不落文件。非 --json 时每行一条，位置写成 文件:行:列，文档的小节写成 路径#锚点。
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import {
  openSymbolIndex,
  type SymbolIndex,
  type SymbolMap,
  type SymbolRange,
} from './lib/refs/codegraph.ts';
import {
  analyzeMarkdown,
  anchorList,
  cleanLinkTarget,
  decode,
  matchLinks,
} from './lib/refs/markdown.ts';
import { analyzeTs, positionOf } from './lib/refs/ts-comments.ts';
import {
  gitShow,
  gitType,
  loadLock,
  pinnedState,
  repoRootOf,
  type PinnedState,
} from './lib/refs/lock.ts';
import { repoRelOf, resolveRepoPath } from './lib/refs/paths.ts';
import {
  aggregateCoverage,
  buildIndex,
  ENTRY_DOCS,
  exploreSections,
  listJavaFiles,
  sectionText,
  sectionsOf,
  unusedDocs,
} from './lib/refs/query.ts';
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

interface Ctx {
  readonly repoRoot: string;
  readonly strict: boolean;
  readonly lock: Map<string, { commit: string }>;
  readonly issues: Issue[];
  readonly missingRepos: Set<string>;
  readonly mdCache: Map<string, Set<string>>;
  readonly sourceCache: Map<string, SymbolMap>;
  readonly symbols: Map<string, SymbolMap>;
  readonly indexes: Map<string, SymbolIndex>;
  readonly indexErrors: string[];
  readonly gitCache: Map<string, PinnedState>;
  readonly reportedGit: Set<string>;
  readonly hashCache: Map<string, HashState>;
  readonly hashProblems: Set<string>;
  hashChecked: boolean;
  docs: number;
  sources: number;
  links: number;
  external: number;
}

/** 索引与钉住提交的内容是否一致。skip 表示索引打不开，已经按根记过错误。 */
type HashState = 'ok' | 'mismatch' | 'unavailable' | 'skip';

const EXTERNAL = /^(?:https?:\/\/|mailto:|tel:)/i;
const LINE_ITEM = /^L(\d+)(?:-L(\d+))?$/;
const SYMBOL_ITEM = /^([^:]+?)(?::(\d+)-(\d+))?$/;

async function main(): Promise<number> {
  // pnpm run refs -- headings 会把 `--` 原样传过来，先去掉。
  const args = process.argv.slice(2);
  while (args[0] === '--') args.shift();
  return runCommand(repoRootOf(process.cwd()), parseQueryArgs(args), args.includes('--strict'));
}

const USAGE = [
  '用法：node scripts/check-refs.ts [--strict]                     全量核对',
  '      node scripts/check-refs.ts headings <md 文件>              列出标题与锚点',
  '      node scripts/check-refs.ts outline <md 文件>               小节树：缩进 = level-1 个两空格，行尾 (路径#锚点)',
  '      node scripts/check-refs.ts section <md 文件#锚点>          打印该节文本（含标题与子节）',
  '      node scripts/check-refs.ts find <路径[#片段]> [--json]     引用该目标的所有位置（md 与 TS 注释）',
  '      node scripts/check-refs.ts unused [--json]                 没被引用的文档，以及入口文档有哪些',
  '      node scripts/check-refs.ts coverage [--json]               各仓库 Java 覆盖、缺失仓库、未覆盖最多的包',
  '      node scripts/check-refs.ts explore <关键词> [--limit N] [--json]   按小节搜，默认 10 条',
].join('\n');

const DEFAULT_LIMIT = 10;
/** coverage 每个仓库列出多少个未覆盖最多的包。 */
const PACKAGE_LIMIT = 10;

interface QueryArgs {
  readonly json: boolean;
  readonly limit: number;
  /** 去掉选项后剩下的参数，第一项是子命令名。 */
  readonly positional: readonly string[];
}

/**
 * 子命令的参数：--json、--limit N，其余按位置参数收下。
 * --limit 缺值或不是正整数时回到默认的 10，不报错：条数只是量的问题，不值得为此打断。
 */
function parseQueryArgs(args: readonly string[]): QueryArgs {
  let json = false;
  let limit = DEFAULT_LIMIT;
  const positional: string[] = [];
  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index] ?? '';
    if (arg === '--json') json = true;
    else if (arg === '--limit') {
      const value = args[index + 1];
      if (value !== undefined && /^\d+$/.test(value) && Number(value) > 0) limit = Number(value);
      // 值不合法也把它吃掉，不然会被当成关键词。
      index += 1;
    } else if (arg !== '--strict') positional.push(arg);
  }
  return { json, limit, positional };
}

/** 分发子命令。没有子命令就是全量核对；认不出的子命令打印用法，退出码 2。 */
async function runCommand(repoRoot: string, parsed: QueryArgs, strict: boolean): Promise<number> {
  const [command, ...params] = parsed.positional;
  // 子命令后面第一个位置参数：文件、目标或关键词。
  const target = params[0];
  switch (command) {
    case undefined:
      return checkAll(repoRoot, strict);
    case 'headings':
      if (target === undefined) {
        console.error('用法：node scripts/check-refs.ts headings <md 文件>');
        return 2;
      }
      return printHeadings(target);
    case 'outline':
      return withTarget(target, (file) => printOutline(repoRoot, file));
    case 'section':
      return withTarget(target, (id) => printSection(repoRoot, id));
    case 'find':
      return withTarget(target, (path) => findRefs(repoRoot, path, parsed.json));
    case 'unused':
      return printUnused(repoRoot, parsed.json);
    case 'coverage':
      return printCoverage(repoRoot, parsed.json);
    case 'explore':
      // 关键词带空格时没加引号会被拆成几个参数，合回去再搜。
      return withTarget(target, () =>
        exploreDocs(repoRoot, params.join(' '), parsed.limit, parsed.json),
      );
    default:
      return usageError();
  }
}

/** 需要一个目标参数的子命令共用：缺了就打印用法，退出码 2。 */
function withTarget(target: string | undefined, run: (target: string) => number): number {
  return target === undefined ? usageError() : run(target);
}

function usageError(): number {
  console.error(USAGE);
  return 2;
}

function printJson(value: unknown): number {
  console.log(JSON.stringify(value, null, 2));
  return 0;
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

/** 命令行给的路径按当前目录找文件；输出的路径换成相对仓库根，带 . 或 .. 的写法不会留在 路径#锚点 里。 */
function loadDoc(repoRoot: string, fileArg: string) {
  const abs = resolve(process.cwd(), fileArg);
  const text = readFileSync(abs, 'utf8');
  return { rel: repoRelOf(repoRoot, abs), text, sections: sectionsOf(text) };
}

function printOutline(repoRoot: string, fileArg: string): number {
  const doc = loadDoc(repoRoot, fileArg);
  for (const section of doc.sections)
    console.log(
      `${'  '.repeat(section.level - 1)}${section.title}  (${doc.rel}#${section.anchor})`,
    );
  return 0;
}

function printSection(repoRoot: string, target: string): number {
  const hash = target.indexOf('#');
  const pathPart = hash === -1 ? '' : target.slice(0, hash);
  const anchor = hash === -1 ? '' : target.slice(hash + 1);
  if (pathPart.length === 0 || anchor.length === 0) return usageError();
  const doc = loadDoc(repoRoot, pathPart);
  // 与核对接受的写法相同：归一化后的锚点，或者标题原文。
  const section = doc.sections.find(
    (item) => item.anchor === anchor || item.title === decode(anchor),
  );
  if (section === undefined) {
    console.error(`找不到标题锚点：${target}`);
    console.error(`用 node scripts/check-refs.ts outline ${pathPart} 列出这份文档的小节。`);
    return 2;
  }
  console.log(sectionText(doc.text, section));
  return 0;
}

function findRefs(repoRoot: string, target: string, json: boolean): number {
  const hash = target.indexOf('#');
  const pathPart = hash === -1 ? target : target.slice(0, hash);
  const fragment = hash === -1 ? '' : target.slice(hash + 1);
  // 这是站在仓库层面的查询，不以 / 开头的路径也按仓库根算，和链接里「相对所在文件」的写法不同。
  const repoRel = resolveRepoPath('', pathPart);
  const refs =
    repoRel === undefined
      ? []
      : buildIndex(repoRoot).refs.filter(
          (ref) =>
            ref.repoRel === repoRel &&
            (fragment.length === 0 || anchorMatches(ref.anchor, fragment)),
        );
  const targetExists = repoRel !== undefined && existsSync(join(repoRoot, repoRel));
  if (json) return printJson({ target, targetExists, refs });
  for (const ref of refs) {
    const anchor = ref.anchor === undefined ? '' : `#${ref.anchor}`;
    console.log(`${ref.sourceRel}:${ref.line}:${ref.col}  ${ref.repoRel}${anchor}`);
  }
  if (refs.length === 0) console.log(`没有引用 ${target} 的位置。`);
  // 目标在工作区里没有不算错（没下载上游仓库的机器上很常见），但要在末尾说一声：路径写错时查不到引用，
  // 看起来和没人引用一样。
  if (!targetExists) console.log(`提示：工作区里没有 ${target}。`);
  return 0;
}

/** find 的片段按项匹配：引用写 #ready,actInteract 时，find X#ready 也能找到它。 */
function anchorMatches(anchor: string | undefined, fragment: string): boolean {
  return anchor !== undefined && (anchor === fragment || splitItems(anchor).includes(fragment));
}

function printUnused(repoRoot: string, json: boolean): number {
  const index = buildIndex(repoRoot);
  const unused = unusedDocs(index);
  if (json) return printJson({ docs: index.docs.size, entries: ENTRY_DOCS, unused });
  for (const rel of unused) console.log(rel);
  console.log(
    `共 ${index.docs.size} 份文档，${unused.length} 份没被引用。入口文档没有入链也不算：${ENTRY_DOCS.join('、')}`,
  );
  return 0;
}

function printCoverage(repoRoot: string, json: boolean): number {
  const knownRepos = [...loadLock(repoRoot).keys()].sort();
  const coverage = aggregateCoverage(buildIndex(repoRoot), listJavaFiles(repoRoot), knownRepos);
  if (json) return printJson(coverage);
  for (const repo of coverage.repos) {
    console.log(`${repo.repoKey}  ${repo.covered}/${repo.total}`);
    for (const pkg of repo.uncoveredPackages.slice(0, PACKAGE_LIMIT))
      console.log(`  ${pkg.rel}  ${pkg.files}`);
    const hidden = repo.uncoveredPackages.length - PACKAGE_LIMIT;
    if (hidden > 0) console.log(`  ……另有 ${hidden} 个包没列出`);
  }
  console.log(`缺失仓库：${coverage.missing.length === 0 ? '无' : coverage.missing.join('、')}`);
  return 0;
}

function exploreDocs(repoRoot: string, query: string, limit: number, json: boolean): number {
  const hits = exploreSections(buildIndex(repoRoot), query, limit);
  if (json) return printJson(hits);
  for (const hit of hits)
    console.log(
      `${hit.rel}:${hit.line}  ${hit.rel}#${hit.anchor}  ${hit.score}  ${hit.snippet}`.trimEnd(),
    );
  if (hits.length === 0) console.log(`没有命中「${query}」的小节。`);
  return 0;
}

async function checkAll(repoRoot: string, strict: boolean): Promise<number> {
  const ctx: Ctx = {
    repoRoot,
    strict,
    lock: loadLock(repoRoot),
    issues: [],
    missingRepos: new Set(),
    mdCache: new Map(),
    sourceCache: new Map(),
    symbols: new Map(),
    indexes: new Map(),
    indexErrors: [],
    gitCache: new Map(),
    reportedGit: new Set(),
    hashCache: new Map(),
    hashProblems: new Set(),
    hashChecked: false,
    docs: 0,
    sources: 0,
    links: 0,
    external: 0,
  };
  await prepareSymbols(ctx);
  try {
    for (const file of listMarkdown(repoRoot)) checkMarkdown(ctx, file);
    for (const file of listSource(repoRoot)) checkSource(ctx, file);
  } finally {
    for (const index of ctx.indexes.values()) {
      try {
        index.close();
      } catch {
        // 关闭失败不影响核对结果。
      }
    }
  }
  printReport(ctx);
  if (ctx.issues.length + ctx.indexErrors.length > 0) return 1;
  return strict && ctx.missingRepos.size > 0 ? 1 : 0;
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
  const target = cleanLinkTarget(rawTarget);
  ctx.links += 1;
  if (EXTERNAL.test(target)) {
    ctx.external += 1;
    return;
  }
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
  const repoRel = resolveRepoPath(repoRelOf(ctx.repoRoot, where.fileAbs), decode(pathPart));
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

/** 解释 pd.ignore 下的相对路径。仓库根（filePath 为空）也算目标：只做钉住检查，不接受片段。 */
function pinTargetOf(ctx: Ctx, repoRel: string): PinTarget | undefined {
  const segments = repoRel.split('/');
  if (segments[0] !== 'pd.ignore') return undefined;
  const insideOriginal = segments[1] === 'original';
  const repoName = insideOriginal ? (segments[2] ?? '') : (segments[1] ?? '');
  const filePath = segments.slice(insideOriginal ? 3 : 2).join('/');
  if (repoName.length === 0) return undefined;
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
  if (repoRel === 'pd.ignore' || repoRel === 'pd.ignore/original') {
    checkLocalDirectory(ctx, where, repoRel, fragment);
    return;
  }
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
  if (state.kind === 'missing') {
    ctx.missingRepos.add(pin.repoKey);
    return;
  }
  if (state.kind === 'error') {
    ctx.indexErrors.push(`${pin.repoKey}：读取 git 状态失败：${state.message}`);
    return;
  }
  const type =
    pin.filePath.length === 0 ? 'tree' : gitType(pin.repoPath, entry.commit, pin.filePath);
  if (type === 'tree' || type === 'commit') {
    // 目录只检查存在，不要求提交状态；目录不能带片段。
    requireNoFragment(ctx, where, repoRel, fragment);
    return;
  }
  checkPinState(ctx, where, pin, entry.commit, state);
  if (type === null) {
    reportMissingPath(ctx, where, pin, entry.commit);
    return;
  }
  const content = gitShow(pin.repoPath, entry.commit, pin.filePath);
  if (content === null) {
    reportMissingPath(ctx, where, pin, entry.commit);
    return;
  }
  const skipSymbols = checkJavaHash(ctx, where, pin, entry.commit, fragment);
  checkContent(
    ctx,
    where,
    content,
    { rel: pin.filePath, symbolsRel: repoRel, skipSymbols },
    fragment,
  );
}

/** 文件目标才核对 HEAD 与工作区；对不上时最多每个仓库报一次。 */
function checkPinState(
  ctx: Ctx,
  where: Where,
  pin: PinTarget,
  commit: string,
  state: Extract<PinnedState, { kind: 'ok' }>,
): void {
  if (state.head !== commit && !ctx.reportedGit.has(`head:${pin.repoKey}`)) {
    fail(ctx, where, `${pin.repoKey} 的 HEAD 是 ${state.head}，清单里钉的是 ${commit}`);
    ctx.reportedGit.add(`head:${pin.repoKey}`);
  }
  if (state.dirtyTracked && !ctx.reportedGit.has(`dirty:${pin.repoKey}`)) {
    fail(ctx, where, `${pin.repoKey} 有未提交的已跟踪文件改动`);
    ctx.reportedGit.add(`dirty:${pin.repoKey}`);
  }
}

function requireNoFragment(ctx: Ctx, where: Where, rel: string, fragment: string): void {
  if (fragment.trim().length > 0) fail(ctx, where, `目录不能带片段：${rel}`);
}

function checkLocalDirectory(ctx: Ctx, where: Where, rel: string, fragment: string): void {
  const abs = join(ctx.repoRoot, rel);
  if (!existsSync(abs) || !statSync(abs).isDirectory()) {
    fail(ctx, where, `目录不存在：${rel}`);
    return;
  }
  requireNoFragment(ctx, where, rel, fragment);
}

function reportMissingPath(ctx: Ctx, where: Where, pin: PinTarget, commit: string): void {
  fail(ctx, where, `在 ${pin.repoKey} 的 ${commit} 里找不到 ${pin.filePath}`);
}

/** 只对带符号项的 Java 引用比对内容哈希；返回是否跳过符号核对。 */
function checkJavaHash(
  ctx: Ctx,
  where: Where,
  pin: PinTarget,
  commit: string,
  fragment: string,
): boolean {
  if (kindOf(pin.filePath) !== 'java' || !hasSymbolItems(fragment)) return false;
  const state = javaHashState(ctx, pin, commit);
  if (state === 'ok') {
    ctx.hashChecked = true;
    return false;
  }
  reportHashProblem(ctx, where, pin, state);
  return state !== 'skip';
}

function reportHashProblem(ctx: Ctx, where: Where, pin: PinTarget, state: HashState): void {
  if (state === 'skip' || ctx.hashProblems.has(pin.key)) return;
  const root = indexLabel(ctx, pin.indexRoot);
  if (state === 'mismatch')
    fail(
      ctx,
      where,
      `索引与钉住提交不一致（${pin.repoKey} 的 ${pin.filePath}），先同步索引：${root} && pnpm exec codegraph sync`,
    );
  else
    fail(
      ctx,
      where,
      `无法核对 ${pin.repoKey} 的 ${pin.filePath}：索引没有记录内容哈希，先同步索引：${root} && pnpm exec codegraph sync`,
    );
  ctx.hashProblems.add(pin.key);
}

function collectJavaTargets(ctx: Ctx): Map<string, PinTarget[]> {
  const seen = new Set<string>();
  const byRoot = new Map<string, PinTarget[]>();
  const collect = (fileAbs: string, rawTarget: string): void => {
    const target = cleanLinkTarget(rawTarget);
    const hash = target.indexOf('#');
    const pathPart = hash === -1 ? target : target.slice(0, hash);
    if (pathPart.length === 0) return;
    // 只有带符号项的 Java 引用才需要索引；纯行号段的引用只按钉住提交的文本核对。
    if (!hasSymbolItems(hash === -1 ? '' : target.slice(hash + 1))) return;
    const repoRel = resolveRepoPath(repoRelOf(ctx.repoRoot, fileAbs), decode(pathPart));
    if (repoRel === undefined) return;
    if (!repoRel.startsWith('pd.ignore/') || !repoRel.endsWith('.java')) return;
    if (seen.has(repoRel)) return;
    const pin = pinTargetOf(ctx, repoRel);
    if (pin === undefined || pin.filePath.length === 0 || !existsSync(pin.repoPath)) return;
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
    try {
      const index = await openSymbolIndex(indexRoot);
      ctx.indexes.set(indexRoot, index);
      for (const target of targets) {
        const symbols = index.symbolsIn(target.codegraphRel);
        if (symbols !== undefined) ctx.symbols.set(target.key, symbols);
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      if (message === '没有 .codegraph 索引')
        ctx.indexErrors.push(
          `${indexLabel(ctx, indexRoot)}：没有 .codegraph 索引。先按 README「目录」一节建索引：cd ${indexLabel(ctx, indexRoot)} && pnpm exec codegraph init --yes --local-only`,
        );
      else ctx.indexErrors.push(`${indexLabel(ctx, indexRoot)}：${message}`);
    }
  }
}

function javaHashState(ctx: Ctx, pin: PinTarget, commit: string): HashState {
  const cacheKey = `${pin.repoKey}\0${pin.filePath}`;
  const cached = ctx.hashCache.get(cacheKey);
  if (cached !== undefined) return cached;
  const index = ctx.indexes.get(pin.indexRoot);
  let state: HashState;
  if (index === undefined) {
    state = 'skip';
  } else {
    const content = gitShow(pin.repoPath, commit, pin.filePath);
    const hash = index.contentHash(pin.codegraphRel);
    if (content === null || hash === undefined) state = 'unavailable';
    else state = hashContent(content) === hash ? 'ok' : 'mismatch';
  }
  ctx.hashCache.set(cacheKey, state);
  return state;
}

function hashContent(content: string): string {
  return createHash('sha256').update(content.replace(/\r\n/g, '\n'), 'utf8').digest('hex');
}

function indexLabel(ctx: Ctx, indexRoot: string): string {
  return repoRelOf(ctx.repoRoot, indexRoot);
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
  readonly skipSymbols?: boolean;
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
  for (const item of items)
    checkItem(ctx, where, item, parsed, target.skipSymbols === true && kind === 'java');
}

function checkItem(
  ctx: Ctx,
  where: Where,
  item: string,
  target: { readonly lineCount: number; readonly symbols: SymbolMap },
  skipSymbols: boolean,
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
  if (skipSymbols) return;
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
  if (rangeStart > rangeEnd) fail(ctx, where, `行号段不合法：${item}`);
  else if (!insideAnyRange(ranges, rangeStart, rangeEnd))
    fail(ctx, where, `行段不在符号 ${name} 内部：${item}`);
}

function insideAnyRange(ranges: readonly SymbolRange[], start: number, end: number): boolean {
  return ranges.some((range) => range.startLine <= start && end <= range.endLine);
}

function gitState(ctx: Ctx, repoPath: string): PinnedState {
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

/** 片段里有没有符号项（不是行的项）。纯行号段的 Java 引用不需要索引。 */
function hasSymbolItems(fragment: string): boolean {
  return splitItems(fragment).some((item) => item.length > 0 && LINE_ITEM.exec(item) === null);
}

function fail(ctx: Ctx, where: Where, message: string): void {
  ctx.issues.push({
    file: repoRelOf(ctx.repoRoot, where.fileAbs),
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
  const missingErrors = ctx.strict ? ctx.missingRepos.size : 0;
  console.log('');
  console.log(
    `检查了 ${ctx.docs} 份文档、${ctx.sources} 份源码，共 ${ctx.links} 条引用（跳过 ${ctx.external} 条外链）：${ctx.issues.length + ctx.indexErrors.length + missingErrors} 个错误，${ctx.missingRepos.size} 个警告。`,
  );
}
