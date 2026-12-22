// 检查 src/logic/ 下的文件怎么互相 import：父类的文件不能绕回子类，加载文件时就执行的代码只能用规定的东西，登记用的文件不能被别的逻辑文件 import。
// 规则见 docs/architecture/logic-core.md 的「循环 import」和「模块顶层和静态字段」，实现在 scripts/lib/logic-imports/。
// 加 --base-files 时不检查，只打印现有代码里的底层文件。
// 退出码：0 没有问题；1 有问题；2 参数不对，或者脚本自己出错。
import { runLogicImports } from './lib/logic-imports/cli.ts';
import { repoRootOf } from './lib/refs/lock.ts';

try {
  process.exitCode = runLogicImports(repoRootOf(process.cwd()), process.argv.slice(2), {
    out: console.log,
    err: console.error,
  });
} catch (error) {
  console.error(`logic-imports 出错：${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 2;
}
