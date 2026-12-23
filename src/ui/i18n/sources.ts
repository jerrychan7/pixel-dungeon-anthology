// 每个英文词条出自原版哪里、每条中文出自哪个仓库的哪里，测试按它逐条核对。新写的。

import type { JavaSources, TranslationSources } from '@shared/i18n';
import type { en } from './en';

export const sources = {
  'ActionLabel.drink': ['items/potions/Potion', 'AC_DRINK'],
  'ActionLabel.drop': ['items/Item', 'AC_DROP'],
  'ActionLabel.throw': ['items/Item', 'AC_THROW'],
} satisfies JavaSources<typeof en>;

// 每条中文取自哪个仓库的哪一条；第三项是取用时去掉的后缀。own 是没照抄的原因。
export const zhSources = {
  'ActionLabel.drink': ['shattered', 'items.potions.potion.ac_drink'],
  'ActionLabel.drop': ['shattered', 'items.item.ac_drop'],
  'ActionLabel.throw': ['shattered', 'items.item.ac_throw'],
} satisfies TranslationSources<typeof en>;
