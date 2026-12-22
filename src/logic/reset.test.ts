import { expect, test } from 'vitest';
import { onReset, resetAll } from './reset';

test('登记时不执行，重置时每个都执行，可以重置多次', () => {
  const done: string[] = [];
  onReset(() => {
    done.push('a');
  });
  onReset(() => {
    done.push('b');
  });
  expect(done).toEqual([]);
  resetAll();
  resetAll();
  expect(done).toEqual(['a', 'b', 'a', 'b']);
});
