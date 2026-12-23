// 扫描清单不能漏掉页面和窗口。新写的。

import { expect, test } from 'vitest';
import { SCREENS } from './screens';

test('每个页面和窗口组件都在扫描清单里', () => {
  const files = Object.keys(import.meta.glob(['../windows/Wnd*.tsx', '../pages/*Scene.tsx']));
  expect(files.length, '前提').toBeGreaterThan(20);
  const covered = new Set(SCREENS.flatMap((screen) => screen.covers));
  const names = files.map((file) => file.slice(file.lastIndexOf('/') + 1, -'.tsx'.length));
  expect(names.filter((name) => !covered.has(name))).toEqual([]);
});
