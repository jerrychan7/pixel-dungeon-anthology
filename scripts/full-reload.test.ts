import { expect, test } from 'vitest';
import { needsFullReload } from './full-reload.ts';

test.each([
  '/p/src/ui/App.tsx',
  '/p/src/ui/main.tsx',
  '/p/src/ui/startup.ts',
  '/p/src/logic/a/B.ts',
])('整页刷新：%s', (file) => {
  expect(needsFullReload(file)).toBe(true);
});

test.each(['/p/src/ui/styles.css', '/p/src/ui/widgets/Button.tsx', '/p/docs/a.md'])(
  '照常处理：%s',
  (file) => {
    expect(needsFullReload(file)).toBe(false);
  },
);
