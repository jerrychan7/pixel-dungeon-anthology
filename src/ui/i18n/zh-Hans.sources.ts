// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Failure.openSavesDetail': { own: '本项目自写的文字' },
  'Failure.saveSlowDetail': { own: '本项目自写的文字' },
  'Failure.seeConsole': { own: '本项目自写的文字' },
  'ActionLabel.drink': ['shattered', 'items.potions.potion.ac_drink'],
  'ActionLabel.drop': ['shattered', 'items.item.ac_drop'],
  'ActionLabel.throw': ['shattered', 'items.item.ac_throw'],
  'About.sourceCode': { own: '本项目自写的文字' },
  'About.licenses': { own: '本项目自写的文字' },
  'Language.loadFailed': { own: '本项目自写的文字' },
  'Language.retry': { own: '本项目自写的文字' },
  'Language.retrying': { own: '本项目自写的文字' },
  'Language.stillFailed': { own: '本项目自写的文字' },
  'Language.refresh': { own: '本项目自写的文字' },
  'Language.close': { own: '本项目自写的文字' },
  'App.pageTitle': { own: '沿用本项目原有的中文' },
  'App.readingSaves': { own: '沿用本项目原有的中文' },
  'App.loadingImages': { own: '沿用本项目原有的中文' },
  'App.imageProgress': { own: '沿用本项目原有的中文' },
  'App.retry': { own: '沿用本项目原有的中文' },
  'App.slow': { own: '沿用本项目原有的中文' },
  'App.saveFailed': { own: '沿用本项目原有的中文' },
  'Failure.startFailed': { own: '沿用本项目原有的中文' },
  'Failure.unsupported': { own: '沿用本项目原有的中文' },
  'Failure.unsupportedDetail': { own: '沿用本项目原有的中文' },
  'Failure.readSaves': { own: '沿用本项目原有的中文' },
  'Failure.openElsewhere': { own: '沿用本项目原有的中文' },
  'Failure.images': { own: '沿用本项目原有的中文' },
  'Failure.imagesDetail': { own: '沿用本项目原有的中文' },
  'Failure.crashed': { own: '沿用本项目原有的中文' },
  'Failure.screen': { own: '沿用本项目原有的中文' },
  'Failure.screenStart': { own: '沿用本项目原有的中文' },
  'Failure.webgl2': { own: '沿用本项目原有的中文' },
  'Failure.endRun': { own: '沿用本项目原有的中文' },
  'Failure.listSeparator': { own: '沿用本项目原有的中文' },
} satisfies TranslationSources<typeof en>;
