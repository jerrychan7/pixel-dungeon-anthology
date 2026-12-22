// 读 src/logic/ 下除测试以外的全部文件，检查并打印结果，或者打印底层文件的名单。
import { globSync, readFileSync } from 'node:fs';
import { join, sep } from 'node:path';
import { baseFilesOf, problemsOf } from './check.ts';
import { scanSources, type LogicFile } from './scan.ts';

const USAGE: readonly string[] = [
  '用法：pnpm run logic-imports [--base-files]',
  '',
  '  不带参数      检查 src/logic/ 下的文件怎么互相 import。',
  '  --base-files  打印现有代码里的底层文件：被别的文件继承的，和它们在运行时直接或间接 import 到的。',
];

export interface LogicImportsDeps {
  readonly out: (line: string) => void;
  readonly err: (line: string) => void;
}

function readLogicFiles(repoRoot: string): Map<string, LogicFile> {
  const sources = new Map<string, string>();
  const paths = globSync('src/logic/**/*.ts', { cwd: repoRoot })
    .map((path) => path.split(sep).join('/'))
    .filter((path) => !path.endsWith('.test.ts'))
    .sort((a, b) => (a < b ? -1 : 1));
  for (const path of paths) sources.set(path, readFileSync(join(repoRoot, path), 'utf8'));
  return scanSources(sources);
}

function printBaseFiles(files: ReadonlyMap<string, LogicFile>, deps: LogicImportsDeps): number {
  const baseFiles = baseFilesOf(files);
  for (const { path, children, importedBy } of baseFiles) {
    const reason =
      importedBy === null ? `${children.length} 个文件继承它` : `被 ${importedBy} import`;
    deps.out(`${path}  ${reason}`);
  }
  deps.out(`src/logic/ 下 ${files.size} 个文件，其中底层文件 ${baseFiles.length} 个。`);
  return 0;
}

export function runLogicImports(
  repoRoot: string,
  argv: readonly string[],
  deps: LogicImportsDeps,
): number {
  const args = argv[0] === '--' ? argv.slice(1) : argv;
  const [option, ...rest] = args;
  if (rest.length > 0 || (option !== undefined && option !== '--base-files')) {
    for (const line of USAGE) deps.err(line);
    return 2;
  }
  const files = readLogicFiles(repoRoot);
  if (option !== undefined) return printBaseFiles(files, deps);

  const problems = problemsOf(files);
  for (const problem of problems) deps.err(problem);
  if (problems.length > 0) {
    deps.err(
      '怎么改见 docs/architecture/logic-core.md 的「循环 import」和「模块顶层和静态字段」。',
    );
  }
  deps.out(`检查了 src/logic/ 下 ${files.size} 个文件的 import，${problems.length} 处问题。`);
  return problems.length > 0 ? 1 : 0;
}
