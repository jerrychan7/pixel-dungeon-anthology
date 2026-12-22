// pnpm run mutate 的参数解析、逐条运行和汇总。
import { existsSync, readFileSync, realpathSync } from 'node:fs';
import { relative } from 'node:path';
import { mutationProblem, parseMutations, type Mutation } from './mutations.ts';
import { runTests, type Outcome } from './run.ts';

export const USAGE: readonly string[] = [
  '逐条把实现改错，跑测试，看测试会不会失败。不改磁盘上的源文件。',
  '',
  '用法：pnpm run mutate <源文件> <改法文件> [测试文件...]',
  '',
  '  <源文件>    要改错的实现，例如 src/shared/Rect.ts。',
  '  <改法文件>  JSON 数组，每条写 {"from": "原文", "to": "改成"}；原文必须在源文件里恰好出现一次。',
  '              放在 mutate.ignore/ 下，不进版本库。',
  '  [测试文件]  不写时跑源文件旁边同名的 .test.ts。',
  '',
  '退出码：',
  '  0  每条改法都有测试失败，或者因为超时停下。失败的原因会打印出来，要看一眼是不是改法引起的。',
  '  1  有改法没被测试发现，或者改完跑不起来、测试没有加载源文件，说明不了问题。',
  '  2  用法不对、改法文件不对，或者不改的时候测试就没通过。',
];

const HELP_ARGS: ReadonlySet<string> = new Set(['help', '--help', '-h']);
/** 不改的时候最多跑多久。 */
const BASE_TIMEOUT_MS = 300_000;
/** 一条改法最多跑多久：不改时耗时的若干倍，但不少于下限。到时间还没完多半是改出了死循环。 */
const TIMEOUT_FACTOR = 10;
const MIN_TIMEOUT_MS = 15_000;

const LABELS: Readonly<Record<Outcome, string>> = {
  passed: '没发现',
  failed: '发现了',
  timeout: '超时　',
  notLoaded: '没加载源文件',
  broken: '跑不起来',
};

export interface MutateDeps {
  readonly repoRoot: () => string;
  readonly out: (line: string) => void;
  readonly err: (line: string) => void;
  readonly run?: typeof runTests;
}

interface Job {
  readonly file: string;
  readonly mutations: readonly Mutation[];
  readonly tests: readonly string[];
}

/** 读参数里写的文件，核对改法。有问题时返回要打印的话。 */
function prepare(args: readonly string[]): Job | string[] {
  const [source, mutationsFile, ...rest] = args;
  if (source === undefined || mutationsFile === undefined) return [...USAGE];
  const tests = rest.length > 0 ? rest : [source.replace(/\.tsx?$/, '.test.ts')];
  const missing = [source, mutationsFile, ...tests].filter((path) => !existsSync(path));
  if (missing.length > 0) return missing.map((path) => `找不到文件：${path}`);

  const code = readFileSync(source, 'utf8');
  let mutations: Mutation[];
  try {
    mutations = parseMutations(readFileSync(mutationsFile, 'utf8'));
  } catch (error) {
    return [`${mutationsFile}：${error instanceof Error ? error.message : String(error)}`];
  }
  const problems = mutations.flatMap((mutation, index) => {
    const problem = mutationProblem(code, mutation);
    return problem === null ? [] : [`第 ${index + 1} 条改法用不了：${problem}。`];
  });
  if (problems.length > 0) return problems;
  // Vite 用真实路径加载文件，这里也要取真实路径（native 连大小写也按磁盘上的来），否则对不上，改法不会生效。
  return {
    file: realpathSync.native(source),
    mutations,
    tests: tests.map((path) => realpathSync.native(path)),
  };
}

export async function runMutate(argv: readonly string[], deps: MutateDeps): Promise<number> {
  const args = [...argv];
  while (args[0] === '--') args.shift();
  if (args[0] !== undefined && HELP_ARGS.has(args[0])) {
    for (const line of USAGE) deps.out(line);
    return 0;
  }
  const job = prepare(args);
  if (Array.isArray(job)) {
    for (const line of job) deps.err(line);
    return 2;
  }

  const run = deps.run ?? runTests;
  const base = {
    repoRoot: deps.repoRoot(),
    file: job.file,
    tests: job.tests,
    timeoutMs: BASE_TIMEOUT_MS,
  };
  const startedAt = performance.now();
  const original = await run(base);
  if (original.outcome !== 'passed') {
    deps.err(`还没有改，测试就没通过（${original.reason}）。先让这些测试通过：`);
    for (const path of job.tests) deps.err(`  ${relative(process.cwd(), path)}`);
    return 2;
  }

  const timeoutMs = Math.max(MIN_TIMEOUT_MS, (performance.now() - startedAt) * TIMEOUT_FACTOR);
  // 一条一条跑，不同时跑：测试可能共用同一个路径或端口，同时跑会互相影响，把没发现的报成发现了。
  let bad = 0;
  for (const mutation of job.mutations) {
    const { outcome, reason } = await run({ ...base, mutation, timeoutMs });
    if (outcome !== 'failed' && outcome !== 'timeout') bad += 1;
    deps.out(
      `${LABELS[outcome]}  ${JSON.stringify(mutation.from)} → ${JSON.stringify(mutation.to)}`,
    );
    if (reason !== '') deps.out(`    ${reason}`);
  }
  deps.out(`共 ${job.mutations.length} 条改法，${bad} 条说明测试有缺口，或者没有跑成。`);
  return bad === 0 ? 0 : 1;
}
