// 关卡统计的结果。整局生成很多次太慢，由 scripts/wiki/ 下的脚本算好写进 statistics.txt，
// 生成页面时只读；还没有这个文件时页面上没有「在哪里能捡到」。

import { readStored } from '../core/stored';
import type { FoundOnFloor } from '../core/types';

export interface Statistics {
  readonly runs: number;
  readonly floors: readonly FoundOnFloor[];
}

function isStatistics(value: unknown): value is Statistics {
  return (
    typeof value === 'object' &&
    value !== null &&
    'runs' in value &&
    'floors' in value &&
    Array.isArray(value.floors)
  );
}

export function storedStatistics(): Statistics {
  return readStored(
    new URL('./statistics.txt', import.meta.url),
    { runs: 0, floors: [] },
    isStatistics,
  );
}
