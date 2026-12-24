// 在真的 Chrome 里扫全部页面和窗口：每种语言摆一遍，位置和文字一起查，再查左右对称。新写的。
// 哪种屏幕由 scripts/lib/test-projects.ts 给，每种屏幕一个页面，几个页面同时跑。

import { expect, inject, test } from 'vitest';
import { layoutProblems, textProblems } from './checks';
import { sweep, sweepMirror } from './sweep';
import { sizeName } from './viewports';

const viewport = inject('viewport');

sweep(() => [...layoutProblems(), ...textProblems()]);

test(`${sizeName(viewport)} 从右往左时左右对称`, { timeout: 180_000 }, async ({ signal }) => {
  expect(await sweepMirror(viewport, signal)).toEqual([]);
});
