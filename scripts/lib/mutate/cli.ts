// pnpm run mutate 的参数解析、运行和汇总。
import { existsSync, readFileSync, realpathSync, statSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { relative } from 'node:path';
import { mutationProblem, parseMutations, type Mutation } from './mutations.ts';
import { createRunner, type Outcome, type RunOptions, type Runner, type RunResult } from './run.ts';

export const USAGE: readonly string[] = [
  '逐条把实现改错，跑测试，看测试会不会失败。不改磁盘上的源文件。',
  '',
  '用法：pnpm run mutate <源文件> <改法文件> [测试文件...] [--parallel=N]',
  '',
  '  <源文件>    要改错的实现，例如 src/shared/Rect.ts。',
  '  <改法文件>  JSON 数组，每条写 {"from": "原文", "to": "改成"}；原文必须在源文件里恰好出现一次。',
  '              放在 mutate.ignore/ 下，不进版本库。',
  '  [测试文件]  不写时跑源文件旁边同名的 .test.ts。',
  '  --parallel=N  同时跑几条改法，默认 2。测试会共用同一个路径或端口时写 1。',
  '',
  '每条改法的时限是不改时耗时的 10 倍，最少 15 秒。改出的死循环同时不断占内存时，',
  '结果是「超时」还是「跑不起来」看哪个先到，随机器负载变。',
  '',
  '退出码：',
  '  0  每条改法都有测试失败，或者因为超时停下。失败的原因会打印出来，要看一眼是不是改法引起的。',
  '  1  有改法没被测试发现，或者改完跑不起来、测试没有加载源文件，说明不了问题。',
  '  2  用法不对、改法文件不对，不改的时候测试就没通过，或者中途源文件、测试文件被人改了。',
];

const HELP_ARGS: ReadonlySet<string> = new Set(['help', '--help', '-h']);
/** 不改的时候最多跑多久。 */
const BASE_TIMEOUT_MS = 300_000;
/** 一条改法最多跑多久：不改时耗时的若干倍，但不少于下限。到时间还没完多半是改出了死循环。 */
const TIMEOUT_FACTOR = 10;
const MIN_TIMEOUT_MS = 15_000;
const DEFAULT_PARALLEL = 2;
const PARALLEL_FLAG = '--parallel=';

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
  /** 测试里换成假的。不传时，同时跑几条就起几个子进程。 */
  readonly run?: (options: RunOptions) => Promise<RunResult>;
}

interface Job {
  readonly file: string;
  readonly mutations: readonly Mutation[];
  readonly tests: readonly string[];
}

function stampOf(path: string): { readonly stamp: string; readonly changedAt: number } {
  const stat = statSync(path, { throwIfNoEntry: false });
  if (stat === undefined) return { stamp: '', changedAt: Number.POSITIVE_INFINITY };
  return { stamp: `${stat.mtimeMs}:${stat.size}`, changedAt: stat.mtimeMs };
}

/**
 * 记下用到的文件的改动时间和大小，之后发现哪个变了：改过以后前后的结果用的不是同一份代码。
 * 只比内容不够：改了又改回时，跑测试的子进程可能还缓存着中间那一版。
 * 第一次见到一个文件时，它的改动时间晚于开始运行的时间，也算改过。
 */
function watchFiles(job: Job, startedAt: number) {
  const stamps = new Map<string, string>();
  const late: string[] = [];
  const add = (path: string): void => {
    const { stamp, changedAt } = stampOf(path);
    stamps.set(path, stamp);
    if (changedAt > startedAt + 1) late.push(path);
  };
  for (const path of [job.file, ...job.tests]) add(path);
  return (loaded: readonly string[]): string[] => {
    const changed = [...stamps].filter(([path, stamp]) => stampOf(path).stamp !== stamp);
    for (const path of loaded) if (!stamps.has(path)) add(path);
    return [...new Set([...changed.map(([path]) => path), ...late])];
  };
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
  let args = [...argv];
  while (args[0] === '--') args.shift();
  if (args[0] !== undefined && HELP_ARGS.has(args[0])) {
    for (const line of USAGE) deps.out(line);
    return 0;
  }
  let parallel = DEFAULT_PARALLEL;
  const flag = args.find((arg) => arg.startsWith(PARALLEL_FLAG));
  if (flag !== undefined) {
    parallel = Number(flag.slice(PARALLEL_FLAG.length));
    if (!Number.isInteger(parallel) || parallel < 1) {
      deps.err(`${PARALLEL_FLAG} 后面要写正整数。`);
      return 2;
    }
    args = args.filter((arg) => arg !== flag);
  }
  const startedAt = Date.now();
  const job = prepare(args);
  if (Array.isArray(job)) {
    for (const line of job) deps.err(line);
    return 2;
  }
  parallel = Math.min(parallel, job.mutations.length);

  const repoRoot = deps.repoRoot();
  const target = { repoRoot, file: job.file, tests: job.tests };
  // 同时跑几条时，把工作进程数平分给它们。
  const maxWorkers =
    parallel > 1 ? Math.max(1, Math.floor((availableParallelism() - 1) / parallel)) : undefined;
  const lanes = Array.from({ length: parallel }, () => {
    const fake = deps.run;
    if (fake !== undefined) {
      return {
        run: (mutation: Mutation | undefined, timeoutMs: number) =>
          fake({ ...target, timeoutMs, ...(mutation === undefined ? {} : { mutation }) }),
        close: async (): Promise<void> => {},
      };
    }
    return createRunner({
      ...target,
      log: deps.err,
      ...(maxWorkers === undefined ? {} : { maxWorkers }),
    });
  });
  try {
    return await runAll(job, lanes, watchFiles(job, startedAt), deps);
  } finally {
    await Promise.all(lanes.map((lane) => lane.close()));
  }
}

function reportChanged(changed: readonly string[], deps: MutateDeps): number {
  deps.err('运行中途这些文件被改过，结果混着新旧两份代码，停下了。等改完再重跑：');
  for (const path of changed) deps.err(`  ${relative(process.cwd(), path)}`);
  return 2;
}

async function runAll(
  job: Job,
  lanes: readonly Pick<Runner, 'run'>[],
  changedSince: (loaded: readonly string[]) => string[],
  deps: MutateDeps,
): Promise<number> {
  const [firstLane] = lanes;
  if (firstLane === undefined) return 2;
  const baseStartedAt = performance.now();
  const original = await firstLane.run(undefined, BASE_TIMEOUT_MS);
  const changedAtStart = changedSince(original.files ?? []);
  if (changedAtStart.length > 0) return reportChanged(changedAtStart, deps);
  if (original.outcome !== 'passed') {
    deps.err(`还没有改，测试就没通过（${original.reason}）。先让这些测试通过：`);
    for (const path of job.tests) deps.err(`  ${relative(process.cwd(), path)}`);
    return 2;
  }

  const timeoutMs = Math.max(MIN_TIMEOUT_MS, (performance.now() - baseStartedAt) * TIMEOUT_FACTOR);
  const results: (RunResult | undefined)[] = [];
  let next = 0;
  let printed = 0;
  let bad = 0;
  let changed: string[] = [];
  /** 按改法文件里的顺序打印，前面的没跑完时后面的先存着。 */
  const flush = (): void => {
    for (let result = results[printed]; result !== undefined; result = results[printed]) {
      const mutation = job.mutations[printed];
      if (mutation === undefined) return;
      printed += 1;
      const { outcome, reason } = result;
      if (outcome !== 'failed' && outcome !== 'timeout') bad += 1;
      deps.out(
        `${LABELS[outcome]}  ${JSON.stringify(mutation.from)} → ${JSON.stringify(mutation.to)}`,
      );
      if (reason !== '') deps.out(`    ${reason}`);
    }
  };
  await Promise.all(
    lanes.map(async (lane) => {
      while (next < job.mutations.length && changed.length === 0) {
        const index = next;
        next += 1;
        const result = await lane.run(job.mutations[index], timeoutMs);
        const found = changedSince(result.files ?? []);
        if (found.length > 0) changed = found;
        if (changed.length > 0) return;
        results[index] = result;
        flush();
      }
    }),
  );
  if (changed.length > 0) return reportChanged(changed, deps);
  deps.out(`共 ${job.mutations.length} 条改法，${bad} 条说明测试有缺口，或者没有跑成。`);
  return bad === 0 ? 0 : 1;
}
