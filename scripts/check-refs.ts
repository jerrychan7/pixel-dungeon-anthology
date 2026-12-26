// 引用核对：按 docs/conventions/references.md 检查 md 文档与 TS 注释里的 Markdown 链接。
// 查询子命令用同一套解析回答「谁引用了它」「哪份文档没人引用」「上游 Java 被引用了多少」。
// 子命令的入口与参数解析改写自 stardew.edit 的 md-graph，输出格式按本仓库的约定。
// 用法：node scripts/check-refs.ts [--strict]                     全量核对
//       node scripts/check-refs.ts check <文件…>                   只核对给定的几个文件，报告格式和全量核对相同
//       node scripts/check-refs.ts headings <md 文件>              列出标题与锚点
//       node scripts/check-refs.ts outline <md 文件>               小节树：缩进 = level-1 个两空格，行尾 (路径#锚点)
//       node scripts/check-refs.ts section <md 文件[#锚点]|#L起[-L止]>   打印该节文本或这一段行
//       node scripts/check-refs.ts find <路径[#片段]> [--json]     引用该目标的所有位置（md 与 TS 注释）
//       node scripts/check-refs.ts unused [--json]                 没被引用的文档，以及入口文档有哪些
//       node scripts/check-refs.ts coverage [仓库 | --variant <id> | --all] [--scope <范围>] [--json]  统计对应变体的调研文档指到的 Java 文件和成员
//       node scripts/check-refs.ts explore <关键词> [--limit N] [--json]   按小节搜，默认 10 条
// 查询结果不落文件。非 --json 时每行一条，位置写成 文件:行:列，文档的小节写成 路径#锚点。
import { existsSync, readFileSync, realpathSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { headingProblems, indexProblems, type DocProblem } from './lib/refs/doc-checks.ts';
import {
  headNote,
  indexOpenFailureRemedy,
  IndexNotBuiltError,
  indexUnopenableNote,
  noIndexSentence,
  recreateIndexRemedy,
  staleIndexRemedy,
} from './lib/refs/index-problems.ts';
import {
  openSymbolIndex,
  type SymbolIndex,
  type SymbolMap,
  type SymbolRange,
} from './lib/refs/codegraph.ts';
import { hasSymbolItems, lineItem, splitItems, symbolItem } from './lib/refs/items.ts';
import { analyzeMarkdown, cleanLinkTarget, type MdInfo } from './lib/refs/markdown.ts';
import { analyzeTs } from './lib/refs/ts-comments.ts';
import {
  matchesContentHash,
  indexPathOf,
  locateRepo,
  type GitObject,
  gitObject,
  gitObjects,
  loadLock,
  ORIGINAL_DIR,
  pinnedState,
  repoRootOf,
  splitUpstreamPath,
  UPSTREAM_DIR,
  type PinnedState,
} from './lib/refs/lock.ts';
import { repoRelOf, resolveExistingPath } from './lib/refs/paths.ts';
import { parseQueryArgs, QUERY_COMMANDS, runQuery, USAGE } from './lib/refs/query-cli.ts';
import { resolveLinkTarget, scanSource, type SourceScan } from './lib/refs/links.ts';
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
  /** 引用到的上游文件，按仓库键分组：第一次查一个仓库时，用一个 git 进程把这些路径一起查完。 */
  readonly pinnedPaths: Map<string, Set<string>>;
  /** 查过的钉住提交里的对象：仓库键 → 仓库里的路径 → 对象。 */
  readonly pinnedObjects: Map<string, Map<string, GitObject>>;
  /** 读过的本仓库文件，键是绝对路径。 */
  readonly localTexts: Map<string, string>;
  /** 文件内容对应的行数和标题锚点。同一份文件常被引用几百次，只算一次。 */
  readonly lineCounts: Map<string, number>;
  readonly anchorsByText: Map<string, Set<string>>;
  readonly hashCache: Map<string, HashState>;
  readonly hashProblems: Set<string>;
  /** 按变体匹配到目标时的警告；不影响退出码。 */
  readonly variantWarnings: Issue[];
  hashChecked: boolean;
  docs: number;
  sources: number;
  links: number;
  external: number;
}

/** 一份要核对的文档，已经读出来并解析过。 */
interface MarkdownFile {
  readonly fileAbs: string;
  readonly text: string;
  readonly info: MdInfo;
}

/** 一份要核对的源码，已经读出来并解析过。 */
interface SourceCode {
  readonly fileAbs: string;
  readonly text: string;
  readonly scan: SourceScan;
}

/** 索引与钉住提交的内容是否一致。skip 表示索引打不开，已经按根记过错误。 */
type HashState = 'ok' | 'mismatch' | 'unavailable' | 'skip';

/** 分发子命令。没有子命令就是全量核对；认不出的子命令打印用法，退出码 2。 */
async function runCommand(repoRoot: string, args: readonly string[]): Promise<number> {
  // pnpm run refs -- headings 会把 `--` 原样传过来，先去掉。
  const strict = args.includes('--strict');
  const [command, ...rest] = args.filter((arg) => arg !== '--strict');
  if (command === undefined) return checkAll(repoRoot, strict);
  if (strict) {
    console.error('--strict 只用于全量核对，不能和查询命令一起用。');
    return 2;
  }
  if (command === 'check') return checkFiles(repoRoot, rest);
  if (QUERY_COMMANDS.has(command)) return runQuery(repoRoot, command, rest);
  return usageError();
}

function usageError(): number {
  console.error(USAGE);
  return 2;
}

async function main(): Promise<number> {
  // pnpm run refs -- headings 会把 `--` 原样传过来，先去掉。
  const args = process.argv.slice(2);
  let index = 0;
  while (args[index] === '--') index += 1;
  return runCommand(repoRootOf(process.cwd()), args.slice(index));
}

try {
  process.exitCode = await main();
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 2;
}

async function checkAll(repoRoot: string, strict: boolean): Promise<number> {
  const markdown = listMarkdown(repoRoot);
  return runCheck(repoRoot, strict, markdown, markdown, listSource(repoRoot));
}

/**
 * 只核对给定的几个文件。路径按当前目录算，只收全量核对会检查的文件。
 * 有一个文件找不到或不在检查范围里就什么都不核对，退出码 1，免得漏看了那一个还以为都核对过了。
 */
async function checkFiles(repoRoot: string, args: readonly string[]): Promise<number> {
  const parsed = parseQueryArgs('check', args);
  if (!parsed.ok) {
    console.error(parsed.message);
    return 2;
  }
  if (parsed.positional.length === 0) return usageError();
  const markdown = listMarkdown(repoRoot);
  const source = listSource(repoRoot);
  // 扫描按真实路径收文件，这里也按真实路径比，给的是符号链接时照样对得上。
  const inScope = new Set([...markdown, ...source].map((file) => realpathSync(file)));
  const wanted = new Set<string>();
  let rejected = false;
  for (const arg of parsed.positional) {
    const abs = resolve(process.cwd(), arg);
    if (!existsSync(abs)) {
      console.error(`文件不存在：${arg}`);
      rejected = true;
      continue;
    }
    const real = realpathSync(abs);
    if (inScope.has(real)) wanted.add(real);
    else {
      console.error(
        `不在检查范围里：${arg}。只核对 docs/ 下和仓库根级的 .md、src/ 下的 .ts 与 .tsx。`,
      );
      rejected = true;
    }
  }
  if (rejected) return 1;
  const isWanted = (file: string): boolean => wanted.has(realpathSync(file));
  return runCheck(repoRoot, false, markdown, markdown.filter(isWanted), source.filter(isWanted));
}

/** 核对 markdownFiles 和 sourceFiles 并打印报告。allMarkdown 是仓库里的全部文档，核对 docs/README.md 的索引表要用。 */
async function runCheck(
  repoRoot: string,
  strict: boolean,
  allMarkdown: readonly string[],
  markdownFiles: readonly string[],
  sourceFiles: readonly string[],
): Promise<number> {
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
    pinnedPaths: new Map(),
    pinnedObjects: new Map(),
    localTexts: new Map(),
    lineCounts: new Map(),
    anchorsByText: new Map(),
    hashCache: new Map(),
    hashProblems: new Set(),
    variantWarnings: [],
    hashChecked: false,
    docs: 0,
    sources: 0,
    links: 0,
    external: 0,
  };
  // 每个文件只读一次、只解析一次：先收集要用哪些索引、要查哪些上游文件，再逐条核对，两步用的是同一份内容。
  const markdown = markdownFiles.map((fileAbs): MarkdownFile => {
    const text = readFileSync(fileAbs, 'utf8');
    return { fileAbs, text, info: analyzeMarkdown(text) };
  });
  const sources = sourceFiles.map((fileAbs): SourceCode => {
    const text = readFileSync(fileAbs, 'utf8');
    return { fileAbs, text, scan: scanSource(fileAbs, text) };
  });
  await prepareSymbols(ctx, markdown, sources);
  try {
    for (const file of markdown) checkMarkdown(ctx, file);
    const readme = join(repoRoot, 'docs', 'README.md');
    if (markdownFiles === allMarkdown || markdownFiles.includes(readme))
      checkDocIndex(ctx, allMarkdown);
    for (const file of sources) checkSource(ctx, file);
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

function checkMarkdown(ctx: Ctx, { fileAbs, text, info }: MarkdownFile): void {
  ctx.mdCache.set(fileAbs, info.acceptedAnchors);
  ctx.docs += 1;
  const rawLines = text.split(/\r\n|\r|\n/);
  if (repoRelOf(ctx.repoRoot, fileAbs).startsWith('docs/'))
    reportProblems(ctx, fileAbs, rawLines, headingProblems(info));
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

function checkDocIndex(ctx: Ctx, markdown: readonly string[]): void {
  const readme = join(ctx.repoRoot, 'docs', 'README.md');
  if (!existsSync(readme)) return;
  const text = readFileSync(readme, 'utf8');
  const rawLines = text.split(/\r\n|\r|\n/);
  const docsFiles = markdown
    .map((file) => repoRelOf(ctx.repoRoot, file))
    .filter((rel) => rel.startsWith('docs/') && rel !== 'docs/README.md')
    .sort();
  reportProblems(ctx, readme, rawLines, indexProblems(text, docsFiles));
}

function reportProblems(
  ctx: Ctx,
  fileAbs: string,
  rawLines: readonly string[],
  problems: readonly DocProblem[],
): void {
  for (const problem of problems)
    fail(
      ctx,
      {
        fileAbs,
        line: problem.line,
        col: problem.col,
        source: rawLines[problem.line - 1] ?? '',
      },
      problem.message,
    );
}

function checkSource(ctx: Ctx, { fileAbs, text, scan }: SourceCode): void {
  ctx.sources += 1;
  if (scan.diagnostics > 0) {
    fail(ctx, { fileAbs, line: 1, col: 1, source: '' }, '源码解析失败，跳过该文件的引用核对');
    return;
  }
  const rawLines = text.split(/\r\n|\r|\n/);
  for (const link of scan.links) {
    checkTarget(
      ctx,
      { fileAbs, line: link.line, col: link.col, source: rawLines[link.line - 1] ?? '' },
      link.target,
    );
  }
}

function checkTarget(ctx: Ctx, where: Where, rawTarget: string): void {
  const target = cleanLinkTarget(rawTarget);
  ctx.links += 1;
  if (target.length === 0) {
    fail(ctx, where, '链接目标是空的');
    return;
  }
  const resolved = resolveLinkTarget(repoRelOf(ctx.repoRoot, where.fileAbs), target);
  if (resolved.external) {
    ctx.external += 1;
    return;
  }
  const fragment = resolved.anchor ?? '';
  if (target.startsWith('#')) {
    if (!where.fileAbs.endsWith('.md')) {
      fail(ctx, where, '纯锚点只能用在 Markdown 文档里');
      return;
    }
    checkAnchorInFile(ctx, where, fragment);
    return;
  }
  if (resolved.repoRel === undefined) {
    fail(ctx, where, `路径越出仓库：${target}`);
    return;
  }
  if (resolved.repoRel.split('/')[0] === UPSTREAM_DIR)
    checkPinned(ctx, where, resolved.repoRel, fragment);
  else checkLocal(ctx, where, resolved.repoRel, fragment);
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

/**
 * 解释 pd.ignore 下的相对路径：仓库键、仓库里的文件路径，以及这个仓库的目录和索引在哪（后两样由 lock.ts 的 locateRepo 定）。
 * 仓库根（filePath 为空）也算目标：只做钉住检查，不接受片段。
 */
function pinTargetOf(ctx: Ctx, repoRel: string): PinTarget | undefined {
  const split = splitUpstreamPath(repoRel);
  if (split === null) return undefined;
  const location = locateRepo(ctx.repoRoot, split.repoKey);
  return {
    key: repoRel,
    repoKey: split.repoKey,
    repoPath: location.repoPath,
    filePath: split.filePath,
    indexRoot: location.indexRoot,
    codegraphRel: indexPathOf(location, split.filePath),
  };
}

function checkPinned(ctx: Ctx, where: Where, repoRel: string, fragment: string): void {
  if (repoRel === UPSTREAM_DIR || repoRel === `${UPSTREAM_DIR}/${ORIGINAL_DIR}`) {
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
  const { type, content } =
    pin.filePath.length === 0
      ? { type: 'tree', content: null }
      : pinnedObject(ctx, pin, entry.commit);
  if (type === 'tree' || type === 'commit') {
    // 目录只检查存在，不要求提交状态；目录不能带片段。
    requireNoFragment(ctx, where, repoRel, fragment);
    return;
  }
  if (content === null) {
    checkPinState(ctx, where, pin, entry.commit, state);
    reportMissingPath(ctx, where, pin, entry.commit);
    return;
  }
  // 先核对索引，再核对 HEAD：索引不是按钉住的提交建的、工作区又不在钉住的提交上时，索引那一句的末尾已经写了
  // 工作区现在在哪个提交，HEAD 这一句就不再另打一行（同一个仓库只说一次）。
  const skipSymbols = checkJavaHash(ctx, where, pin, entry.commit, fragment);
  checkPinState(ctx, where, pin, entry.commit, state);
  checkContent(
    ctx,
    where,
    content,
    { rel: pin.filePath, symbolsRel: repoRel, skipSymbols },
    fragment,
  );
}

/** 钉住提交里这个目标是什么、内容是什么。第一次查一个仓库时，把这次核对引用到的该仓库的文件一起查完。 */
function pinnedObject(ctx: Ctx, pin: PinTarget, commit: string): GitObject {
  let objects = ctx.pinnedObjects.get(pin.repoKey);
  if (objects === undefined) {
    objects = gitObjects(pin.repoPath, commit, [...(ctx.pinnedPaths.get(pin.repoKey) ?? [])]);
    ctx.pinnedObjects.set(pin.repoKey, objects);
  }
  let object = objects.get(pin.filePath);
  if (object === undefined) {
    object = gitObject(pin.repoPath, commit, pin.filePath);
    objects.set(pin.filePath, object);
  }
  return object;
}

/** 文件目标才核对 HEAD 与工作区；对不上时最多每个仓库报一次（索引那一句已经带过工作区现在的提交时，HEAD 不再另报）。 */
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
  const found = resolveExistingPath(ctx.repoRoot, rel);
  if (found === null || !statSync(join(ctx.repoRoot, found.repoRel)).isDirectory()) {
    fail(ctx, where, `目录不存在：${rel}${parenHint(rel)}`);
    return;
  }
  if (found.variant) warnVariant(ctx, where, found.repoRel);
  requireNoFragment(ctx, where, rel, fragment);
}

/** 路径里有括号时只加一句提示，不改判：括号在链接里要按 URL 编码写。 */
function parenHint(repoRel: string): string {
  return /[()]/.test(repoRel) ? '。路径里的括号要写成 %28 和 %29' : '';
}

/** 按变体匹配到目标只给警告，不算错误：写法与磁盘不一致，但目标找得到。 */
function warnVariant(ctx: Ctx, where: Where, actual: string): void {
  ctx.variantWarnings.push({
    file: repoRelOf(ctx.repoRoot, where.fileAbs),
    line: where.line,
    col: where.col,
    message: `文件名里的引号或空格写法与引用不一致，按变体匹配到了「${actual}」`,
    source: where.source,
  });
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
  // 原因句和做法句与 pnpm run refs -- coverage、porting status 的互查是同一段文字（lib/refs/index-problems.ts）：
  // 原因只说哪些文件对不上（工作区不在钉住的提交上时末尾多半句），做法只说怎么做。
  const indexDir = indexLabel(ctx, pin.indexRoot);
  const commit = ctx.lock.get(pin.repoKey)?.commit ?? '';
  if (state === 'mismatch') {
    // 工作区的 HEAD：checkPinned 已经读过这个仓库的 git 状态（gitState 有缓存），这里不另起 git 进程。
    const pinned = gitState(ctx, pin.repoPath);
    const head = pinned.kind === 'ok' ? pinned.head : null;
    if (head !== null && head !== commit) ctx.reportedGit.add(`head:${pin.repoKey}`);
    fail(
      ctx,
      where,
      `索引与钉住提交不一致：${pin.repoKey} 的 ${pin.filePath} 索引里记的内容与钉住提交 ${commit} 里的不一致${headNote(head, commit)}。${staleIndexRemedy({ repoKey: pin.repoKey, commit, head, indexDir })}`,
    );
  } else
    fail(
      ctx,
      where,
      `无法核对 ${pin.repoKey} 的 ${pin.filePath}：索引没有记录内容哈希，没法核对它是不是按钉住的提交建的。${recreateIndexRemedy(indexDir)}`,
    );
  ctx.hashProblems.add(pin.key);
}

/** 目标是上游仓库里的文件或目录时，记进 ctx.pinnedPaths。 */
function addPinnedPath(ctx: Ctx, repoRel: string | undefined): void {
  const upstream = splitUpstreamPath(repoRel ?? '');
  if (upstream === null || upstream.filePath.length === 0) return;
  const paths = ctx.pinnedPaths.get(upstream.repoKey) ?? new Set();
  paths.add(upstream.filePath);
  ctx.pinnedPaths.set(upstream.repoKey, paths);
}

/** 按索引目录分组列出要查符号的 Java 文件；顺带把引用到的上游文件都记进 ctx.pinnedPaths。 */
function collectTargets(
  ctx: Ctx,
  markdown: readonly MarkdownFile[],
  sources: readonly SourceCode[],
): Map<string, PinTarget[]> {
  const seen = new Set<string>();
  const byRoot = new Map<string, PinTarget[]>();
  const collect = (fileAbs: string, rawTarget: string): void => {
    const resolved = resolveLinkTarget(repoRelOf(ctx.repoRoot, fileAbs), rawTarget);
    if (resolved.external) return;
    addPinnedPath(ctx, resolved.repoRel);
    // 只有带符号项的 Java 引用才需要索引；纯行号段的引用只按钉住提交的文本核对。
    if (!hasSymbolItems(resolved.anchor ?? '')) return;
    const repoRel = resolved.repoRel;
    if (repoRel === undefined) return;
    if (!repoRel.startsWith('pd.ignore/') || !repoRel.endsWith('.java')) return;
    if (seen.has(repoRel)) return;
    const pin = pinTargetOf(ctx, repoRel);
    // 这里只看上游仓库的检出目录在不在，不看仓库里的文件（文件按钉住提交核对，不读工作区）。
    if (
      pin === undefined ||
      pin.filePath.length === 0 ||
      resolveExistingPath(ctx.repoRoot, `pd.ignore/${pin.repoKey}`) === null
    )
      return;
    seen.add(repoRel);
    const list = byRoot.get(pin.indexRoot) ?? [];
    list.push(pin);
    byRoot.set(pin.indexRoot, list);
  };
  for (const file of markdown)
    for (const link of file.info.links) collect(file.fileAbs, link.target);
  for (const file of sources)
    for (const link of file.scan.links) collect(file.fileAbs, link.target);
  return byRoot;
}

async function prepareSymbols(
  ctx: Ctx,
  markdown: readonly MarkdownFile[],
  sources: readonly SourceCode[],
): Promise<void> {
  const byRoot = collectTargets(ctx, markdown, sources);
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
      const label = indexLabel(ctx, indexRoot);
      // 原因和做法与 pnpm run refs -- coverage 报同样情况时是同一段文字（lib/refs/index-problems.ts），
      // 按索引目录现在的样子分：.codegraph 目录不在、或者里面没有 codegraph.db 的，建索引就够；库文件在却打不开的，要删掉重建。
      const remedy = indexOpenFailureRemedy(indexRoot, label);
      if (error instanceof IndexNotBuiltError)
        // .codegraph 目录在、里面没有建好的索引：原因是 index-problems.ts 里那句，不转述 codegraph 的「下没有 .codegraph 索引」。
        // 索引目录写成相对仓库根的路径（index-problems.ts 的那句里带的是绝对路径），和别的错误行一样。
        ctx.indexErrors.push(`${noIndexSentence(label)}。${remedy}`);
      else ctx.indexErrors.push(`${label}：${message}${indexUnopenableNote(indexRoot)}。${remedy}`);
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
    const { content } = pinnedObject(ctx, pin, commit);
    const hash = index.contentHash(pin.codegraphRel);
    if (content === null || hash === undefined) state = 'unavailable';
    else state = matchesContentHash(content, hash) ? 'ok' : 'mismatch';
  }
  ctx.hashCache.set(cacheKey, state);
  return state;
}

function indexLabel(ctx: Ctx, indexRoot: string): string {
  return repoRelOf(ctx.repoRoot, indexRoot);
}

function checkLocal(ctx: Ctx, where: Where, repoRel: string, fragment: string): void {
  const found = resolveExistingPath(ctx.repoRoot, repoRel);
  if (found === null) {
    fail(ctx, where, `目标不存在：${repoRel}${parenHint(repoRel)}`);
    return;
  }
  if (found.variant) warnVariant(ctx, where, found.repoRel);
  const abs = join(ctx.repoRoot, found.repoRel);
  if (statSync(abs).isDirectory()) {
    if (fragment.trim().length > 0) fail(ctx, where, `目录不能带片段：${repoRel}`);
    return;
  }
  checkContent(ctx, where, localText(ctx, abs), { rel: found.repoRel }, fragment);
}

function localText(ctx: Ctx, abs: string): string {
  const cached = ctx.localTexts.get(abs);
  if (cached !== undefined) return cached;
  const text = readFileSync(abs, 'utf8');
  ctx.localTexts.set(abs, text);
  return text;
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
  const kind = kindOf(targetRel);
  if (fragment.trim().length === 0) return;
  if (kind === 'md') {
    const anchors = ctx.mdCache.get(join(ctx.repoRoot, targetRel)) ?? anchorsOf(ctx, content);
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
  // 只有片段里有符号项才需要索引；纯行号段按内容核对行号。
  const symbols =
    kind === 'java'
      ? javaSymbolsOf(ctx, where, target, fragment)
      : declarationsOf(ctx, targetRel, content);
  if (symbols === undefined) return;
  const parsed = { lineCount: lineCountOf(ctx, content), symbols };
  for (const item of items)
    checkItem(ctx, where, item, parsed, target.skipSymbols === true && kind === 'java');
}

/**
 * Java 目标的符号表，取自 CodeGraph 索引。索引里没有这个文件时：片段里只有行号段就给一张空表，
 * 行号照样按内容核对；片段里有符号项才报错并返回 undefined。pd.ignore/ 之外的 .java 没有索引，也是这条规则。
 */
function javaSymbolsOf(
  ctx: Ctx,
  where: Where,
  target: ContentTarget,
  fragment: string,
): SymbolMap | undefined {
  const symbolsRel = target.symbolsRel ?? target.rel;
  const symbols = ctx.symbols.get(symbolsRel);
  if (symbols !== undefined) return symbols;
  if (!hasSymbolItems(fragment)) return new Map();
  fail(ctx, where, `Java 符号要靠 CodeGraph 索引核对，索引里没有 ${symbolsRel}`);
  return undefined;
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
  const line = lineItem(item);
  if (line !== null) {
    const [start, end] = line;
    if (start < 1 || end < start) fail(ctx, where, `行号段不合法：${item}`);
    else if (end > target.lineCount)
      fail(ctx, where, `行号超出文件（共 ${target.lineCount} 行）：${item}`);
    return;
  }
  if (skipSymbols) return;
  const symbol = symbolItem(item);
  if (symbol === null) {
    fail(ctx, where, `片段项格式不对：${item}`);
    return;
  }
  const ranges = target.symbols.get(symbol.name);
  if (ranges === undefined) {
    fail(ctx, where, `找不到符号：${symbol.name}`);
    return;
  }
  if (symbol.range === null) return;
  const [rangeStart, rangeEnd] = symbol.range;
  if (rangeStart > rangeEnd) fail(ctx, where, `行号段不合法：${item}`);
  else if (!insideAnyRange(ranges, rangeStart, rangeEnd))
    fail(ctx, where, `行段不在符号 ${symbol.name} 内部：${item}`);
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

function anchorsOf(ctx: Ctx, content: string): Set<string> {
  const cached = ctx.anchorsByText.get(content);
  if (cached !== undefined) return cached;
  const anchors = analyzeMarkdown(content).acceptedAnchors;
  ctx.anchorsByText.set(content, anchors);
  return anchors;
}

function lineCountOf(ctx: Ctx, content: string): number {
  const cached = ctx.lineCounts.get(content);
  if (cached !== undefined) return cached;
  const count = countLines(content);
  ctx.lineCounts.set(content, count);
  return count;
}

function countLines(content: string): number {
  if (content.length === 0) return 0;
  const lines = content.split(/\r\n|\r|\n/);
  if ((lines[lines.length - 1] ?? '') === '') lines.pop();
  return lines.length;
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
  for (const warning of ctx.variantWarnings)
    console.log(
      `${warning.file}:${warning.line}:${warning.col}  警告：${warning.message}  ← ${warning.source}`,
    );
  for (const error of ctx.indexErrors) console.log(`错误：${error}`);
  const missingErrors = ctx.strict ? ctx.missingRepos.size : 0;
  const warnings = ctx.missingRepos.size + ctx.variantWarnings.length;
  console.log('');
  console.log(
    `检查了 ${ctx.docs} 份文档、${ctx.sources} 份源码，共 ${ctx.links} 条引用（跳过 ${ctx.external} 条外链）：${ctx.issues.length + ctx.indexErrors.length + missingErrors} 个错误，${warnings} 个警告。`,
  );
}
