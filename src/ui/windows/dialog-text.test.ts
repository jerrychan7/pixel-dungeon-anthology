import { expect, test } from 'vitest';
import { largeText } from './WndDialog';

test('对话正文哪些用大字', () => {
  // WndOptions：没有图标，有标题。
  expect(largeText({ title: 'Chasm' })).toBe(true);
  // WndMessage：没有标题。
  expect(largeText({ title: '' })).toBe(false);
  // 交易、任务对话：有图标。
  expect(largeText({ title: 'dart', icon: {} })).toBe(false);
  // 配重石有图标，问题里标明用大字。
  expect(largeText({ title: 'short sword', icon: {}, largeText: true })).toBe(true);
});
