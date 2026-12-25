// 标题和描述的表：中英文对得上，占位符都填得上。长度和是否重复由打包时的检查查最后的 HTML。

import { expect, test } from 'vitest';
import { draftProblems } from '../core/draft-format';
import { isSeoKey, pageSeo, seoText } from './page-seo';

test('两种语言对得上，句子里不直接写数字', () => {
  expect(draftProblems(pageSeo)).toEqual([]);
});

test('每一项的占位符都填得上', () => {
  for (const key of Object.keys(pageSeo).filter(isSeoKey)) {
    for (const language of ['en', 'zh-Hans'] as const) {
      expect(seoText(key, language)).not.toContain('{');
    }
  }
  expect(seoText('weapons.description', 'zh-Hans')).toContain('全部 18 种武器');
  expect(seoText('food.description', 'zh-Hans')).toContain('8 种种子');
});
