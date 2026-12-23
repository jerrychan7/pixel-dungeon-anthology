// 每个英文词条出自原版哪里，测试按它逐条核对。新写的。

import type { JavaSources } from '@shared/i18n';
import type { en } from './en';

export const sources = {
  'Language.label': { own: '原版没有选语言这一项' },
  'Language.saveFailed': { own: '原版没有选语言这一项' },
  'WndCatalogus.title': ['windows/WndCatalogus', 'TXT_TITLE'],
  'WndCatalogus.potions': ['windows/WndCatalogus', 'TXT_POTIONS'],
  'WndCatalogus.scrolls': ['windows/WndCatalogus', 'TXT_SCROLLS'],
  'WndHero.catalogus': ['windows/WndHero', 'TXT_CATALOGUS'],
  'WndItem.durability': { own: '本项目加的无障碍标签，原版没有这句话' },
} satisfies JavaSources<typeof en>;
