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
  'App.pageTitle': { own: '原版没有这句话；本项目原来只写了中文，英文是这次自译的' },
  'App.readingSaves': { own: '原版没有这句话；本项目原来只写了中文，英文是这次自译的' },
  'App.loadingImages': { own: '原版没有这句话；本项目原来只写了中文，英文是这次自译的' },
  'App.imageProgress': { own: '原版没有这句话；本项目原来只写了中文，英文是这次自译的' },
  'App.retry': { own: '原版没有这句话；本项目原来只写了中文，英文是这次自译的' },
  'App.slow': { own: '原版没有这句话；本项目原来只写了中文，英文是这次自译的' },
  'App.saveFailed': { own: '原版没有这句话；本项目原来只写了中文，英文是这次自译的' },
  'Failure.startFailed': { own: '原版没有这句话；本项目原来只写了中文，英文是这次自译的' },
  'Failure.unsupported': { own: '原版没有这句话；本项目原来只写了中文，英文是这次自译的' },
  'Failure.unsupportedDetail': { own: '原版没有这句话；本项目原来只写了中文，英文是这次自译的' },
  'Failure.readSaves': { own: '原版没有这句话；本项目原来只写了中文，英文是这次自译的' },
  'Failure.openElsewhere': { own: '原版没有这句话；本项目原来只写了中文，英文是这次自译的' },
  'Failure.images': { own: '原版没有这句话；本项目原来只写了中文，英文是这次自译的' },
  'Failure.imagesDetail': { own: '原版没有这句话；本项目原来只写了中文，英文是这次自译的' },
  'Failure.crashed': { own: '原版没有这句话；本项目原来只写了中文，英文是这次自译的' },
  'Failure.screen': { own: '原版没有这句话；本项目原来只写了中文，英文是这次自译的' },
  'Failure.screenStart': { own: '原版没有这句话；本项目原来只写了中文，英文是这次自译的' },
  'Failure.webgl2': { own: '原版没有这句话；本项目原来只写了中文，英文是这次自译的' },
  'Failure.endRun': { own: '原版没有这句话；本项目原来只写了中文，英文是这次自译的' },
  'Failure.listSeparator': { own: '原版没有这句话；本项目原来只写了中文，英文是这次自译的' },
} satisfies JavaSources<typeof en>;
