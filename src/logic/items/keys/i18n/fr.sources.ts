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
  'GoldenKey.info': ['remixed', 'GoldenKey_Info'],
  'IronKey.fromDepth': {
    from: ['remixed', 'IronKey_FromDepth'],
    edits: [['de fer du %d', 'en fer du {depth}']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'IronKey.name': {
    from: ['shattered', 'items.keys.ironkey.name'],
    edits: [['ef', 'é']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'IronKey.info': {
    from: ['shattered', 'items.keys.ironkey.desc'],
    edits: [['ef', 'é']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'SkeletonKey.name': {
    from: ['shattered', 'items.artifacts.skeletonkey.name'],
    edits: [['ef', 'é']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'SkeletonKey.info': ['remixed', 'SkeletonKey_Info'],
} satisfies TranslationSources<typeof en>;
