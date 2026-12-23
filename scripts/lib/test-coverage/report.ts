// 把分类结果排成 Markdown：汇总表，再按目录列出从没执行过和有分支没执行的函数。
import type { Category, FunctionResult } from './classify.ts';

export interface Row {
  readonly id: string;
  /** 声明它的源文件。 */
  readonly path: string;
  readonly category: Category;
  readonly functions: readonly FunctionResult[];
}

const CATEGORIES: readonly Category[] = ['甲', '乙', '丙', '丁', '对不上'];

export const directoryOf = (path: string): string => path.slice(0, path.lastIndexOf('/'));

// 先看函数名和类名，再看目录：规则代码里影响伤害、存档、死亡、掉落、换层的排前面。
const WEIGHTY: readonly (readonly [RegExp, number])[] = [
  [/damage|attack|defen[cs]e|^dr$|proc|die$|death|destroy/i, 0],
  [/bundle|save|load|store|restore|preserve|bones/i, 0],
  [/drop|loot|reward|generate|random|createItem/i, 1],
  [/descend|ascend|fall|switchLevel|newLevel|resetLevel|transition|return/i, 1],
  [/act$|execute|apply|zap|shatter|cast|use|upgrade|buff|heal|hit|press|move|spawn/i, 2],
];

export function priority(fn: FunctionResult): number {
  const logic = fn.path.startsWith('src/logic/');
  const match = WEIGHTY.find(([pattern]) => pattern.test(fn.name))?.[1] ?? 3;
  return (logic ? 0 : 10) + (fn.onlyThrow ? 5 : 0) + match;
}

export function ranges(lines: readonly number[]): string {
  const parts: [number, number][] = [];
  for (const line of lines) {
    const last = parts.at(-1);
    if (last && line === last[1] + 1) last[1] = line;
    else parts.push([line, line]);
  }
  return parts.map(([from, to]) => (from === to ? `${from}` : `${from}-${to}`)).join(',');
}

function summary(rows: readonly Row[]): string[] {
  const table = new Map<string, Record<string, number>>();
  for (const row of rows) {
    for (const key of [directoryOf(row.path), '合计']) {
      const counts = table.get(key) ?? {};
      counts[row.category] = (counts[row.category] ?? 0) + 1;
      table.set(key, counts);
    }
  }
  const keys = [...table.keys()].filter((key) => key !== '合计').sort();
  return [
    `| 目录 | ${CATEGORIES.join(' | ')} |`,
    `| --- |${' ---: |'.repeat(CATEGORIES.length)}`,
    ...[...keys, '合计'].map(
      (key) => `| ${key} | ${CATEGORIES.map((c) => table.get(key)?.[c] ?? 0).join(' | ')} |`,
    ),
  ];
}

/** 两个条目可能对到同一个函数（重载、同名），清单里每个函数只写一次。 */
export function gaps(rows: readonly Row[]): { fn: FunctionResult; category: '甲' | '乙' }[] {
  const seen = new Map<string, { fn: FunctionResult; category: '甲' | '乙' }>();
  for (const row of rows) {
    if (row.category !== '甲' && row.category !== '乙') continue;
    for (const fn of row.functions) {
      if (fn.state !== 'never' && fn.state !== 'partial') continue;
      const category = fn.state === 'never' ? '甲' : '乙';
      seen.set(`${fn.path}:${fn.line}:${fn.name}`, { fn, category });
    }
  }
  return [...seen.values()];
}

export function render(rows: readonly Row[]): string {
  const listed = gaps(rows).sort(
    (a, b) => priority(a.fn) - priority(b.fn) || a.fn.path.localeCompare(b.fn.path),
  );
  const directories = [...new Set(listed.map(({ fn }) => directoryOf(fn.path)))];
  return [
    '# 已移植、没有覆盖声明的成员，测试执行到了多少',
    '',
    '执行过不等于断言过：丙只说明测试跑到了这个函数，它的结果错了测试不一定失败。',
    '甲是函数从没被执行，乙是执行过但有语句、三元分支或逻辑运算右边没执行（没写 else 的隐含分支量不到），',
    '丙是这些都执行过，丁是字段、常量、类型声明、空函数和改成数据的方法，对不上是在声明它的源文件里按名字找不到函数。',
    '下面的行号是生成这份清单时源文件的行号。.tsx 文件经过界面转换，行号可能有偏差。',
    '',
    '## 汇总（按成员条目数，目录是声明它的源文件所在目录）',
    '',
    ...summary(rows),
    '',
    '## 甲和乙（按目录，目录内重要的在前；每个函数一行，只差 throw 的标“抛错”）',
    ...directories.flatMap((directory) => [
      '',
      `### ${directory}`,
      '',
      ...listed
        .filter(({ fn }) => directoryOf(fn.path) === directory)
        .map(
          ({ fn, category }) =>
            `- ${category} ${fn.path}:${fn.line} ${fn.owner !== null ? `${fn.owner}.` : ''}${fn.name}` +
            `，没执行 ${ranges(fn.lines)}${fn.onlyThrow ? '（抛错）' : ''}`,
        ),
    ]),
    '',
  ].join('\n');
}
