// 移植清单：从钉住的原版 Java 源码列出全部可搬运项（generate），再从我方源码与测试文件头的声明统计进度（status）；
// show、find、pending 查清单与覆盖率。实现在 scripts/lib/porting/，数据结构见 scripts/lib/porting/types.ts。
// 生成物写在 porting.ignore/，不进版本库。用法见 scripts/lib/porting/usage.ts（pnpm run porting help 打印的就是它）与 docs/porting/README.md。
import { runGenerate, runStatus } from './lib/porting/cli.ts';
import { summaryJsonOf } from './lib/porting/coverage-report.ts';
import { QUERY_COMMANDS, runQuery } from './lib/porting/query.ts';
import { USAGE } from './lib/porting/usage.ts';
import { repoRootOf } from './lib/refs/lock.ts';

/** 看用法：这三个参数打到 stdout、退出 0；别的参数不对才打到 stderr、退出 2。 */
const HELP_ARGS: ReadonlySet<string> = new Set(['help', '--help', '-h']);

async function runStatusCommand(repoRoot: string, json: boolean): Promise<number> {
  // --json 时 stdout 只放 JSON，汇总挪到 stderr。
  const result = await runStatus(repoRoot, json ? console.error : console.log);
  if (json && result.coverage !== null)
    process.stdout.write(`${JSON.stringify(summaryJsonOf(result.coverage), null, 2)}\n`);
  return result.code;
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
  if (command === 'generate' && rest.length === 0) {
    const code = await runGenerate(repoRootOf(process.cwd()), console.log);
    return code;
  }
  if (command === 'status' && (rest.length === 0 || (rest.length === 1 && rest[0] === '--json'))) {
    const code = await runStatusCommand(repoRootOf(process.cwd()), rest.length === 1);
    return code;
  }
  console.error(USAGE.join('\n'));
  return 2;
}

try {
  process.exitCode = await main();
} catch (error) {
  console.error(`porting 出错：${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 2;
}
