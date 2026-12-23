// 每个英文词条出自原版哪里，测试按它逐条核对。新写的。

import type { JavaSources } from '@shared/i18n';
import type { en } from './en';

export const sources = {
  'Keyring.name': ['items/bags/Keyring', 'name'],
  'Keyring.info': ['items/bags/Keyring', 'info()'],
  'ScrollHolder.name': ['items/bags/ScrollHolder', 'name'],
  'ScrollHolder.info': ['items/bags/ScrollHolder', 'info()'],
  'SeedPouch.name': ['items/bags/SeedPouch', 'name'],
  'SeedPouch.info': ['items/bags/SeedPouch', 'info()'],
  'WandHolster.name': ['items/bags/WandHolster', 'name'],
  'WandHolster.info': ['items/bags/WandHolster', 'info()'],
} satisfies JavaSources<typeof en>;
