// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'GoldenKey.name': {
    from: ['shattered', 'items.keys.goldenkey.name'],
    edits: [['ef', 'é']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'GoldenKey.info': {
    from: ['remixed', 'GoldenKey_Info'],
    edits: [['fre ', 'fre ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'IronKey.fromDepth': {
    from: ['remixed', 'IronKey_FromDepth'],
    edits: [['de fer du %de étage', 'en fer (étage {depth})']],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'IronKey.name': {
    from: ['shattered', 'items.keys.ironkey.name'],
    edits: [['ef', 'é']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'IronKey.info': {
    from: ['shattered', 'items.keys.ironkey.desc'],
    edits: [
      [
        "ef en fer sont bien usées ; le cuir recouvrant sa tête se décompose avec l'âge. Quelle porte pourrait-elle bien ouvrir ",
        "é en fer sont bien usées ; le cuir recouvrant sa tête se décompose avec l'âge. Quelle porte pourrait-elle bien ouvrir ",
      ],
    ],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'SkeletonKey.name': {
    from: ['shattered', 'items.artifacts.skeletonkey.name'],
    edits: [['ef', 'é']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'SkeletonKey.info': {
    from: ['remixed', 'SkeletonKey_Info'],
    edits: [['nte ', 'nte ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
} satisfies TranslationSources<typeof en>;
