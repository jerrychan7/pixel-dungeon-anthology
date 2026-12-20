// 清单的 Markdown 报告（porting.ignore/ledger.md），和 generate 在终端打印的汇总。
import { ATTRIBUTE_NAMES, isAttributeItem, isTypeItem } from '../refs/kinds.ts';
import type {
  Ledger,
  LedgerItem,
  LedgerJavaFile,
  LedgerRepo,
  ResourceGroup,
  TypeItem,
  TypeKind,
} from './types.ts';
import { packageOf } from './status.ts';
import { UPSTREAM_DIR } from '../refs/lock.ts';

export function shortCommit(commit: string): string {
  return commit.slice(0, 7);
}

/** 0 到 1 的比例写成百分数，保留两位小数。 */
export function percent(rate: number): string {
  return `${(rate * 100).toFixed(2)}%`;
}

/** 行号段的写法：起止相同只写一个数。 */
export function lineRange(start: number, end: number): string {
  return start === end ? `L${start}` : `L${start}–${end}`;
}

/** 指向上游文件的链接：路径从仓库根写起。 */
export function sourceLink(repo: string, file: string, text = file): string {
  return `[${text}](/${UPSTREAM_DIR}/${repo}/${file})`;
}

export interface RepoTotals {
  readonly repo: string;
  readonly commit: string;
  readonly files: number;
  readonly java: number;
  readonly resources: number;
  readonly types: number;
  readonly methods: number;
  /** 属性条目数：字段、常量、枚举常量的条目；匿名类里声明的不是条目，不算。 */
  readonly attributes: number;
  /** 条目总数：类型、方法、属性。 */
  readonly items: number;
  readonly fields: number;
  readonly constants: number;
  readonly enumMembers: number;
  /** 匿名类加上匿名类里的方法。 */
  readonly anonymous: number;
  /** 一个条目都解析不出的 Java 文件数。 */
  readonly unparsed: number;
}

export function repoTotals(repo: LedgerRepo): RepoTotals {
  const sum = (pick: (file: LedgerJavaFile) => number): number =>
    repo.java.reduce((total, file) => total + pick(file), 0);
  const types = sum((file) => file.types);
  const methods = sum((file) => file.methods);
  const attributes = sum(attributeCount);
  return {
    repo: repo.repo,
    commit: repo.commit,
    files: repo.files,
    java: repo.java.length,
    resources: repo.resources.reduce((total, group) => total + group.files.length, 0),
    types,
    methods,
    attributes,
    items: types + methods + attributes,
    fields: sum((file) => file.fields),
    constants: sum((file) => file.constants),
    enumMembers: sum((file) => file.enumMembers),
    anonymous: sum((file) => file.anonymousClasses + file.anonymousMethods),
    unparsed: repo.java.filter((file) => !file.parsed).length,
  };
}

type CountKey = Exclude<keyof RepoTotals, 'repo' | 'commit'>;
const COUNT_KEYS: readonly CountKey[] = [
  'files',
  'java',
  'resources',
  'types',
  'methods',
  'attributes',
  'items',
  'fields',
  'constants',
  'enumMembers',
  'anonymous',
  'unparsed',
];
type MutableTotals = { -readonly [K in keyof RepoTotals]: RepoTotals[K] };

export function sumTotals(list: readonly RepoTotals[]): RepoTotals {
  const zero: MutableTotals = {
    repo: '合计',
    commit: '',
    files: 0,
    java: 0,
    resources: 0,
    types: 0,
    methods: 0,
    attributes: 0,
    items: 0,
    fields: 0,
    constants: 0,
    enumMembers: 0,
    anonymous: 0,
    unparsed: 0,
  };
  return list.reduce<MutableTotals>((total, entry) => {
    for (const key of COUNT_KEYS) total[key] += entry[key];
    return total;
  }, zero);
}

/** generate 在终端打印的汇总。 */
export function ledgerSummaryLines(ledger: Ledger, problems: readonly string[]): string[] {
  const totals = ledger.repos.map(repoTotals);
  const all = sumTotals(totals);
  return [
    `清单：${ledger.repos.length} 个仓库，${all.files} 个文件（Java ${all.java}，其余 ${all.resources}）。`,
    ...totals.map(
      (total) =>
        `  ${total.repo}（${shortCommit(total.commit)}）：${total.files} 个文件，Java ${total.java}；类型 ${total.types}、方法 ${total.methods}、属性 ${total.attributes}。`,
    ),
    `合计：类型 ${all.types}、方法 ${all.methods}、属性 ${all.attributes}，条目 ${all.items}；字段 ${all.fields}、常量 ${all.constants}、枚举常量 ${all.enumMembers}；匿名类及方法 ${all.anonymous}。`,
    `解析不出条目的 Java 文件：${all.unparsed} 个。`,
    `问题：${problems.length} 条`,
    ...problems.map((problem) => `  ${problem}`),
  ];
}

const INTRO = [
  '由 `pnpm run porting generate` 生成，不要手改；这个文件不进版本库。',
  '文件按 upstream.lock.json 钉住的提交列，类型、方法与行号取自 pd.ignore/original 的 CodeGraph 索引。',
  '条目：每个有名的类型（class、interface、enum）一项，每个方法或构造器一项，重载分开算；每个有名的字段、常量、枚举常量也是一项。匿名类和匿名类里的方法不单列，只计个数，记在包含它的方法或类型上；匿名类里声明的字段与常量不是条目，只算进所在文件的计数。Java 以外的文件按扩展名分组，只列路径。',
].join('\n\n');

export function renderLedgerMd(ledger: Ledger): string {
  const blocks: string[][] = [
    ['# 移植清单', INTRO],
    ['## 汇总', ...summaryTable(ledger.repos)],
    ['## 按扩展名', ...extensionTable(ledger.repos)],
    ...ledger.repos.flatMap(repoBlocks),
  ];
  return blocks.map((block) => block.join('\n')).join('\n\n') + '\n';
}

/** 表格；right 里是右对齐的列号。 */
export function table(
  header: readonly string[],
  rows: readonly (readonly string[])[],
  right: readonly number[] = [],
): string[] {
  const separator = header.map((_, index) => (right.includes(index) ? '---:' : '---'));
  return [
    `| ${header.join(' | ')} |`,
    `| ${separator.join(' | ')} |`,
    ...rows.map((row) => `| ${row.join(' | ')} |`),
  ];
}

function summaryTable(repos: readonly LedgerRepo[]): string[] {
  const rows = [...repos.map(repoTotals), sumTotals(repos.map(repoTotals))];
  return table(
    [
      '仓库',
      '提交',
      '文件',
      'Java 文件',
      '类型',
      '方法',
      '属性',
      '条目',
      '字段',
      '常量',
      '枚举常量',
      '匿名类及方法',
    ],
    rows.map((total) => [
      total.repo,
      shortCommit(total.commit),
      String(total.files),
      String(total.java),
      String(total.types),
      String(total.methods),
      String(total.attributes),
      String(total.items),
      String(total.fields),
      String(total.constants),
      String(total.enumMembers),
      String(total.anonymous),
    ]),
    [2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
  );
}

function extensionTable(repos: readonly LedgerRepo[]): string[] {
  const rows = repos.flatMap((repo) =>
    Object.entries(repo.byExtension).map(([ext, count]) => [repo.repo, ext, String(count)]),
  );
  return table(['仓库', '扩展名', '文件数'], rows, [2]);
}

function repoBlocks(repo: LedgerRepo): string[][] {
  const total = repoTotals(repo);
  return [
    [
      `## ${repo.repo}（${shortCommit(repo.commit)}）`,
      `${total.files} 个文件：Java ${total.java} 个，其余 ${total.resources} 个。类型 ${total.types}、方法 ${total.methods}、属性 ${total.attributes}，条目 ${total.items}；字段 ${total.fields}、常量 ${total.constants}、枚举常量 ${total.enumMembers}；匿名类及方法 ${total.anonymous}。${
        total.unparsed === 0 ? '' : `有 ${total.unparsed} 个 Java 文件解析不出任何条目。`
      }`,
    ],
    ['### 资源文件', ...resourceLines(repo.resources)],
    ['### 按包', ...packageTable(repo)],
    ['### 文件明细', repo.java.map((file) => fileBlock(repo.repo, file)).join('\n\n')],
  ];
}

function resourceLines(groups: readonly ResourceGroup[]): string[] {
  if (groups.length === 0) return ['没有 Java 以外的文件。'];
  return groups.flatMap((group) => [
    `- ${group.ext}（${group.files.length} 个）`,
    ...group.files.map((file) => `  - \`${file}\``),
  ]);
}

type FileCountKey = 'types' | 'methods' | 'fields' | 'constants' | 'enumMembers';
const FILE_COUNTS: readonly FileCountKey[] = [
  'types',
  'methods',
  'fields',
  'constants',
  'enumMembers',
];

function packageTable(repo: LedgerRepo): string[] {
  const packages = new Map<string, LedgerJavaFile[]>();
  for (const file of repo.java) {
    const pkg = packageOf(file.file);
    packages.set(pkg, [...(packages.get(pkg) ?? []), file]);
  }
  const rows = [...packages]
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([pkg, files]) => {
      const total = (pick: (file: LedgerJavaFile) => number): number =>
        files.reduce((sum, file) => sum + pick(file), 0);
      // 顺序与表头一致：类型、方法、字段、常量、枚举常量是文件里的个数，属性是条目数，排在最后。
      return [
        pkg,
        String(files.length),
        String(total((file) => file.lines)),
        ...FILE_COUNTS.map((key) => String(total((file) => file[key]))),
        String(total(attributeCount)),
      ];
    });
  return table(
    ['包', 'Java 文件', '行数', '类型', '方法', '字段', '常量', '枚举常量', '属性'],
    rows,
    [1, 2, 3, 4, 5, 6, 7, 8],
  );
}

/** 一个文件里的属性条目数：字段、常量、枚举常量的条目。 */
export function attributeCount(file: LedgerJavaFile): number {
  return file.items.filter(isAttributeItem).length;
}

function fileBlock(repo: string, file: LedgerJavaFile): string {
  const heading = `#### [${file.file}](/${UPSTREAM_DIR}/${repo}/${file.file})`;
  if (!file.parsed) return `${heading}\n\n索引里有这个文件，但一个条目都解析不出来。`;
  const counts = [
    `类型 ${file.types}、方法 ${file.methods}、属性 ${attributeCount(file)}`,
    `字段 ${file.fields}、常量 ${file.constants}`,
    `枚举常量 ${file.enumMembers}`,
  ];
  const anonymous = file.anonymousClasses + file.anonymousMethods;
  const body = file.items.map(itemLine);
  return [
    heading,
    '',
    `${file.lines} 行。${counts.join('；')}。匿名类及方法 ${anonymous}。`,
    '',
    ...body,
  ].join('\n');
}

/** 条目的缩进深度：所属类型的名字链里有几个名字，就缩进几级（顶层类型是 0）。 */
export function itemDepth(item: LedgerItem): number {
  const owner = item.owner;
  return owner === null || owner === '' ? 0 : owner.split('.').length;
}

/**
 * 缩进按嵌套深度：顶层类型不缩进；它直接包含的方法和里面的类型缩进一级，再往里依此类推。
 * 方法、属性和它所在的类型差一级，里面的类型和它自己的方法、属性也是差一级。
 */
function itemLine(item: LedgerItem): string {
  return `${'  '.repeat(itemDepth(item))}- ${itemText(item)}`;
}

/** 条目在终端或在清单里的那一行的正文：itemLabel 加上字段数、常量数、匿名类的个数，为 0 的不写。 */
export function itemText(item: LedgerItem): string {
  if (isAttributeItem(item)) return itemLabel(item);
  const counts = isTypeItem(item) ? attributeParts(item) : [];
  const parts = [...counts, item.anonymous === 0 ? '' : `匿名类及方法 ${item.anonymous}`];
  return itemLabel(item) + suffix(parts, '；', '、');
}

/** 条目的名字与行号段：方法写名字，构造器写「构造器」，类型和属性前面带种类。 */
export function itemLabel(item: LedgerItem): string {
  const range = lineRange(item.startLine, item.endLine);
  if (item.kind === 'method')
    return item.constructor ? `构造器 ${range} \`${item.signature}\`` : `\`${item.name}\` ${range}`;
  const label = isAttributeItem(item) ? ATTRIBUTE_NAMES[item.kind] : typeLabel(item.kind);
  return `${label} \`${item.name}\` ${range}`;
}

/** 类型的种类名：类、接口、枚举。 */
function typeLabel(kind: TypeKind): string {
  return kind === 'class' ? '类' : kind === 'interface' ? '接口' : '枚举';
}

function attributeParts(item: TypeItem): string[] {
  return [
    item.fields === 0 ? '' : `字段 ${item.fields}`,
    item.constants === 0 ? '' : `常量 ${item.constants}`,
    item.enumMembers === 0 ? '' : `枚举常量 ${item.enumMembers}`,
  ].filter((part) => part !== '');
}

/** 条目后面括号里的内容：第一部分用 open 接上，各部分用 join 分开；没有内容时是空串。 */
function suffix(parts: readonly string[], open: string, join: string): string {
  const kept = parts.filter((part) => part !== '');
  return kept.length === 0 ? '' : `${open}${kept.join(join)}`;
}
