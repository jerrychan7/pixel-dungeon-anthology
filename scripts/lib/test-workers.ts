// vite.config.ts 里 test.maxWorkers 的值：一次测试同时开几个工作进程。新写的。

import { availableParallelism, totalmem } from 'node:os';

// 按一个工作进程占 3 GB 内存来限制。这个数是估的，没有实测过。
const GB_PER_WORKER = 3;

export function testMaxWorkers(
  env: Readonly<Record<string, string | undefined>> = process.env,
  cores = availableParallelism(),
  memoryBytes = totalmem(),
): number {
  const set = Number(env['PD_TEST_MAX_WORKERS']);
  if (Number.isInteger(set) && set > 0) {
    return set;
  }
  // 核数减 1 是 Vitest 跑一次测试时的默认值，这里只在内存少时调低。
  const byMemory = Math.floor(memoryBytes / 1024 ** 3 / GB_PER_WORKER);
  return Math.max(1, Math.min(cores - 1, byMemory));
}
