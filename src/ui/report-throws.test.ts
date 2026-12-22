import { expect, test, vi } from 'vitest';
import { reportThrows } from './report-throws';

test('抛错时报告并照样抛出，不抛错时原样返回', () => {
  const report = vi.fn();
  const error = new Error('x');
  const wrapped = reportThrows(
    {
      add: (a: number) => a + 1,
      fail: () => {
        throw error;
      },
    },
    report,
  );
  expect(wrapped.add(1)).toBe(2);
  expect(() => wrapped.fail()).toThrow(error);
  expect(report.mock.calls).toEqual([[error]]);
});
