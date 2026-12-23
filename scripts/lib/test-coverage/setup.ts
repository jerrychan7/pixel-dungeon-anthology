// vitest 的 setupFiles：每个测试文件跑之前打开 V8 块覆盖，跑完把 src 下各文件执行到的源文件位置写到
// PD_COVERAGE_DIR 指的目录。由 scripts/test-coverage.ts 挂上，平时跑测试不经过这里。
import { createHash, randomUUID } from 'node:crypto';
import { writeFileSync } from 'node:fs';
import { Session } from 'node:inspector/promises';
import { join } from 'node:path';
import { afterAll } from 'vitest';
import { paint } from './positions.ts';

/** 一个测试文件跑完以后，一个源文件转换出的代码里执行过的区间。code 是存着转换代码的文件名。 */
export interface FileHits {
  readonly file: string;
  readonly code: string;
  readonly ran: readonly (readonly [number, number])[];
}

/** 涂色结果里值为 1 的连续区间。 */
function intervals(painted: Uint8Array): [number, number][] {
  const result: [number, number][] = [];
  for (let start = painted.indexOf(1); start >= 0;) {
    const end = painted.indexOf(0, start);
    result.push([start, end < 0 ? painted.length : end]);
    start = end < 0 ? -1 : painted.indexOf(1, end);
  }
  return result;
}

const directory = process.env['PD_COVERAGE_DIR'];
if (directory !== undefined) {
  const source = `${process.cwd()}/src/`;
  const session = new Session();
  session.connect();
  await session.post('Profiler.enable');
  await session.post('Profiler.startPreciseCoverage', { callCount: true, detailed: true });

  afterAll(async () => {
    const { result } = await session.post('Profiler.takePreciseCoverage');
    await session.post('Debugger.enable');
    const files: FileHits[] = [];
    for (const script of result) {
      const file = script.url.replace(/^file:\/\//, '');
      if (!file.startsWith(source) || /\.test\.tsx?$/.test(file)) continue;
      const { scriptSource } = await session.post('Debugger.getScriptSource', {
        scriptId: script.scriptId,
      });
      const code = `${createHash('sha1').update(scriptSource).digest('hex')}.js`;
      writeFileSync(join(directory, code), scriptSource);
      const painted = paint(
        scriptSource.length,
        script.functions.flatMap((fn) => fn.ranges),
      );
      files.push({ file: file.slice(source.length - 4), code, ran: intervals(painted) });
    }
    session.disconnect();
    writeFileSync(join(directory, `${randomUUID()}.json`), JSON.stringify(files));
  });
}
