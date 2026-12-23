// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'GoldenKey.name': ['shattered', 'items.keys.goldenkey.name'],
  'GoldenKey.info': ['remixed', 'GoldenKey_Info'],
  'IronKey.fromDepth': {
    from: ['remixed', 'IronKey_FromDepth'],
    edits: [['Schlüssel von Ebene %d', 'Eisenschlüssel von Ebene {depth}']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'IronKey.name': ['shattered', 'items.keys.ironkey.name'],
  'IronKey.info': {
    from: ['shattered', 'items.keys.ironkey.desc'],
    edits: [
      [
        'er Bart dieses altertümlichen Schlüssels ist deutlich verschlissen. Welches Schloss kann dieser Schlüssel wohl öffnen',
        'ie Kerben dieses alten Eisenschlüssels sind stark abgenutzt, und seine Lederschnur ist vom Alter mürbe. Welche Tür er wohl öffnet',
      ],
    ],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'SkeletonKey.name': ['shattered', 'items.artifacts.skeletonkey.name'],
  'SkeletonKey.info': ['remixed', 'SkeletonKey_Info'],
} satisfies TranslationSources<typeof en>;
