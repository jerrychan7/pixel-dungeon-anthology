// 每个英文词条出自原版哪里，测试按它逐条核对。新写的。

import type { JavaSources } from '@shared/i18n';
import type { en } from './en';

export const sources = {
  'GoldenKey.name': ['items/keys/GoldenKey', 'name'],
  'GoldenKey.info': ['items/keys/GoldenKey', 'info()'],
  'IronKey.fromDepth': ['items/keys/IronKey', 'TXT_FROM_DEPTH'],
  'IronKey.name': ['items/keys/IronKey', 'name'],
  'IronKey.info': ['items/keys/IronKey', 'info()'],
  'SkeletonKey.name': ['items/keys/SkeletonKey', 'name'],
  'SkeletonKey.info': ['items/keys/SkeletonKey', 'info()'],
} satisfies JavaSources<typeof en>;
