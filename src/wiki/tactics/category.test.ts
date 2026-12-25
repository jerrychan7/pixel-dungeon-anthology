import { describe, expect, it } from 'vitest';
import { markdownProblems } from '../core/markdown';
import { testCategory } from '../core/testing';
import { source } from './render';
import { tactics } from '.';

testCategory(tactics);

const LABELS = { en: ['[Rules]', '[Advice]'], 'zh-Hans': ['【规则】', '【建议】'] } as const;

describe('打法页', () => {
  describe.each(tactics.pages)('%s', (page) => {
    const texts = { en: source(page, 'en'), 'zh-Hans': source(page, 'zh-Hans') };

    it('两种语言的占位符和锚点一致，没有直接写的数字', () => {
      expect(markdownProblems(texts)).toEqual([]);
    });

    it.each(['en', 'zh-Hans'] as const)('%s 的每条建议带一个指向依据的链接', (language) => {
      const [rules, advice] = LABELS[language];
      let inAdvice = false;
      const without: string[] = [];
      let count = 0;
      for (const line of texts[language].split('\n')) {
        if (line.startsWith('#') || line.includes(rules)) {
          inAdvice = false;
        } else if (line.includes(advice)) {
          inAdvice = true;
        } else if (inAdvice && line.startsWith('- ')) {
          count += 1;
          if (!/\]\((entry|page):/.test(line)) {
            without.push(line);
          }
        }
      }
      expect(count).toBeGreaterThan(0);
      expect(without).toEqual([]);
    });
  });
});
