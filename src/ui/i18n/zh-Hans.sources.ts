// 每条简体中文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 每条中文取自哪个仓库的哪一条；第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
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
} satisfies TranslationSources<typeof en>;
