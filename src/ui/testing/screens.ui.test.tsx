// 扫描清单不能漏掉组件。新写的。

import { expect, test } from 'vitest';
import { COMPONENTS, NOT_SCANNED } from './components';
import { SCREENS } from './screens';

test('每个组件文件都在扫描清单里，或者写明了为什么不扫', () => {
  const files = Object.keys(
    import.meta.glob(['../*.tsx', '../{hud,pages,windows}/*.tsx', '!../**/*.test.tsx']),
  );
  expect(files.length, '前提').toBeGreaterThan(50);
  const names = files.map((file) => file.slice(file.lastIndexOf('/') + 1, -'.tsx'.length));
  const listed = [...Object.keys(COMPONENTS), ...Object.keys(NOT_SCANNED)];
  expect(names.filter((name) => !listed.includes(name))).toEqual([]);
  expect(listed.filter((name) => !names.includes(name))).toEqual([]);
});

test('清单里的每个组件至少有一屏摆出它', () => {
  const covered = new Set<string>(SCREENS.flatMap((screen) => screen.covers));
  expect(Object.keys(COMPONENTS).filter((name) => !covered.has(name))).toEqual([]);
});
