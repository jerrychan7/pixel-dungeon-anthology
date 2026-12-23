// 每条匈牙利语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'GoldenKey.name': ['shattered', 'items.keys.goldenkey.name'],
  'GoldenKey.info': {
    from: ['remixed', 'GoldenKey_Info'],
    edits: [
      [
        'Aprók és bonyolultak a bevágások ezen az arany kulcson. Lehet hogy egy láda zárját nyitja?',
        'Ennek az aranykulcsnak a bevágásai aprók és bonyolultak. Talán egy láda zárját nyitja?',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'IronKey.fromDepth': {
    from: ['remixed', 'IronKey_FromDepth'],
    edits: [['vas kulcs a%d szintről', 'vaskulcs ({depth}. emelet)']],
    reason: '对照英文改正，未经母语者审校',
  },
  'IronKey.name': ['shattered', 'items.keys.ironkey.name'],
  'IronKey.info': ['shattered', 'items.keys.ironkey.desc'],
  'SkeletonKey.name': ['shattered', 'items.artifacts.skeletonkey.name'],
  'SkeletonKey.info': {
    from: ['remixed', 'SkeletonKey_Info'],
    edits: [
      [
        'Ez a kulcs nagyon komolyan néz ki. A feje koponya alakú. Valószínüleg valami hasonlóan komoly ajtót nyithat.',
        'Ez a kulcs komolynak látszik: a feje koponya alakú. Valószínűleg valami komoly ajtót nyit.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
