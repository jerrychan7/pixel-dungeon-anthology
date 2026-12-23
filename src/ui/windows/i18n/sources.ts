// 每个英文词条出自原版哪里、每条中文出自哪个仓库的哪里，测试按它逐条核对。新写的。

import type { JavaSources, TranslationSources } from '@shared/i18n';
import type { en } from './en';

export const sources = {
  'WndCatalogus.title': ['windows/WndCatalogus', 'TXT_TITLE'],
  'WndCatalogus.potions': ['windows/WndCatalogus', 'TXT_POTIONS'],
  'WndCatalogus.scrolls': ['windows/WndCatalogus', 'TXT_SCROLLS'],
  'WndHero.catalogus': ['windows/WndHero', 'TXT_CATALOGUS'],
  'WndItem.durability': { own: '本项目加的无障碍标签，原版没有这句话' },
} satisfies JavaSources<typeof en>;

// 每条中文取自哪个仓库的哪一条；第三项是取用时去掉的后缀。own 是没照抄的原因。
export const zhSources = {
  'WndItem.durability': ['shattered', 'windows.wndupgrade.durability'],
  'WndHero.catalogus': ['espd', 'windows.wndhero.catalogus'],
  'WndCatalogus.title': ['espd', 'windows.wndcatalogus.title'],
  'WndCatalogus.potions': ['shattered', 'journal.catalog.potions.title'],
  'WndCatalogus.scrolls': ['shattered', 'journal.catalog.scrolls.title'],
} satisfies TranslationSources<typeof en>;
