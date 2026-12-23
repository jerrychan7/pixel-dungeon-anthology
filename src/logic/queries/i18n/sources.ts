// 每个英文词条出自原版哪里、每条中文出自哪个仓库的哪里，测试按它逐条核对。新写的。

import type { JavaSources, TranslationSources } from '@shared/i18n';
import type { en } from './en';

export const sources = {
  'describeCell.crystalChest': ['windows/WndInfoItem', 'TXT_CRYSTAL_CHEST'],
  'describeCell.inside': ['windows/WndInfoItem', 'TXT_INSIDE'],
} satisfies JavaSources<typeof en>;

// 每条中文取自哪个仓库的哪一条；第三项是取用时去掉的后缀。own 是没照抄的原因。
export const zhSources = {
  'describeCell.crystalChest': ['shattered', 'items.heap.crystal_chest'],
  'describeCell.inside': ['espd', 'items.heap.crystal_chest_desc'],
} satisfies TranslationSources<typeof en>;
