import { describe, expect, it } from 'vitest';
import { testMaxWorkers } from './test-workers.ts';

const GB = 1024 ** 3;

describe('testMaxWorkers', () => {
  it('取核数减 1 和内存能放下的个数里较小的，至少 1 个', () => {
    expect(testMaxWorkers({}, 8, 16 * GB)).toBe(5);
    expect(testMaxWorkers({}, 4, 64 * GB)).toBe(3);
    expect(testMaxWorkers({}, 8, 2 * GB)).toBe(1);
    expect(testMaxWorkers({}, 1, 16 * GB)).toBe(1);
  });

  it('环境变量是正整数时用它，否则按机器算', () => {
    expect(testMaxWorkers({ PD_TEST_MAX_WORKERS: '2' }, 8, 16 * GB)).toBe(2);
    expect(testMaxWorkers({ PD_TEST_MAX_WORKERS: '0' }, 8, 16 * GB)).toBe(5);
    expect(testMaxWorkers({ PD_TEST_MAX_WORKERS: 'x' }, 8, 16 * GB)).toBe(5);
  });
});
