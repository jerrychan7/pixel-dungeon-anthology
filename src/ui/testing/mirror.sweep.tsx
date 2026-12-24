// 扫全部页面和窗口：用测试语言从左往右、从右往左各摆一遍，各部件的位置应当左右对称。新写的。

import { expect, inject, test } from 'vitest';
import { sweepMirror } from './sweep';
import { sizeName } from './viewports';

const viewport = inject('viewport');

test(`${sizeName(viewport)} 从右往左时左右对称`, async ({ signal }) => {
  expect(await sweepMirror(viewport, signal)).toEqual([]);
}, 180_000);
