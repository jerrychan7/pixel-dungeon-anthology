// 每个英文词条出自原版哪里，测试按它逐条核对。新写的。

import type { JavaSources } from '@shared/i18n';
import type { en } from './en';

export const sources = {
  'describeCell.crystalChest': ['windows/WndInfoItem', 'TXT_CRYSTAL_CHEST'],
  'describeCell.inside': ['windows/WndInfoItem', 'TXT_INSIDE'],
} satisfies JavaSources<typeof en>;
