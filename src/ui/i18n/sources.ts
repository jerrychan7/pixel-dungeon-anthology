// 每个英文词条出自原版哪里，测试按它逐条核对。新写的。

import type { JavaSources } from '@shared/i18n';
import type { en } from './en';

export const sources = {
  'ActionLabel.drink': ['items/potions/Potion', 'AC_DRINK'],
  'ActionLabel.drop': ['items/Item', 'AC_DROP'],
  'ActionLabel.throw': ['items/Item', 'AC_THROW'],
  'About.sourceCode': { own: '原版的关于页没有本版源码和许可的链接' },
  'About.licenses': { own: '原版的关于页没有本版源码和许可的链接' },
  'Language.loadFailed': { own: '原版只有英文，没有载入语言这件事' },
  'Language.retry': { own: '原版只有英文，没有载入语言这件事' },
  'Language.retrying': { own: '原版只有英文，没有载入语言这件事' },
  'Language.stillFailed': { own: '原版只有英文，没有载入语言这件事' },
  'Language.refresh': { own: '原版只有英文，没有载入语言这件事' },
  'Language.close': { own: '原版只有英文，没有载入语言这件事' },
} satisfies JavaSources<typeof en>;
