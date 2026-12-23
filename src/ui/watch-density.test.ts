import { expect, test } from 'vitest';
import { watchDensity } from './watch-density';

test('密度每变一次都通知，并且按新的密度重新监听', () => {
  const queries: string[] = [];
  let change = () => {};
  const win = {
    devicePixelRatio: 1,
    matchMedia: (query: string) => {
      queries.push(query);
      return {
        addEventListener: (_: 'change', listener: () => void) => {
          change = listener;
        },
      };
    },
  };
  let calls = 0;
  watchDensity(win, () => {
    calls += 1;
  });
  win.devicePixelRatio = 2;
  change();
  win.devicePixelRatio = 1.5;
  change();
  expect(calls).toBe(2);
  expect(queries).toEqual(['(resolution: 1dppx)', '(resolution: 2dppx)', '(resolution: 1.5dppx)']);
});
