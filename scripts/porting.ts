// 移植清单：从各变体钉住的 Java 源码列出全部可搬运项（generate），再从我方源码与测试文件头的声明统计进度（status）；
// show、find、pending 查清单与覆盖率。实现在 scripts/lib/porting/，数据结构见 scripts/lib/porting/types.ts。
// 生成物写在 porting.ignore/，不进版本库。用法见 scripts/lib/porting/usage.ts（pnpm run porting help 打印的就是它）与 docs/porting/README.md。
import { runGenerate, runStatus } from './lib/porting/cli.ts';
import { summaryJsonOf } from './lib/porting/coverage-report.ts';
import type { Header } from './lib/porting/headers.ts';
import { QUERY_COMMANDS, runQuery } from './lib/porting/query.ts';
import { portingSelection } from './lib/porting/selection.ts';
import { USAGE } from './lib/porting/usage.ts';
import { repoRootOf } from './lib/refs/lock.ts';

/** 看用法：这三个参数打到 stdout、退出 0；别的参数不对才打到 stderr、退出 2。 */
const HELP_ARGS: ReadonlySet<string> = new Set(['help', '--help', '-h']);

async function runReports(
  command: 'status' | 'generate',
  args: readonly string[],
): Promise<number> {
  const { games, all, scope, rest } = portingSelection(args);
  const json = command === 'status' && rest.length === 1 && rest[0] === '--json';
  if (!json && rest.length > 0) {
    console.error(USAGE.join('\n'));
    return 2;
  }
  return collectReports(repoRootOf(process.cwd()), command, { games, all, scope, json });
}

async function collectReports(
  root: string,
  command: 'status' | 'generate',
  options: Omit<ReturnType<typeof portingSelection>, 'rest'> & { json: boolean },
): Promise<number> {
  const { games, all, scope, json } = options;
  const log = json ? console.error : console.log;
  const headers = new Map<string, Header>();
  const variants = [];
  let code = 0;
  let empty = 0;
  for (const variant of games) {
    if (all) log(`变体：${variant}`);
    if (command === 'generate') {
      const result = await runGenerate(root, log, variant, scope);
      if (result.empty === true) empty += 1;
      else code = Math.max(code, result.code);
      continue;
    }
    const result = await runStatus(root, log, variant, scope, headers);
    if (result.empty === true) {
      empty += 1;
      continue;
    }
    code = Math.max(code, result.code);
    if (!json) continue;
    const summary = result.coverage === null ? { summary: null } : summaryJsonOf(result.coverage);
    if (all) variants.push({ variant, code: result.code, ...summary });
    else if (result.coverage !== null) console.log(JSON.stringify(summary, null, 2));
  }
  if (all && json) console.log(JSON.stringify({ variants }, null, 2));
  return empty === games.length ? 1 : code;
}

async function main(): Promise<number> {
  // pnpm run porting -- generate 会把 `--` 原样传过来，先去掉开头的一个，与 scripts/check-refs.ts 一样。
  // 去掉 `--` 以后连命令都没有，就是不带参数，照样打印用法、退出 2。
  const args = process.argv.slice(2);
  let start = 0;
  while (args[start] === '--') start += 1;
  const [command, ...rest] = args.slice(start);
  if (command !== undefined && HELP_ARGS.has(command)) {
    console.log(USAGE.join('\n'));
    return 0;
  }
  // 认出子命令以后才找仓库根：只是要看用法的时候不该先去跑 git。
  // 查询子命令里也只有真的要读文件时才找（repoRoot 延后到那时才调用）。
  if (command !== undefined && QUERY_COMMANDS.has(command))
    return runQuery(command, rest, {
      repoRoot: () => repoRootOf(process.cwd()),
      out: console.log,
      err: console.error,
    });
  if (command === 'generate' || command === 'status') return runReports(command, rest);
  console.error(USAGE.join('\n'));
  return 2;
}

try {
  process.exitCode = await main();
} catch (error) {
  console.error(`porting 出错：${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 2;
}
