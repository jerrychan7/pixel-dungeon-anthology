// 每个变体的取用次序都从头配一遍本项目的词条，配出来的译文和出处要过出处核对。

import { join } from 'node:path';
import { describe, expect, test } from 'vitest';
import { i18nDirs } from '../i18n/tables.ts';
import {
  hasTranslations,
  readUpstream,
  type Repo,
  translationProblems,
} from '../i18n/translations.ts';
import { catalogs, indexes, rejected, terms } from './load.ts';
import { rows } from './reports.ts';
import { isVariant, type Source, VARIANTS } from './variants.ts';

const root = join(import.meta.dirname, '../../..');
const found = hasTranslations(root) && i18nDirs(root).length > 0;

describe.skipIf(!found).each(Object.keys(VARIANTS).filter((name) => isVariant(name)))(
  '%s',
  (variant) => {
    test('配出来的简体中文过得了出处核对', { timeout: 180_000 }, async () => {
      const code = 'zh-Hans';
      const order: readonly Source[] = VARIANTS[variant];
      const ranking = order.filter((source): source is Repo => source !== 'project');
      const own = variant === 'shattered' || variant === 'espd' ? variant : undefined;
      const all = await rows(
        root,
        await catalogs(root),
        await indexes(root, code, { order, own, memoryRoot: root }),
        { code, rejected: rejected(), terms: terms(code, variant), ranking },
      );
      const picked = all.flatMap((row) =>
        row.result.status === 'auto'
          ? [{ id: `${row.scope}:${row.key}`, en: row.en, ...row.result.picked }]
          : [],
      );
      expect(picked.length).toBeGreaterThan(0);
      const problems = translationProblems(
        new Map(picked.map((one) => [one.id, one.en])),
        new Map(picked.map((one) => [one.id, one.text])),
        Object.fromEntries(picked.map((one) => [one.id, one.origin])),
        readUpstream(root, code),
        ranking,
      );
      expect(problems).toEqual([]);
    });
  },
);
