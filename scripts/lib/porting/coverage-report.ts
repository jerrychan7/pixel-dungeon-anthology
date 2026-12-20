// 覆盖率的报告：porting.ignore/coverage.md、status 在终端打印的汇总、`status --json` 打到 stdout 的内容。
import { crossCheckMdLines, type CrossCheckResult } from './crosscheck.ts';
import { itemLabel, percent, shortCommit, table } from './report.ts';
import { classCountsOf, countsOf } from './status.ts';
import type {
  ClassCounts,
  Counts,
  ClassStatus,
  Coverage,
  CoverageSummaryJson,
  ItemCoverage,
  Issue,
  Ledger,
  LedgerItem,
  LedgerJavaFile,
  PackageSummary,
  RepoSummary,
  Summary,
} from './types.ts';
import { UPSTREAM_DIR } from '../refs/lock.ts';

/** 终端汇总与 coverage.md 里这一节的标题：条目只有测试文件的「覆盖：」声明，没有任何源文件的「对应」声明。 */
const TEST_ONLY_TITLE = '只有覆盖声明、没有对应声明的条目';

export function summaryJsonOf(coverage: Coverage): CoverageSummaryJson {
  return {
    summary: coverage.summary,
    byRepo: coverage.byRepo,
    counts: {
      unresolved: coverage.unresolved.length,
      conflicts: coverage.conflicts.length,
      testOnly: coverage.testOnly.length,
      ignored: coverage.ignored.length,
      errors: coverage.errors.length,
    },
  };
}

/** status 在终端打印的汇总，一行一项。 */
export function statusLines(coverage: Coverage): string[] {
  const summary = coverage.summary;
  return [
    `条目：类型 ${summary.types}、方法 ${summary.methods}、属性 ${summary.attributes}；排除 ${summary.excluded}。`,
    `已移植 ${summary.started}（${percent(summary.portedRate)}），已验证 ${summary.verified}（${percent(summary.verifiedRate)}），未开始 ${summary.untouched}。`,
    `类：${classText(summary.classes)}。`,
    ...coverage.byRepo.map(repoLine),
    ...issueLines('接不上的引用', coverage.unresolved),
    ...issueLines('被排除的条目又有声明', coverage.conflicts),
    ...issueLines(TEST_ONLY_TITLE, coverage.testOnly),
    ...issueLines('文件头里没有采信的 Java 引用', coverage.ignored),
    `错误：${coverage.errors.length} 条`,
    ...coverage.errors.map((error) => `  ${error}`),
  ];
}

function repoLine(repo: RepoSummary): string {
  return `  ${repo.repo}（${shortCommit(repo.commit)}）：类型 ${repo.types}、方法 ${repo.methods}、属性 ${repo.attributes}；已移植 ${repo.started}（${percent(repo.portedRate)}）、已验证 ${repo.verified}（${percent(repo.verifiedRate)}）、未开始 ${repo.untouched}、排除 ${repo.excluded}。`;
}

function issueLines(title: string, issues: readonly Issue[]): string[] {
  return [
    `${title}：${issues.length} 处`,
    ...issues.map((issue) => `  ${issue.file}:${issue.line}:${issue.col} ${issue.message}`),
  ];
}

const INTRO = [
  '由 `pnpm run porting status` 生成，不要手改；这个文件不进版本库。',
  '依据 `porting.ignore/ledger.json` 的清单，统计我方源码与测试文件头的声明：源文件头的「对应」算已移植，测试文件头的「覆盖：」算已验证。移植率与验证率的分母不含排除的条目。',
  '类的进度从它直接声明的方法、字段、常量、枚举常量推：一个都没开始是未开始，做了一部分是进行，全部移植了是完成，全部有测试是已验证；一个方法和属性都没有的类用自己的状态。',
].join('\n\n');

/**
 * coverage.md 的全文。check 是互查的结果：给了就在末尾加那一节（crossCheckMdLines），
 * 终端上对应的段落是 crossCheckLines。
 */
export function renderCoverageMd(
  coverage: Coverage,
  ledger: Ledger,
  check: CrossCheckResult | null = null,
): string {
  const items = indexItems(ledger);
  return (
    [
      ['# 移植覆盖率', INTRO],
      ['## 汇总', ...summaryTable(coverage)],
      ['## 类的进度', ...classTable(coverage)],
      ['## 按包', ...packageSections(coverage)],
      ['## 按文件', ...fileSections(coverage, ledger, items)],
      ['## 排除的条目', ...excludedLines(coverage)],
      ['## 接不上的引用', ...issueList(coverage.unresolved)],
      ['## 被排除的条目又有声明', ...issueList(coverage.conflicts)],
      [`## ${TEST_ONLY_TITLE}`, ...issueList(coverage.testOnly)],
      ['## 文件头里没有采信的 Java 引用', ...issueList(coverage.ignored)],
      [
        '## 错误',
        ...(coverage.errors.length === 0
          ? ['没有。']
          : coverage.errors.map((error) => `- ${error}`)),
      ],
      ...(check === null ? [] : [crossCheckMdLines(check)]),
    ]
      .map((block) => block.join('\n'))
      .join('\n\n') + '\n'
  );
}

function summaryTable(coverage: Coverage): string[] {
  const rows = [...coverage.byRepo, toTotal(coverage.summary)].map((row) => [
    row.repo,
    shortCommit(row.commit),
    ...countCells(row),
    percent(row.portedRate),
    percent(row.verifiedRate),
  ]);
  return table(
    [
      '范围',
      '提交',
      '类型',
      '方法',
      '属性',
      '已移植',
      '已验证',
      '未开始',
      '排除',
      '移植率',
      '验证率',
    ],
    rows,
    [2, 3, 4, 5, 6, 7, 8, 9, 10],
  );
}

function toTotal(summary: Summary): RepoSummary {
  return { ...summary, repo: '合计', commit: '', packages: [] };
}

function countCells(row: Counts): string[] {
  return [
    String(row.types),
    String(row.methods),
    String(row.attributes),
    String(row.started),
    String(row.verified),
    String(row.untouched),
    String(row.excluded),
  ];
}

function classTable(coverage: Coverage): string[] {
  const rows: readonly (readonly [string, ClassCounts])[] = [
    ...coverage.byRepo.map((repo): readonly [string, ClassCounts] => [repo.repo, repo.classes]),
    ['合计', coverage.summary.classes],
  ];
  return table(
    ['范围', ...CLASS_TEXT.map(([status]) => status)],
    rows.map(([scope, classes]) => [scope, ...CLASS_TEXT.map(([, key]) => String(classes[key]))]),
    [1, 2, 3, 4, 5],
  );
}

/** 类的状态在英文与中文写法之间的对应。 */
const CLASS_TEXT: readonly (readonly [ClassStatus, keyof ClassCounts])[] = [
  ['未开始', 'untouched'],
  ['进行', 'ongoing'],
  ['完成', 'complete'],
  ['已验证', 'verified'],
  ['排除', 'excluded'],
];

function classText(classes: ClassCounts): string {
  return CLASS_TEXT.map(([status, key]) => `${status} ${classes[key]}`).join('、');
}

function packageSections(coverage: Coverage): string[] {
  return coverage.byRepo.flatMap((repo) => [
    `### ${repo.repo}（${shortCommit(repo.commit)}）`,
    ...packageTable(repo.packages),
  ]);
}

function packageTable(packages: readonly PackageSummary[]): string[] {
  return table(
    ['包', 'Java 文件', '类型', '方法', '属性', '已移植', '已验证', '未开始', '排除'],
    packages.map((pkg) => [pkg.pkg, String(pkg.files), ...countCells(pkg)]),
    [1, 2, 3, 4, 5, 6, 7, 8],
  );
}

function fileSections(
  coverage: Coverage,
  ledger: Ledger,
  items: ReadonlyMap<string, LedgerItem>,
): string[] {
  const byFile = new Map<string, ItemCoverage[]>();
  for (const item of coverage.items) {
    const key = item.id.slice(0, item.id.indexOf('#'));
    byFile.set(key, [...(byFile.get(key) ?? []), item]);
  }
  return ledger.repos.flatMap((repo) =>
    repo.java.map((file) =>
      fileSection(repo.repo, file, byFile.get(`${repo.repo}:${file.file}`) ?? [], items),
    ),
  );
}

function fileSection(
  repo: string,
  file: LedgerJavaFile,
  items: readonly ItemCoverage[],
  ledgerItems: ReadonlyMap<string, LedgerItem>,
): string {
  const counts = classCountsOf(items);
  const tally = countsOf(items);
  const lines = [
    `#### [${file.file}](/${UPSTREAM_DIR}/${repo}/${file.file})`,
    '',
    file.parsed
      ? `类型 ${file.types}、方法 ${file.methods}、属性 ${tally.attributes}：${progressText(tally)}。类的进度：${classText(counts)}。`
      : '索引里有这个文件，但一个条目都解析不出来。',
  ];
  const touched = items.filter((item) => item.status !== '未开始');
  if (touched.length > 0) lines.push('', ...touched.map((item) => statusLine(item, ledgerItems)));
  return lines.join('\n');
}

function progressText(counts: {
  started: number;
  verified: number;
  untouched: number;
  excluded: number;
}): string {
  return `已移植 ${counts.started}、已验证 ${counts.verified}、未开始 ${counts.untouched}、排除 ${counts.excluded}`;
}

function statusLine(item: ItemCoverage, items: ReadonlyMap<string, LedgerItem>): string {
  const ledgerItem = items.get(item.id);
  const label = ledgerItem === undefined ? item.id : itemLabel(ledgerItem);
  if (item.status === '排除') return `- 排除 ${label}`;
  const sources = (item.sources ?? []).map((source) => `${source.file}:${source.line}`);
  const extra = item.classStatus === undefined ? '' : `（类：${item.classStatus}）`;
  return `- ${item.status} ${label}${extra}：${sources.join('、')}`;
}

function excludedLines(coverage: Coverage): string[] {
  if (coverage.excluded.length === 0) return ['没有。'];
  return coverage.excluded.map((entry) => `- \`${entry.id}\`：${entry.reason}`);
}

function issueList(issues: readonly Issue[]): string[] {
  if (issues.length === 0) return ['没有。'];
  return issues.map((issue) => `- \`${issue.file}:${issue.line}:${issue.col}\`：${issue.message}`);
}

function indexItems(ledger: Ledger): ReadonlyMap<string, LedgerItem> {
  const items = new Map<string, LedgerItem>();
  for (const repo of ledger.repos)
    for (const file of repo.java) for (const item of file.items) items.set(item.id, item);
  return items;
}
