// run 工具结果的短文字写法。全新编写。

import { statusLine } from './format';
import type { RunResult } from './types';

export function formatRun(result: RunResult): string {
  const { value, error, commands, status } = result;
  const at = error?.line == null ? '' : ` (line ${error.line})`;
  return [
    ...(error === null ? [] : [`error: ${error.message}${at}`]),
    ...(value === null ? [] : [`value: ${JSON.stringify(value)}`]),
    ...result.console,
    `commands ${commands}`,
    ...(status === null ? [] : [statusLine(status)]),
  ].join('\n');
}
