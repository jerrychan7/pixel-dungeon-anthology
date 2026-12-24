// 页面底部提示用到的每一句话和每个按钮，每种语言都有自己的词条。新写的。

import { expect, test } from 'vitest';
import { LANGUAGE_CODES } from '../shared/languages';
import { en } from './i18n/en';

const KEYS = [
  'App.newVersion',
  'App.update',
  'App.saveFailed',
  'App.saveFull',
  'App.close',
  'App.retry',
  'App.pageFailed',
  'Language.loadFailed',
  'Language.retry',
  'Language.retrying',
  'Language.connectionFailed',
  'Language.refresh',
  'Language.close',
];

const files = import.meta.glob<{ default: unknown }>('./i18n/*.ts');

const at = (table: unknown, key: string): unknown =>
  key.split('.').reduce<unknown>((node, part) => {
    return typeof node === 'object' && node !== null ? Reflect.get(node, part) : undefined;
  }, table);

test.each(LANGUAGE_CODES)('%s 有提示用到的全部词条', async (code) => {
  const table = code === 'en' ? en : (await files[`./i18n/${code}.ts`]?.())?.default;
  expect(KEYS.filter((key) => typeof at(table, key) !== 'string' || at(table, key) === '')).toEqual(
    [],
  );
});
