// 覆盖率：把头注释里的声明接到清单条目上，算出每个条目、每个类型、每个包和每个仓库的进度。
// 条目的状态看声明：有「覆盖」是已验证，只有「对应」是已移植，在排除清单里是排除，都没有是未开始。
// 类型的进度从它直接声明的方法、字段、常量、枚举常量推。
// 有测试的比例只数可测试的方法（有方法体的方法和构造器）。
import { isAttributeKind, isTypeItem, isTypeKind } from '../refs/kinds.ts';
import { itemTitle } from './label.ts';
import type {
  ClassCounts,
  ClassStatus,
  ClaimSource,
  Coverage,
  Counts,
  ExcludedItem,
  Issue,
  ItemCoverage,
  ItemStatus,
  Ledger,
  LedgerJavaFile,
  LedgerItem,
  LedgerRepo,
  PackageSummary,
  RepoSummary,
  Summary,
  TypeItem,
} from './types.ts';

/** 一条声明命中的一个条目。 */
export interface Hit {
  readonly id: string;
  readonly source: ClaimSource;
}

type Claims = ReadonlyMap<string, readonly ClaimSource[]>;
/** 计数时用的可写形状；算完以后当成只读的 Counts 交出去。 */
type Counters = { -readonly [K in keyof Counts]: Counts[K] };
type ClassCounters = { -readonly [K in keyof ClassCounts]: ClassCounts[K] };
type Excluded = ReadonlyMap<string, string>;
type Statuses = ReadonlyMap<string, ItemStatus>;

interface RepoWork {
  readonly repo: string;
  readonly commit: string;
  readonly claims: Claims;
  readonly statuses: Statuses;
  readonly excluded: Excluded;
  readonly conflicts: Issue[];
  readonly excludedItems: ExcludedItem[];
  readonly items: ItemCoverage[];
  readonly byPackage: Map<string, ItemCoverage[]>;
  readonly javaFiles: Map<string, number>;
}

/**
 * 声明全部当作已经接上清单的命中；找不到条目的引用、只有测试声明而没有源文件声明的条目不在这里，
 * 由调用它的地方另外报出来（这里留空数组）。
 */
export function computeCoverage(
  ledger: Ledger,
  hits: readonly Hit[],
  excluded: Excluded,
): Coverage {
  const claims = groupClaims(hits);
  const repos = ledger.repos.map((repo) => coverageOfRepo(repo, claims, excluded));
  const items = repos.flatMap((repo) => repo.items);
  return {
    summary: summaryOf(items),
    byRepo: repos.map(toRepoSummary),
    items,
    excluded: repos.flatMap((repo) => repo.excludedItems),
    unresolved: [],
    conflicts: repos.flatMap((repo) => repo.conflicts),
    testOnly: [],
    ignored: [],
    errors: [],
  };
}

function toRepoSummary(work: RepoWork): RepoSummary {
  // 返回类型标了 PackageSummary：这里多写、少写一个字段，typecheck 都会报出来。
  const packages = [...work.byPackage]
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([pkg, list]): PackageSummary => ({
      pkg,
      files: work.javaFiles.get(pkg) ?? 0,
      ...countsOf(list),
    }));
  return {
    ...summaryOf(work.items),
    repo: work.repo,
    commit: work.commit,
    packages,
  };
}

function groupClaims(hits: readonly Hit[]): Claims {
  const claims = new Map<string, ClaimSource[]>();
  for (const hit of hits) claims.set(hit.id, [...(claims.get(hit.id) ?? []), hit.source]);
  return claims;
}

function coverageOfRepo(repo: LedgerRepo, claims: Claims, excluded: Excluded): RepoWork {
  const work: RepoWork = {
    repo: repo.repo,
    commit: repo.commit,
    claims,
    statuses: statusMapOf(repo, claims, excluded),
    excluded,
    conflicts: [],
    excludedItems: [],
    items: [],
    byPackage: new Map(),
    javaFiles: new Map(),
  };
  for (const file of repo.java) {
    const fileItems = file.items.map((item) => coverageOfItem(work, item, file));
    const pkg = packageOf(file.file);
    work.byPackage.set(pkg, [...(work.byPackage.get(pkg) ?? []), ...fileItems]);
    work.javaFiles.set(pkg, (work.javaFiles.get(pkg) ?? 0) + 1);
    work.items.push(...fileItems);
  }
  return work;
}

function coverageOfItem(work: RepoWork, item: LedgerItem, file: LedgerJavaFile): ItemCoverage {
  const id = item.id;
  const sources = work.claims.get(id) ?? [];
  const status = work.statuses.get(id) ?? '未开始';
  // 种类记在条目上，汇总时方法和属性靠它分开数。类型另带类状态。
  const coverage: ItemCoverage = isTypeItem(item)
    ? { id, kind: item.kind, status, ...classProgressOf(item, file, work.statuses) }
    : item.kind === 'method'
      ? { id, kind: item.kind, status, testable: item.hasBody }
      : { id, kind: item.kind, status };
  if (status === '排除') {
    const reason = work.excluded.get(id) ?? '';
    work.excludedItems.push({ id, reason });
    for (const source of sources)
      work.conflicts.push({
        ...source,
        // 和「接不上」的报错一样，开头写明是哪个文件里的哪个条目。
        message: `${file.file} ${itemTitle(item)} 已经排除（${reason}），这里又声明了它`,
      });
    // 被排除的条目不带声明它的位置：那些位置已经记成冲突了。
    return coverage;
  }
  return withSources(coverage, sources);
}

function withSources(coverage: ItemCoverage, sources: readonly ClaimSource[]): ItemCoverage {
  return sources.length > 0 ? { ...coverage, sources } : coverage;
}

function statusMapOf(repo: LedgerRepo, claims: Claims, excluded: Excluded): Statuses {
  const statuses = new Map<string, ItemStatus>();
  for (const file of repo.java)
    for (const item of file.items) statuses.set(item.id, itemStatus(item.id, claims, excluded));
  return statuses;
}

function itemStatus(id: string, claims: Claims, excluded: Excluded): ItemStatus {
  if (excluded.has(id)) return '排除';
  const sources = claims.get(id) ?? [];
  if (sources.length === 0) return '未开始';
  return sources.some((source) => source.marker === '覆盖') ? '已验证' : '已移植';
}

/**
 * 类的状态从它直接声明的条目推：方法、字段、常量、枚举常量都算，一个都没开始是未开始，做了一部分是进行。
 * 全部移植了以后，可测试的方法都有测试是已验证，否则是完成；字段这些不要求测试，
 * 所以一个可测试的方法都没有时移植完就是已验证。嵌套类型是独立的条目，推这个类型的状态时不算它。
 * 一个方法和属性都没有的类型看自己的状态。
 */
function classProgressOf(
  type: TypeItem,
  file: LedgerJavaFile,
  statuses: Statuses,
): { classStatus: ClassStatus; classTestable: number; classTested: number } {
  const owner = ownerKey(type);
  const members = file.items.filter(
    (item) => !isTypeItem(item) && item.owner === owner && statuses.get(item.id) !== '排除',
  );
  const testable = members.filter((item) => item.kind === 'method' && item.hasBody);
  const tested = testable.filter((item) => statuses.get(item.id) === '已验证');
  const states = members.map((item) => statuses.get(item.id) ?? '未开始');
  const own = statuses.get(type.id) ?? '未开始';
  const finished = tested.length === testable.length ? '已验证' : '完成';
  const classStatus = ((): ClassStatus => {
    if (own === '排除') return '排除';
    if (states.length === 0) return own === '未开始' ? '未开始' : finished;
    const done = states.filter((state) => state !== '未开始').length;
    if (done === 0) return '未开始';
    return done < states.length ? '进行' : finished;
  })();
  return { classStatus, classTestable: testable.length, classTested: tested.length };
}

/** 方法和属性的 owner 是「外层类型.自己」，这里按同样的写法拼出类型的名字链。 */
function ownerKey(type: TypeItem): string {
  return type.owner === null ? type.name : `${type.owner}.${type.name}`;
}

/**
 * 汇总一批条目：数出各种状态各有多少，再算两个比例。移植比例的分母是全部条目，
 * 有测试比例的分母是可测试的方法，两个分母都不含排除的。
 */
export function summaryOf(items: readonly ItemCoverage[]): Summary {
  const counts = countsOf(items);
  const scope = counts.types + counts.methods + counts.attributes - counts.excluded;
  return {
    ...counts,
    classes: classCountsOf(items),
    portedRate: scope === 0 ? 0 : (counts.started + counts.verified) / scope,
    testedRate: counts.testable === 0 ? 0 : counts.tested / counts.testable,
  };
}

export function countsOf(items: readonly ItemCoverage[]): Counts {
  const counts: Counters = {
    types: 0,
    methods: 0,
    attributes: 0,
    started: 0,
    verified: 0,
    testable: 0,
    tested: 0,
    excluded: 0,
    untouched: 0,
  };
  for (const item of items) {
    // 按条目自己记的种类数：方法和属性都没有类状态，靠 classStatus 分不开它们。
    // 种类不认识时报错，不把它悄悄数成属性。
    if (isTypeKind(item.kind)) counts.types += 1;
    else if (item.kind === 'method') counts.methods += 1;
    else if (isAttributeKind(item.kind)) counts.attributes += 1;
    // 从文件读进来的条目都先过了 shape.ts 的种类核对（清单的条目和覆盖率的条目都核对），走不到这一句；
    // 留着是防止有人绕过核对直接调用这个函数。
    else throw new Error(`条目 ${item.id} 的种类不认识：${String(item.kind)}`);
    countStatus(counts, item.status);
    if (item.testable === true && item.status !== '排除') {
      counts.testable += 1;
      if (item.status === '已验证') counts.tested += 1;
    }
  }
  return counts;
}

function countStatus(counts: Counters, status: ItemStatus): void {
  if (status === '已移植') counts.started += 1;
  else if (status === '已验证') counts.verified += 1;
  else if (status === '排除') counts.excluded += 1;
  else counts.untouched += 1;
}

/** 类的各种状态各有多少。 */
export function classCountsOf(items: readonly ItemCoverage[]): ClassCounts {
  const counts: ClassCounters = { untouched: 0, ongoing: 0, complete: 0, verified: 0, excluded: 0 };
  for (const item of items) {
    const status = item.classStatus;
    if (status === '未开始') counts.untouched += 1;
    else if (status === '进行') counts.ongoing += 1;
    else if (status === '完成') counts.complete += 1;
    else if (status === '已验证') counts.verified += 1;
    else if (status === '排除') counts.excluded += 1;
  }
  return counts;
}

/** 包名：文件所在的上游仓库里的目录。 */
export function packageOf(file: string): string {
  const cut = file.lastIndexOf('/');
  return cut === -1 ? '（根目录）' : file.slice(0, cut);
}
