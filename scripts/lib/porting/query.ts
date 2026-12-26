// 查询子命令：show、find、pending。读 ledger.json 与 coverage.json 时在 load.ts 里核对形状。
// 参数解析在这里，分派在 scripts/porting.ts。打印都经过 io 传进来的函数：--json 时 stdout 上只有 JSON，其余的文字都到 stderr。
import { loadCoverage, loadLedger } from './load.ts';
import { noFiles, portingSelection, scopedLedger, variantFlag, type Game } from './selection.ts';
import { ATTRIBUTE_NAMES, isAttributeItem } from '../refs/kinds.ts';
import {
  itemDepth,
  itemLabel,
  itemText,
  lineRange,
  attributeCount,
  shortCommit,
} from './report.ts';
import type { CoverageFile, Ledger, LedgerItem, LedgerJavaFile, LedgerRepo } from './types.ts';
import { USAGE } from './usage.ts';

export const QUERY_COMMANDS: ReadonlySet<string> = new Set(['show', 'find', 'pending']);

const DEFAULT_LIMIT = 50;

type PendingStatus = '未开始' | '已移植';

/** 查询命令的输出通道。repoRoot 是个函数：参数错了就不去跑 git。 */
export interface QueryIo {
  readonly repoRoot: () => string;
  readonly out: (text: string) => void;
  readonly err: (text: string) => void;
}

/** 解析好的选项。limit 是最多列几条；repo 与 pkg 没给就是 undefined。 */
interface QueryOptions {
  readonly games: readonly Game[];
  readonly scope?: string;
  readonly json: boolean;
  readonly limit: number;
  readonly repo: string | undefined;
  readonly pkg: string | undefined;
  readonly status: PendingStatus;
}

/** 参数拆开以后的样子：位置参数、不带值的开关（--json）、带值的选项。 */
interface Tokens {
  readonly positional: readonly string[];
  readonly json: boolean;
  readonly values: ReadonlyMap<string, string>;
}

/** 每条命令认哪些带值的选项。--json 是不带值的开关，三条查询命令都认。 */
const VALUE_OPTIONS: Readonly<Record<string, readonly string[]>> = {
  show: [],
  find: ['limit'],
  pending: ['limit', 'repo', 'pkg', 'status'],
};

function querySelection(command: string, args: readonly string[]) {
  // 先按原顺序检查值。否则抽出 --variant espd 后，--limit 可能误吞后面的位置参数。
  for (const [index, arg] of args.entries()) {
    if (
      arg.startsWith('--') &&
      VALUE_OPTIONS[command]?.includes(arg.slice(2)) === true &&
      args[index + 1]?.startsWith('--') === true
    )
      throw new Error(`${arg} 后面要跟一个值。`);
  }
  return portingSelection(args);
}

export function runQuery(command: string, args: readonly string[], io: QueryIo): number {
  let selection;
  try {
    selection = querySelection(command, args);
  } catch (error) {
    return usageError(error instanceof Error ? error.message : String(error), io);
  }
  const tokens = tokenize(selection.rest);
  if (typeof tokens === 'string') return usageError(tokens, io);
  const options = optionsOf(command, tokens, selection);
  if (typeof options === 'string') return usageError(options, io);
  const target = tokens.positional[0];
  const one = tokens.positional.length === 1 && target !== undefined;
  switch (command) {
    case 'show':
      return one
        ? runShow(io, options, target)
        : usageError(
            'show 要跟一个 Java 文件的路径，如 porting show src/com/watabou/pixeldungeon/actors/hero/Hero.java。',
            io,
          );
    case 'find':
      return one
        ? runFind(io, options, target)
        : usageError('find 要跟一个名字，如 porting find ready。', io);
    case 'pending':
      return tokens.positional.length === 0
        ? runPending(io, options)
        : usageError('pending 不带位置参数：仓库用 --repo，目录用 --pkg。', io);
    default:
      return usageError(`不认识的子命令：${command}。`, io);
  }
}

// ---- 参数 ----

/** 拆参数：--name value 与 --name=value 都认。带值的选项先原样收下，值在不在、命令认不认留给 optionsOf 判断。 */
function tokenize(args: readonly string[]): Tokens | string {
  const positional: string[] = [];
  const values = new Map<string, string>();
  let json = false;
  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index] ?? '';
    if (!arg.startsWith('--')) {
      if (arg.startsWith('-')) return `不认识的选项：${arg}。`;
      positional.push(arg);
      continue;
    }
    const eq = arg.indexOf('=');
    const name = arg.slice(2, eq === -1 ? undefined : eq);
    if (name === '') return `不认识的选项：${arg}。`;
    if (name === 'json') {
      if (eq !== -1) return '--json 不带值。';
      json = true;
      continue;
    }
    // 后面没有值时先记成空串：这个选项命令认不认要先报，再说它缺值。
    const value = eq === -1 ? args[index + 1] : arg.slice(eq + 1);
    if (eq === -1) index += 1;
    values.set(name, value ?? '');
  }
  return { positional, json, values };
}

function optionsOf(
  command: string,
  tokens: Tokens,
  selection: Pick<QueryOptions, 'games' | 'scope'>,
): QueryOptions | string {
  const allowed = VALUE_OPTIONS[command] ?? [];
  for (const [name, value] of tokens.values) {
    if (!allowed.includes(name)) return `${command} 不支持 --${name}。`;
    if (value === '') return `--${name} 后面要跟一个值。`;
  }
  const limit = tokens.values.get('limit');
  if (limit !== undefined && !/^[1-9]\d*$/.test(limit))
    return `--limit 要一个正整数，现在是「${limit}」。`;
  const raw = tokens.values.get('status');
  if (raw !== undefined && !isPendingStatus(raw))
    return `--status 只接受「未开始」或「已移植」，现在是「${raw}」。已验证和排除的条目不算待办。`;
  const status: PendingStatus = raw !== undefined && isPendingStatus(raw) ? raw : '未开始';
  return {
    games: selection.games,
    scope: selection.scope,
    json: tokens.json,
    limit: limit === undefined ? DEFAULT_LIMIT : Number(limit),
    repo: tokens.values.get('repo'),
    pkg: tokens.values.get('pkg'),
    status,
  };
}

function isPendingStatus(value: string): value is PendingStatus {
  return value === '未开始' || value === '已移植';
}

function usageError(message: string, io: QueryIo): number {
  io.err(message);
  io.err(USAGE.join('\n'));
  return 2;
}

/** 读不了数据：把原因逐条打到 stderr，退出码是 1。 */
function dataErrors(errors: readonly string[], io: QueryIo): number {
  for (const error of errors) io.err(`错误：${error}`);
  return 1;
}

/** 每个变体先核对自己的整份清单和进度，再合并所选范围。不能让别的变体或范围外的条目冒充过期数据。 */
function queryData(io: QueryIo, options: QueryOptions, pending = false) {
  const root = io.repoRoot();
  const errors: string[] = [];
  const repos: LedgerRepo[] = [];
  const items: CoverageFile['items'][number][] = [];
  for (const game of options.games) {
    const issues: string[] = [];
    const coverage = pending ? loadCoverage(root, issues, game) : null;
    const full = loadLedger(root, issues, game);
    errors.push(...issues);
    if (full === null) continue;
    if (coverage !== null) {
      const stale = staleReason(coverage, full);
      if (stale !== null) {
        io.err(
          `${stale}coverage.json 不是按现在这份清单算的，重新跑 pnpm run porting status${variantFlag(game)}。`,
        );
        return null;
      }
      items.push(...coverage.items);
    }
    repos.push(...scopedLedger(full, options.scope).repos);
  }
  if (errors.length > 0) {
    dataErrors(errors, io);
    return null;
  }
  if (repos.length === 0) {
    io.err(noFiles(options.scope));
    return null;
  }
  return { ledger: { repos }, items };
}

/** 列不全的时候在 stderr 上说一声，不打乱 stdout。 */
function noteTruncated(total: number, shown: number, io: QueryIo): void {
  if (total > shown) io.err(`还有 ${total - shown} 条没有列出，要列更多用 --limit。`);
}

// ---- show ----

type Located =
  | { readonly kind: 'one'; readonly repo: LedgerRepo; readonly file: LedgerJavaFile }
  | { readonly kind: 'ambiguous'; readonly candidates: readonly string[] }
  | { readonly kind: 'none' };

function runShow(io: QueryIo, options: QueryOptions, target: string): number {
  const data = queryData(io, options);
  if (data === null) return 1;
  const found = locateFile(data.ledger, target);
  if (found.kind === 'none') {
    io.err(
      `清单里没有这个文件：${target}。路径是文件在上游仓库里的路径，如 src/com/watabou/pixeldungeon/actors/hero/Hero.java；不记得写法先用 find 按名字找。`,
    );
    return 1;
  }
  if (found.kind === 'ambiguous') {
    io.err('不止一个仓库里有这个路径，在前面写上仓库键（<仓库键>:<路径>）再试：');
    for (const candidate of found.candidates) io.err(`  ${candidate}`);
    return 1;
  }
  if (options.json) {
    // 原样输出清单里这个文件的对象：它就是 JSON.parse 读进来的那个，没有经过会丢字段的重建，多出来的字段也在。
    io.out(JSON.stringify(found.file, null, 2));
    return 0;
  }
  for (const line of showLines(found.repo, found.file)) io.out(line);
  return 0;
}

/** 在清单里找一个文件：指定了仓库键就只看那个仓库，否则每个仓库里找，重名时把候选都列出来。 */
function locateFile(ledger: Ledger, target: string): Located {
  const { repo: key, file } = splitTarget(ledger, target);
  const hits = ledger.repos
    .filter((repo) => key === undefined || repo.repo === key)
    .flatMap((repo) =>
      repo.java.filter((entry) => entry.file === file).map((entry) => ({ repo, file: entry })),
    );
  const only = hits[0];
  if (hits.length === 1 && only !== undefined) return { kind: 'one', ...only };
  if (hits.length > 1)
    return {
      kind: 'ambiguous',
      candidates: hits.map((hit) => `${hit.repo.repo}:${hit.file.file}`),
    };
  return { kind: 'none' };
}

/**
 * 路径的三种写法：<仓库键>:<路径>；文档里链接的写法（/pd.ignore/<仓库键>/<路径>，开头的斜杠和 pd.ignore/ 可以省）；
 * 只有路径本身，这时每个仓库里都找。
 */
function splitTarget(
  ledger: Ledger,
  target: string,
): { readonly repo: string | undefined; readonly file: string } {
  const keys = ledger.repos.map((repo) => repo.repo);
  const keyed = keys.find((candidate) => target.startsWith(`${candidate}:`));
  if (keyed !== undefined) return { repo: keyed, file: target.slice(keyed.length + 1) };
  const bare = target.replace(/^(\.\/|\/)/, '').replace(/^pd\.ignore\//, '');
  const linked = keys.find((candidate) => bare.startsWith(`${candidate}/`));
  if (linked !== undefined) return { repo: linked, file: bare.slice(linked.length + 1) };
  return { repo: undefined, file: bare };
}

function showLines(repo: LedgerRepo, file: LedgerJavaFile): string[] {
  const counts = [
    `行数 ${file.lines}`,
    `类型 ${file.types}、方法 ${file.methods}、属性 ${attributeCount(file)}`,
    `字段 ${file.fields}、常量 ${file.constants}、枚举常量 ${file.enumMembers}`,
    `匿名类 ${file.anonymousClasses}、匿名方法 ${file.anonymousMethods}`,
  ];
  // 方法带上参数列表：重载的方法名字一样，靠参数列表和行号段区分。字段、常量、枚举常量与所属类型差一级缩进。
  const line = (item: LedgerItem): string =>
    `${'  '.repeat(itemDepth(item))}${item.kind === 'method' && !item.constructor ? `${itemLabel(item)} \`${item.signature}\`` : itemText(item)}`;
  const body = file.parsed ? file.items.map(line) : ['索引里有这个文件，但一个条目都解析不出来。'];
  return [
    `${repo.repo}（提交 ${shortCommit(repo.commit)}）`,
    `${file.file}：${counts.join('；')}。`,
    ...body,
  ];
}

// ---- find ----

/** 找到的一个条目，连同它在哪个仓库的哪个文件里。 */
interface Hit {
  readonly repo: string;
  readonly file: string;
  readonly item: LedgerItem;
}

function runFind(io: QueryIo, options: QueryOptions, name: string): number {
  const data = queryData(io, options);
  if (data === null) return 1;
  const { ledger } = data;
  const exact = search(ledger, (item) => item.name === name);
  const hits = exact.length > 0 ? exact : search(ledger, (item) => item.name.includes(name));
  if (hits.length === 0) {
    io.err(
      `清单里没有名字是或包含「${name}」的条目。名字区分大小写；方法、字段、常量、枚举常量只写自己的名字，不带所属的类型。`,
    );
    return 1;
  }
  const shown = hits.slice(0, options.limit);
  if (options.json) {
    io.out(
      JSON.stringify(
        { exact: exact.length > 0, total: hits.length, items: shown.map(findJson) },
        null,
        2,
      ),
    );
  } else {
    if (exact.length === 0) io.out(`没有精确匹配，下面是包含 ${name} 的条目`);
    for (const hit of shown) io.out(findLine(hit));
  }
  noteTruncated(hits.length, shown.length, io);
  return 0;
}

function search(ledger: Ledger, match: (item: LedgerItem) => boolean): Hit[] {
  const hits: Hit[] = [];
  for (const repo of ledger.repos)
    for (const file of repo.java)
      for (const item of file.items)
        if (match(item)) hits.push({ repo: repo.repo, file: file.file, item });
  return hits;
}

/** find --json 里的一项。 */
function findJson(hit: Hit): Record<string, unknown> {
  const { item } = hit;
  return {
    id: item.id,
    repo: hit.repo,
    file: hit.file,
    kind: item.kind,
    name: item.name,
    owner: item.owner,
    startLine: item.startLine,
    endLine: item.endLine,
  };
}

/** 终端上的一行。属性的种类写成中文（字段、常量、枚举常量），与 show 一致；类型和方法照抄条目的种类。 */
function findLine(hit: Hit): string {
  const { item } = hit;
  return [
    hit.repo,
    hit.file,
    isAttributeItem(item) ? ATTRIBUTE_NAMES[item.kind] : item.kind,
    item.name,
    item.owner ?? '-',
    lineRange(item.startLine, item.endLine),
  ].join('  ');
}

// ---- pending ----

/** pending 的一行：清单里一个条目的位置，加上它在 coverage.json 里的状态。 */
interface Placed {
  readonly repo: string;
  readonly file: string;
  readonly item: LedgerItem;
}

interface Row extends Placed {
  readonly id: string;
  readonly status: PendingStatus;
}

type Scope =
  | { readonly ok: true; readonly repos: readonly LedgerRepo[] }
  | { readonly ok: false; readonly message: string };

function runPending(io: QueryIo, options: QueryOptions): number {
  const data = queryData(io, options, true);
  if (data === null) return 1;
  const { ledger } = data;
  const scope = scopeOf(ledger, options.repo);
  if (!scope.ok) {
    io.err(scope.message);
    return 1;
  }
  if (options.pkg !== undefined && !hasPrefix(scope.repos, options.pkg)) {
    io.err(
      `清单里没有以「${options.pkg}」开头的 Java 文件路径。路径从仓库根写起，如 src/com/watabou/pixeldungeon。`,
    );
    return 1;
  }
  const rows = pendingRows(data.items, scope.repos, options);
  const shown = rows.slice(0, options.limit);
  if (options.json)
    io.out(JSON.stringify({ total: rows.length, items: shown.map(pendingJson) }, null, 2));
  else {
    if (rows.length === 0) io.out('没有符合条件的条目');
    for (const row of shown) io.out(pendingLine(row));
  }
  noteTruncated(rows.length, shown.length, io);
  return 0;
}

function scopeOf(ledger: Ledger, repoKey: string | undefined): Scope {
  const repos = ledger.repos.filter((repo) => repoKey === undefined || repo.repo === repoKey);
  if (repos.length === 0)
    return {
      ok: false,
      message: `没有这个仓库：${repoKey}。清单里有：${ledger.repos.map((repo) => repo.repo).join('、')}。`,
    };
  return { ok: true, repos };
}

function indexOf(repos: readonly LedgerRepo[]): Map<string, Placed> {
  const index = new Map<string, Placed>();
  for (const repo of repos)
    for (const file of repo.java)
      for (const item of file.items) index.set(item.id, { repo: repo.repo, file: file.file, item });
  return index;
}

/**
 * 覆盖率必须按现在这份清单算的：每个仓库的提交一样，两边的条目一一对应。
 * 不是的话返回原因，是的话返回 null。
 */
function staleReason(coverage: CoverageFile, ledger: Ledger): string | null {
  const listed = new Map(coverage.repos.map((entry) => [entry.repo, entry.commit]));
  const moved = ledger.repos.find((repo) => listed.get(repo.repo) !== repo.commit);
  if (moved !== undefined) return `coverage.json 里 ${moved.repo} 的提交和清单不一样。`;
  const known = new Set(
    ledger.repos.flatMap((repo) => repo.java.flatMap((file) => file.items.map((item) => item.id))),
  );
  const orphan = coverage.items.find((entry) => !known.has(entry.id));
  if (orphan !== undefined) return `coverage.json 里有清单里没有的条目：${orphan.id}。`;
  // 清单里有、覆盖率里没有的条目在待办里列不出来，所以缺了也要报。
  const covered = new Set(coverage.items.map((entry) => entry.id));
  const missing = [...known].find((id) => !covered.has(id));
  return missing === undefined ? null : `coverage.json 里没有清单里的条目：${missing}。`;
}

/** 清单里有没有以这个字符串开头的 Java 文件路径。 */
function hasPrefix(repos: readonly LedgerRepo[], pkg: string): boolean {
  return repos.some((repo) => repo.java.some((file) => file.file.startsWith(pkg)));
}

/** 按状态、仓库、路径前缀挑出来的条目，顺序和 coverage.json 里一样。 */
function pendingRows(
  items: CoverageFile['items'],
  repos: readonly LedgerRepo[],
  options: QueryOptions,
): Row[] {
  const index = indexOf(repos);
  return items.flatMap((entry): Row[] => {
    const placed = index.get(entry.id);
    if (entry.status !== options.status || placed === undefined) return [];
    // 「已移植」列的是还没写测试的，只有可测试的方法要写。
    if (options.status === '已移植' && entry.testable !== true) return [];
    return options.pkg !== undefined && !placed.file.startsWith(options.pkg)
      ? []
      : [{ ...placed, id: entry.id, status: entry.status }];
  });
}

/** pending --json 里的一项。 */
function pendingJson(row: Row): Record<string, unknown> {
  return { id: row.id, repo: row.repo, file: row.file, name: row.item.name, status: row.status };
}

function pendingLine(row: Row): string {
  return [row.repo, row.file, itemLabel(row.item), row.status].join('  ');
}
