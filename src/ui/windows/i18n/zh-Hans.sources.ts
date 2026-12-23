// 每条简体中文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 每条中文取自哪个仓库的哪一条；第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Language.label': { own: '本项目自写的文字' },
  'Language.saveFailed': { own: '本项目自写的文字' },
  'WndItem.durability': ['shattered', 'windows.wndupgrade.durability'],
  'WndHero.catalogus': ['espd', 'windows.wndhero.catalogus'],
  'WndCatalogus.title': ['espd', 'windows.wndcatalogus.title'],
  'WndCatalogus.potions': ['shattered', 'journal.catalog.potions.title'],
  'WndCatalogus.scrolls': ['shattered', 'journal.catalog.scrolls.title'],
} satisfies TranslationSources<typeof en>;
