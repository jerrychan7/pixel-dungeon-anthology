// 逐条把实现改错，跑测试，看测试会不会失败。用法见 scripts/lib/mutate/cli.ts 里的 USAGE（pnpm run mutate help 打印的就是它）。
// 改错只发生在 Vitest 加载源文件的时候，不改磁盘上的文件：中途停掉不会留下改错的代码，别人同时在读这个文件也不受影响。
import { runMutate } from './lib/mutate/cli.ts';
import { repoRootOf } from './lib/refs/lock.ts';

try {
  process.exitCode = await runMutate(process.argv.slice(2), {
    repoRoot: () => repoRootOf(process.cwd()),
    out: console.log,
    err: console.error,
  });
} catch (error) {
  console.error(`mutate 出错：${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 2;
}
