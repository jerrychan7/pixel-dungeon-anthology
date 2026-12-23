// ledger.json 与 coverage.json 的形状守卫：读文件以后把 unknown 收窄成 Ledger 或 CoverageFile。
// 这两个文件是 generate 与 status 自己写出来的，只用来重新生成，不当成可以信的输入，所以只核对最上面几层：
// 顶层的每个键是不是它该是的那种 JSON 值，清单里每个仓库有没有 repo、commit、java，
// 覆盖率里每个条目的 id 和 status 对不对。更深处的字段由写文件那一头的类型检查保证，数据结构见 types.ts。
// 另外核对三处：清单里的类型条目要有 declEndLine；清单和覆盖率里每个条目的 kind 都要是认识的种类；
// 清单里的方法条目要有 hasBody，覆盖率里的要有 testable。
// 旧代码生成的文件缺这几样，命令照常退出 0、比例按旧的样子算，不会有人发现，所以在这里拦下来。
// 不用 as：收窄靠类型守卫。形状不对时每处记一句，写法如「repos[0]: 缺少必填的属性 commit」。
import { isAttributeKind, isTypeKind } from '../refs/kinds.ts';
import type { CoverageFile, ItemStatus, Ledger } from './types.ts';

/** 核对时用到的 JSON 值的种类。 */
export type JsonKind = 'object' | 'array' | 'string';

/** 文档最外面那一层，报错时这样写。 */
const ROOT = '(根)';
/** 报错里写一个字符串的值时最多留这么多个字符，超出的截掉。 */
const BRIEF = 40;
const KIND_NAMES: Readonly<Record<JsonKind, string>> = {
  object: '对象',
  array: '数组',
  string: '字符串',
};

/** 覆盖率顶层每个键该是哪种 JSON 值：summary 是对象，其余都是数组。 */
const COVERAGE_KEYS: Readonly<Record<string, JsonKind>> = {
  summary: 'object',
  byRepo: 'array',
  items: 'array',
  excluded: 'array',
  unresolved: 'array',
  conflicts: 'array',
  testOnly: 'array',
  ignored: 'array',
  errors: 'array',
  repos: 'array',
};

/** 条目的状态只有这四个。 */
const ITEM_STATUSES: ReadonlySet<string> = new Set<ItemStatus>([
  '未开始',
  '已移植',
  '已验证',
  '排除',
]);
const STATUS_WORDS = '「未开始」、「已移植」、「已验证」、「排除」';
/** 条目的种类只有这几种：类型（类、接口、枚举）、方法（含构造器）、属性（字段、常量、枚举常量）。 */
const ITEM_KINDS =
  '「class」、「interface」、「enum」、「method」、「field」、「constant」、「enumMember」之一';

// ---- 形状对不对 ----

/** 清单的形状不对的地方，每处一句；形状对时是空数组。 */
export function ledgerShapeErrors(value: unknown): readonly string[] {
  if (!isRecord(value)) return [`${ROOT}: ${mustBe('object', value)}`];
  const { repos } = value;
  if (!isList(repos)) return fieldProblems(ROOT, 'repos', 'array', repos);
  return repos.flatMap(repoProblems);
}

/** 清单里一个仓库要有字符串的 repo 与 commit，和数组的 java。 */
function repoProblems(repo: unknown, index: number): readonly string[] {
  const where = `repos[${index}]`;
  if (!isRecord(repo)) return [`${where}: ${mustBe('object', repo)}`];
  const { repo: key, commit, java } = repo;
  const problems = [
    ...fieldProblems(where, 'repo', 'string', key),
    ...fieldProblems(where, 'commit', 'string', commit),
    ...fieldProblems(where, 'java', 'array', java),
  ];
  if (isList(java))
    for (const [fileIndex, file] of java.entries())
      problems.push(...fileProblems(file, `${where}.java[${fileIndex}]`));
  return problems;
}

/**
 * 文件里的每个条目 kind 都要是认识的种类，类型条目还要有 declEndLine（类声明结束的那一行，找不到时是 null）。
 * 文件不是对象、items 不是数组时不往里看。
 */
function fileProblems(file: unknown, where: string): readonly string[] {
  if (!isRecord(file) || !isList(file.items)) return [];
  return file.items.flatMap((item, index) => {
    const at = `${where}.items[${index}]`;
    if (!isRecord(item)) return [`${at}: ${mustBe('object', item)}`];
    return [
      ...kindProblems(item, at),
      ...declEndProblems(item, at),
      ...methodFlagProblems(item, 'hasBody', at),
    ];
  });
}

/**
 * 类型条目缺 declEndLine 说明清单是旧代码生成的：没有属性条目，类声明的范围也算不出来。
 * 调用前已经核对了条目是对象；kind 不是类型的条目不看 declEndLine。
 */
function declEndProblems(
  item: Readonly<Record<string, unknown>>,
  where: string,
): readonly string[] {
  const kind = item.kind;
  if (typeof kind !== 'string' || !isTypeKind(kind)) return [];
  const { declEndLine } = item;
  if (declEndLine === undefined) return [`${where}: 缺少必填的属性 declEndLine`];
  if (declEndLine === null || typeof declEndLine === 'number') return [];
  return [`${where}.declEndLine: 必须是数字或 null，现在是${describe(declEndLine)}`];
}

/** 方法条目要有这个布尔字段；缺了说明文件是旧代码生成的，可测试的方法数不出来。 */
function methodFlagProblems(
  item: Readonly<Record<string, unknown>>,
  key: 'hasBody' | 'testable',
  where: string,
): readonly string[] {
  if (item.kind !== 'method') return [];
  const value = item[key];
  if (value === undefined) return [`${where}: 缺少必填的属性 ${key}`];
  if (typeof value === 'boolean') return [];
  return [`${where}.${key}: 必须是布尔值，现在是${describe(value)}`];
}

/** 覆盖率的形状不对的地方，每处一句；形状对时是空数组。 */
export function coverageShapeErrors(value: unknown): readonly string[] {
  if (!isRecord(value)) return [`${ROOT}: ${mustBe('object', value)}`];
  const problems = Object.entries(COVERAGE_KEYS).flatMap(([key, kind]) =>
    fieldProblems(ROOT, key, kind, value[key]),
  );
  const { items, repos } = value;
  if (isList(items)) problems.push(...items.flatMap(itemProblems));
  if (isList(repos)) problems.push(...repos.flatMap(repoCommitProblems));
  return problems;
}

/** items 里的一项要有字符串的 id，status 是四个状态之一，kind 是认识的条目种类。 */
function itemProblems(item: unknown, index: number): readonly string[] {
  const where = `items[${index}]`;
  if (!isRecord(item)) return [`${where}: ${mustBe('object', item)}`];
  const { id, status } = item;
  const problems = [
    ...fieldProblems(where, 'id', 'string', id),
    ...kindProblems(item, where),
    ...methodFlagProblems(item, 'testable', where),
  ];
  if (status === undefined) return [...problems, `${where}: 缺少必填的属性 status`];
  if (typeof status !== 'string' || !ITEM_STATUSES.has(status))
    problems.push(`${where}.status: 必须是${STATUS_WORDS}之一，现在是${describe(status)}`);
  return problems;
}

/** 条目的 kind 必须是认识的种类。清单的条目和覆盖率的条目核对的是同一件事，报错的写法只有这一份。 */
function kindProblems(item: Readonly<Record<string, unknown>>, where: string): readonly string[] {
  const { kind } = item;
  if (kind === undefined) return [`${where}: 缺少必填的属性 kind`];
  if (typeof kind !== 'string' || !knownItemKind(kind))
    return [`${where}.kind: 必须是${ITEM_KINDS}，现在是${describe(kind)}`];
  return [];
}

/** 种类是不是条目认识的那几种；判断种类用 kinds.ts 里的函数，不在别处再写一份。 */
function knownItemKind(kind: string): boolean {
  return kind === 'method' || isTypeKind(kind) || isAttributeKind(kind);
}

/** repos 里的一项要有字符串的 repo 与 commit。 */
function repoCommitProblems(entry: unknown, index: number): readonly string[] {
  const where = `repos[${index}]`;
  if (!isRecord(entry)) return [`${where}: ${mustBe('object', entry)}`];
  const { repo, commit } = entry;
  return [
    ...fieldProblems(where, 'repo', 'string', repo),
    ...fieldProblems(where, 'commit', 'string', commit),
  ];
}

// ---- 类型守卫 ----

/** 形状核对通过就认作清单：读文件之后用它把 unknown 收窄成 Ledger。 */
export function isLedger(value: unknown): value is Ledger {
  return ledgerShapeErrors(value).length === 0;
}

/** 形状核对通过就认作覆盖率文件：读文件之后用它把 unknown 收窄成 CoverageFile。 */
export function isCoverageFile(value: unknown): value is CoverageFile {
  return coverageShapeErrors(value).length === 0;
}

// ---- 核对一个值、一个字段的小工具 ----

/** 是不是对象（不是数组，也不是 null）。收窄成可以按名字取字段的记录。 */
export function isRecord(value: unknown): value is Readonly<Record<string, unknown>> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** 是不是数组。不用 Array.isArray 直接收窄：那样元素成了 any，后面读它就没有类型检查了。 */
export function isList(value: unknown): value is readonly unknown[] {
  return Array.isArray(value);
}

/** 一个值现在是什么：字符串、数字这些写在「」里，太长的截掉；数组和对象只说种类。 */
export function describe(value: unknown): string {
  if (isList(value)) return '数组';
  if (isRecord(value)) return '对象';
  const literal = typeof value === 'string' ? value : String(value);
  return `「${literal.length > BRIEF ? `${literal.slice(0, BRIEF)}…` : literal}」`;
}

/**
 * 核对一个字段：对时是空数组，不对时是一句话。where 是字段所在的位置，如 repos[0]；
 * 缺了说缺了哪个属性，类型不对说必须是哪种、现在是什么。
 */
export function fieldProblems(
  where: string,
  key: string,
  kind: JsonKind,
  value: unknown,
): readonly string[] {
  if (hasKind(value, kind)) return [];
  if (value === undefined) return [`${where}: 缺少必填的属性 ${key}`];
  return [`${where === ROOT ? key : `${where}.${key}`}: ${mustBe(kind, value)}`];
}

function hasKind(value: unknown, kind: JsonKind): boolean {
  if (kind === 'string') return typeof value === 'string';
  return kind === 'array' ? isList(value) : isRecord(value);
}

function mustBe(kind: JsonKind, value: unknown): string {
  return `必须是${KIND_NAMES[kind]}，现在是${describe(value)}`;
}
