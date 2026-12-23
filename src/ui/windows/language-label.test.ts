import { expect, test } from 'vitest';
import { languageLabel } from './language-label';

test('未完成的标出比例，完整的只写名字', () => {
  expect(languageLabel('ja', 42)).toBe('日本語 (42%)');
  expect(languageLabel('zh-Hans', 100)).toBe('简体中文');
});
