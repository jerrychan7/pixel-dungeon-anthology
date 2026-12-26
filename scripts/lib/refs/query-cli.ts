// 查询命令：find / unused / coverage / explore / outline / section，以及它们的选项解析与输出。coverage 的算法在 coverage.ts。
// 查询和核对用同一套解析（markdown.ts、scan.ts、links.ts），答案只来自核对认可的那些引用。
// 查询结果不落文件；非 --json 时每行一条。
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { loadLock, splitUpstreamPath, UPSTREAM_DIR } from './lock.ts';
import { analyzeMarkdown, anchorList, decode } from './markdown.ts';
import { itemsMatch, lineItem } from './items.ts';
import {
  aggregateCoverage,
  type Coverage,
  type CoverageRepo,
  listJavaTrees,
  researchIndex,
  researchVariants,
  type MemberCoverage,
  type MissingRepo,
  type MissingMember,
  type UncoveredPackage,
} from './coverage.ts';
import { ATTRIBUTE_NAMES, isTypeKind } from './kinds.ts';
import { repoRelOf, resolveExistingPath, resolveRepoPath } from './paths.ts';
import {
  buildIndex,
  ENTRY_DOCS,
  exploreSections,
  sectionText,
  sectionsOf,
  unusedDocs,
} from './query.ts';
import { excludeFile, loadExcludes } from '../porting/exclude.ts';
import type { ExcludeEntry } from '../porting/types.ts';
import { parseSelection, reposOf, type Selection, type VariantId } from '../variants.ts';

export const USAGE = [
  '用法：node scripts/check-refs.ts [--strict]                     全量核对',
  '      node scripts/check-refs.ts check <文件…>                   只核对给定的几个文件，报告格式和全量核对相同',
  '      node scripts/check-refs.ts headings <md 文件>              列出标题与锚点',
  '      node scripts/check-refs.ts outline <md 文件>               小节树：缩进 = level-1 个两空格，行尾 (路径#锚点)',
  '      node scripts/check-refs.ts section <md 文件[#锚点]|#L起[-L止]>   打印该节（含子节）或这一段行',
  '      node scripts/check-refs.ts find <路径[#片段]> [--json]     引用该目标的所有位置（md 与 TS 注释）',
  '      node scripts/check-refs.ts unused [--json]                 没被引用的文档，以及入口文档有哪些',
  '      node scripts/check-refs.ts coverage [仓库 | --variant <id> | --all] [--scope <范围>] [--json]  统计对应变体的调研文档指到的 Java 文件和成员',
  '      coverage 默认汇总所有仓库；指定仓库、变体或范围时列出明细。--scope 按完整路径段匹配，如 actors/hero、actors.hero、Hero.java。',
  '      node scripts/check-refs.ts explore <关键词> [--limit N] [--json]   按小节搜，默认 10 条',
  '说明：find 的路径按仓库根算；check、outline、section 的路径按当前目录算；--json 用于 find、unused、coverage、explore；--limit 只用于 explore。',
].join('\n');

export const QUERY_COMMANDS: ReadonlySet<string> = new Set([
  'headings',
  'outline',
  'section',
  'find',
  'unused',
  'coverage',
  'explore',
]);

const DEFAULT_LIMIT = 10;
/** coverage 每个仓库列出多少个未覆盖最多的包。 */
const PACKAGE_LIMIT = 10;

const JSON_COMMANDS: ReadonlySet<string> = new Set(['find', 'unused', 'coverage', 'explore']);
const LIMIT_COMMANDS: ReadonlySet<string> = new Set(['explore']);

export interface QueryOptions {
  readonly json: boolean;
  readonly limit: number;
  readonly selection?: Selection;
}

export type QueryParse =
  | { readonly ok: true; readonly options: QueryOptions; readonly positional: readonly string[] }
  | { readonly ok: false; readonly message: string };

/** 只有 coverage 可以按仓库、变体和范围查询。 */
export function parseQueryArgs(command: string, args: readonly string[]): QueryParse {
  if (command !== 'coverage') return parseCommonArgs(command, args);
  try {
    const { rest, ...selection } = parseSelection(args);
    const parsed = parseCommonArgs(command, rest);
    if (!parsed.ok) return parsed;
    if (rest.filter((arg) => arg === '--json').length > 1)
      return { ok: false, message: '--json 只能写一次。' };
    const [repo] = parsed.positional;
    if (repo !== undefined) {
      if (repo.startsWith('-')) return { ok: false, message: `不认识的选项：${repo}` };
      if (repo.trim() === '') return { ok: false, message: '仓库名不能为空。' };
      if (selection.variant !== undefined || selection.all)
        return { ok: false, message: '仓库名不能和 --variant 或 --all 一起用。' };
    }
    return { ...parsed, options: { ...parsed.options, selection } };
  } catch (error) {
    return { ok: false, message: error instanceof Error ? error.message : String(error) };
  }
}

/** 子命令的选项：--json、--limit N 或 --limit=N。用在不支持它的子命令上时报错，不静默忽略。 */
function parseCommonArgs(command: string, args: readonly string[]): QueryParse {
  let json = false;
  let limit = DEFAULT_LIMIT;
  const positional: string[] = [];
  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index] ?? '';
    if (arg === '--json') {
      if (!JSON_COMMANDS.has(command)) return { ok: false, message: `${command} 不支持 --json。` };
      json = true;
    } else if (arg === '--limit' || arg.startsWith('--limit=')) {
      if (!LIMIT_COMMANDS.has(command))
        return { ok: false, message: `${command} 不支持 --limit。` };
      const value = arg === '--limit' ? args[index + 1] : arg.slice('--limit='.length);
      if (value === undefined || !/^\d+$/.test(value) || Number(value) < 1)
        return { ok: false, message: '--limit 需要一个正整数。' };
      limit = Number(value);
      if (arg === '--limit') index += 1;
    } else if (arg.startsWith('--')) {
      return { ok: false, message: `不认识的选项：${arg}` };
    } else {
      positional.push(arg);
    }
  }
  return { ok: true, options: { json, limit }, positional };
}

/** 执行查询子命令。参数不合法或目标找不到时返回非零退出码；查询通过时恒为 0。 */
export async function runQuery(
  repoRoot: string,
  command: string,
  args: readonly string[],
): Promise<number> {
  const parsed = parseQueryArgs(command, args);
  if (!parsed.ok) {
    console.error(parsed.message);
    return 2;
  }
  const [target, ...extra] = parsed.positional;
  if (command === 'headings') {
    if (target === undefined) return usageError();
    return printHeadings(target);
  }
  if (command === 'unused') return printUnused(repoRoot, parsed.options.json);
  if (command === 'coverage') {
    // coverage 的仓库名可以不给，所以不查「缺参数」；多出来的位置参数照样是用法不对。
    if (extra.length > 0) return tooManyArgs(command);
    return printCoverage(repoRoot, parsed.options.json, target, parsed.options.selection);
  }
  if (target === undefined) return usageError();
  if (extra.length > 0 && command !== 'explore') {
    return tooManyArgs(command);
  }
  switch (command) {
    case 'outline':
      return printOutline(repoRoot, target);
    case 'section':
      return printSection(repoRoot, target);
    case 'find':
      return findRefs(repoRoot, target, parsed.options.json);
    case 'explore':
      return exploreDocs(
        repoRoot,
        parsed.positional.join(' '),
        parsed.options.limit,
        parsed.options.json,
      );
    default:
      return usageError();
  }
}

function usageError(): number {
  console.error(USAGE);
  return 2;
}

function tooManyArgs(command: string): number {
  console.error(`${command} 只接受一个参数。`);
  return 2;
}

function printJson(value: unknown): number {
  console.log(JSON.stringify(value, null, 2));
  return 0;
}

/** 命令行给的路径按当前目录找，输出改用相对仓库根的路径。 */
function repoPathOf(repoRoot: string, fileArg: string): string | undefined {
  return repoRelOf(repoRoot, resolve(process.cwd(), fileArg));
}

function printHeadings(fileArg: string): number {
  const info = analyzeMarkdown(readFileSync(resolve(process.cwd(), fileArg), 'utf8'));
  const anchors = anchorList(info.headings);
  info.headings.forEach((heading, index) => {
    console.log(`${heading.level}  ${heading.text}  ->  ${anchors[index] ?? ''}`);
  });
  return 0;
}

/** 读文档；文件不存在时报一句能看懂的错，退出码按「没找到目标」算 1。 */
function readDocText(repoRoot: string, rel: string): string | undefined {
  try {
    return readFileSync(join(repoRoot, rel), 'utf8');
  } catch (error) {
    if (!(error instanceof Error) || !('code' in error)) throw error;
    console.error(`文件不存在：${rel}`);
    return undefined;
  }
}

function printOutline(repoRoot: string, fileArg: string): number {
  const rel = repoPathOf(repoRoot, fileArg);
  if (rel === undefined) {
    console.error(`路径越出仓库：${fileArg}`);
    return 2;
  }
  const text = readDocText(repoRoot, rel);
  if (text === undefined) return 1;
  for (const section of sectionsOf(text))
    console.log(`${'  '.repeat(section.level - 1)}${section.title}  (${rel}#${section.anchor})`);
  return 0;
}

function printSection(repoRoot: string, target: string): number {
  const hash = target.indexOf('#');
  const pathPart = hash === -1 ? target : target.slice(0, hash);
  const rawAnchor = hash === -1 ? '' : target.slice(hash + 1);
  if (pathPart.length === 0) return usageError();
  const rel = repoPathOf(repoRoot, pathPart);
  if (rel === undefined) {
    console.error(`路径越出仓库：${pathPart}`);
    return 2;
  }
  const text = readDocText(repoRoot, rel);
  if (text === undefined) return 1;
  if (rawAnchor.length === 0) {
    console.log(text);
    return 0;
  }
  const range = lineItem(rawAnchor);
  if (range !== null) return printLines(text, rel, range);
  const sections = sectionsOf(text);
  const section = sections.find(
    (item) =>
      item.anchor === rawAnchor || item.anchor === decode(rawAnchor) || item.title === rawAnchor,
  );
  if (section === undefined) {
    console.error(`找不到标题锚点：${target}`);
    console.error(`用 node scripts/check-refs.ts outline ${pathPart} 列出这份文档的小节。`);
    return 1;
  }
  console.log(sectionText(text, section));
  return 0;
}

function printLines(text: string, rel: string, range: readonly [number, number]): number {
  const lines = text.split(/\r\n|\r|\n/);
  const start = range[0];
  const end = Math.min(range[1], lines.length);
  if (start < 1 || start > lines.length) {
    console.error(`行号超出文件（共 ${lines.length} 行）：${rel}`);
    return 1;
  }
  console.log(lines.slice(start - 1, end).join('\n'));
  return 0;
}

function findRefs(repoRoot: string, target: string, json: boolean): number {
  const hash = target.indexOf('#');
  const pathPart = decode((hash === -1 ? target : target.slice(0, hash)).replace(/^\/+/, ''));
  const fragment = hash === -1 ? '' : target.slice(hash + 1);
  // 站在仓库层面的查询，不以 / 开头的路径也按仓库根算，和链接里「相对所在文件」的写法不同。
  const repoRel = pathPart.length === 0 ? undefined : resolveRepoPath('', pathPart);
  const refs =
    repoRel === undefined
      ? []
      : buildIndex(repoRoot).refs.filter(
          (ref) =>
            ref.repoRel === repoRel &&
            (fragment.length === 0 ||
              (ref.anchor !== undefined && itemsMatch(ref.anchor, fragment))),
        );
  // 工作区里按变体（弯直引号、空格写法）匹配到也算存在，与核对的判断一致。
  const targetExists = repoRel !== undefined && resolveExistingPath(repoRoot, repoRel) !== null;
  if (json) {
    printJson({ target, targetExists, refs });
    return refs.length === 0 ? 1 : 0;
  }
  for (const ref of refs) {
    const anchor = ref.anchor === undefined ? '' : `#${ref.anchor}`;
    console.log(`${ref.sourceRel}:${ref.line}:${ref.col}  ${ref.repoRel}${anchor}`);
  }
  if (refs.length === 0) {
    console.error(`没有引用 ${target} 的位置。`);
    if (repoRel === undefined) console.error('提示：路径越出了仓库。');
    else if (!targetExists) console.error(`提示：工作区里没有 ${target}。`);
    return 1;
  }
  if (!targetExists) console.error(`提示：工作区里没有 ${target}。`);
  return 0;
}

function printUnused(repoRoot: string, json: boolean): number {
  const index = buildIndex(repoRoot);
  const unused = unusedDocs(index, repoRoot, ENTRY_DOCS);
  if (json) return printJson({ docs: index.docs.size, entries: ENTRY_DOCS, unused });
  for (const rel of unused) console.log(rel);
  console.log(
    `共 ${index.docs.size} 份文档，${unused.length} 份没被引用。入口文档没有入链也不算：${ENTRY_DOCS.join('、')}`,
  );
  return 0;
}

/** 完整的 pd.ignore/ 路径已经指定仓库，连其他仓库的文件树也不用读。 */
function selectedRepos(
  repoKey?: string,
  variant?: VariantId,
  scope?: string,
): ReadonlySet<string> | undefined {
  const keys =
    repoKey === undefined ? (variant === undefined ? undefined : reposOf(variant)) : [repoKey];
  const path = splitUpstreamPath(scope ?? '');
  if (path !== null)
    return new Set(keys === undefined || keys.includes(path.repoKey) ? [path.repoKey] : []);
  return keys === undefined ? undefined : new Set(keys);
}

async function printCoverage(
  repoRoot: string,
  json: boolean,
  repoKey?: string,
  selection?: Selection,
): Promise<number> {
  const variant = selection?.variant;
  const scope = selection?.scope;
  const selected = selectedRepos(repoKey, variant, scope);
  const lock = loadLock(repoRoot);
  const trees = listJavaTrees(repoRoot, lock, selected, scope);
  if (repoKey !== undefined && trees.length === 0 && !lock.has(repoKey)) {
    console.error(`没有这个仓库：${repoKey}。清单里有：${[...lock.keys()].join('、')}`);
    return 1;
  }
  // 范围外的仓库既不读索引，也不能误报为缺失。目录存在但没匹配到范围，不是「没有 Java 文件」。
  const outside = new Set(
    trees
      .filter((tree) => scope !== undefined && tree.files.length === 0)
      .map((tree) => tree.repoKey),
  );
  const included = trees.filter((tree) => !outside.has(tree.repoKey));
  const selectedLock = new Map(
    [...lock].filter(([key]) => (selected === undefined || selected.has(key)) && !outside.has(key)),
  );
  const coverage = await aggregateCoverage(
    repoRoot,
    researchIndex(repoRoot, included),
    included,
    selectedLock,
    researchVariants(included).flatMap((id) => loadExclusions(repoRoot, id)),
  );
  if (json) printJson(coverage);
  if (selected !== undefined || scope !== undefined)
    return printSelectedCoverage(coverage, json, variant, scope);
  if (!json) printCoverageSummary(repoRoot, coverage);
  return 0;
}

function printSelectedCoverage(
  coverage: Coverage,
  json: boolean,
  variant?: VariantId,
  scope?: string,
): number {
  if (!json) for (const repo of coverage.repos) printRepoCoverage(repo);
  for (const missing of coverage.missing) reportMissing(missing);
  if (coverage.repos.length > 0) return 0;
  if (scope !== undefined) console.error(`--scope ${scope} 没有匹配到 Java 文件。`);
  else if (coverage.missing.length === 0) console.error(`没有找到变体 ${variant} 的仓库。`);
  return 1;
}

function printCoverageSummary(repoRoot: string, coverage: Coverage): void {
  // pd.ignore/ 都没有时一个仓库都没有，先说清该去准备什么；这不算错，退出码照常是 0。
  if (!existsSync(join(repoRoot, UPSTREAM_DIR)))
    console.log('没找到 pd.ignore/ 目录，按 README「目录」一节准备上游仓库。');
  for (const repo of coverage.repos) {
    console.log(`${repo.repoKey}  ${summaryOf(repo)}`);
    printPackages(repo.uncoveredPackages);
  }
  console.log(`缺失仓库：${missingText(coverage.missing)}`);
  // 成员数算不出来的仓库每个一行，只说对症的这一句。
  for (const repo of coverage.repos)
    if (repo.members.unavailable !== null)
      console.log(`${repo.repoKey}：成员数算不出来，${repo.members.remedy}。`);
  console.log('只统计 docs/research/<变体>/ 下指向对应仓库的引用；移植前要先补调研文档。');
}

/** 文件不存在时当作没有排除项。不能用一个变体的排除项替另一个变体免除调研。 */
function loadExclusions(repoRoot: string, variant: VariantId): readonly ExcludeEntry[] {
  if (!existsSync(join(repoRoot, excludeFile(variant)))) return [];
  const errors: string[] = [];
  const entries = loadExcludes(repoRoot, variant, errors);
  for (const error of errors) console.error(error);
  return entries;
}

/** 一个仓库下面没被引用的 Java 文件最多的几个包，再多只报个数。 */
function printPackages(packages: readonly UncoveredPackage[]): void {
  for (const pkg of packages.slice(0, PACKAGE_LIMIT)) console.log(`  ${pkg.rel}  ${pkg.files}`);
  const hidden = packages.length - PACKAGE_LIMIT;
  if (hidden > 0) console.log(`  ……另有 ${hidden} 个包没列出`);
}

/** 「缺失仓库」一行里列出的仓库：每个后面注明是目录不存在，还是没有可算的 Java 文件。 */
function missingText(missing: readonly MissingRepo[]): string {
  if (missing.length === 0) return '无';
  return missing
    .map(
      (repo) =>
        `${repo.repoKey}（${repo.reason === 'directory' ? '目录不存在' : '没有可算的 Java 文件'}）`,
    )
    .join('、');
}

/** 一个仓库的汇总：文件 已引用/总数，成员 已指到/总数。成员数算不出来时写明原因。 */
function summaryOf(repo: CoverageRepo): string {
  const files = repo.excludedFiles.length;
  const note = files > 0 ? `（另有 ${files} 个整份排除）` : '';
  return `文件 ${repo.covered}/${repo.total}${note}  ${memberCountText(repo.members)}`;
}

/** 成员数算不出来的原因和做法在 MemberCoverage 里绑在一起，所以两个分支里都直接取，不需要缺省值。 */
function memberCountText(members: MemberCoverage): string {
  const note = members.excluded > 0 ? `（另排除 ${members.excluded}）` : '';
  if (members.unavailable === null) return `成员 ${members.pointed}/${members.total}${note}`;
  return `成员 算不出来（${members.unavailable}）`;
}

function printRepoCoverage(repo: CoverageRepo): void {
  console.log(`${repo.repoKey}  ${summaryOf(repo)}`);
  for (const file of repo.uncovered) console.log(`pd.ignore/${repo.repoKey}/${file}`);
  for (const partial of repo.members.partial)
    console.log(
      `pd.ignore/${repo.repoKey}/${partial.file}  没指到 ${partial.missing.length} 个成员：${partial.missing.map(memberLabel).join('、')}`,
    );
  console.log(closingSentence(repo));
}

function reportMissing({ repoKey, reason }: MissingRepo): void {
  if (reason === 'directory') {
    console.error(`${repoKey} 的目录不存在。按 README「目录」一节准备它。`);
  } else console.error(`${repoKey} 的目录存在，但没有 Java 文件可算。`);
}

/** 给仓库名时的末句：没被引用的文件数，然后是被引用的文件里没被指到的成员数；成员数算不出来时换成该怎么做。 */
function closingSentence(repo: CoverageRepo): string {
  const head = `还有 ${repo.uncovered.length} 个文件没被调研文档引用；`;
  const tail = '（只统计 docs/research/<变体>/ 下指向对应仓库的引用）。';
  if (repo.members.total === null) return `${head}成员数算不出来，${repo.members.remedy}${tail}`;
  const missing = repo.members.partial.reduce((sum, partial) => sum + partial.missing.length, 0);
  return `${head}被引用的 ${repo.covered} 个文件里还有 ${missing} 个成员没被指到${tail}`;
}

/**
 * 一个没被指到的成员：种类的中文名、名字、行或行段，如「字段 x L20」「方法 scale L51–54」。
 * 类型写类声明的行段（注解行或声明行到左花括号那一行），如「类 PointF L23–24」；只有一行时只写一个行号。
 */
function memberLabel(member: MissingMember): string {
  return `${kindLabel(member)} ${member.name} ${rangeText(member)}`;
}

function kindLabel(member: MissingMember): string {
  if (member.kind === 'method') return member.constructor ? '构造器' : '方法';
  if (member.kind === 'class') return '类';
  if (member.kind === 'interface') return '接口';
  if (member.kind === 'enum') return '枚举';
  return ATTRIBUTE_NAMES[member.kind];
}

/** 行或行段。类型到左花括号那一行为止，读不到左花括号时只写起始行；别的成员是自己的起止行。 */
function rangeText(member: MissingMember): string {
  const end = isTypeKind(member.kind) ? member.declEndLine : member.endLine;
  if (end === null || end === member.startLine) return `L${member.startLine}`;
  return `L${member.startLine}–${end}`;
}

function exploreDocs(repoRoot: string, query: string, limit: number, json: boolean): number {
  const hits = exploreSections(buildIndex(repoRoot), query, limit);
  if (json) return printJson(hits);
  for (const hit of hits) {
    const anchor = hit.anchor.length === 0 ? '' : `#${hit.anchor}`;
    console.log(
      `${hit.rel}:${hit.line}  ${hit.rel}${anchor}  ${hit.score}  ${hit.snippet}`.trimEnd(),
    );
  }
  if (hits.length === 0) console.log(`没有命中「${query}」的小节。`);
  return 0;
}
