// 每个英文词条出自原版哪里、每条中文出自哪个仓库的哪里，测试按它逐条核对。新写的。

import type { JavaSources, TranslationSources } from '@shared/i18n';
import type { en } from './en';

export const sources = {
  'Item.packFull': ['items/Item', 'TXT_PACK_FULL'],
  'Item.throwPrompt': ['items/Item', 'prompt()'],
} satisfies JavaSources<typeof en>;

// 每条中文取自哪个仓库的哪一条；第三项是取用时去掉的后缀。own 是没照抄的原因。
export const zhSources = {
  'Item.packFull': ['espd', 'items.item.pack_full'],
  'Item.throwPrompt': ['shattered', 'items.item.prompt'],
} satisfies TranslationSources<typeof en>;
