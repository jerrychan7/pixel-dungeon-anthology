// 每条匈牙利语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Keyring.name': ['remixed', 'Keyring_Name'],
  'Keyring.info': {
    from: ['remixed', 'Keyring_Info'],
    edits: [
      [
        'Ez egy réz kulcskarika, ami segít abban hogy a kulcsaidat egy helyen külön tudd tárolni a többi dolgodtól.',
        'Ez egy réz kulcskarika, amelyen a kulcsaidat a többi holmidtól külön tarthatod.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollHolder.name': ['shattered', 'items.bags.scrollholder.name'],
  'ScrollHolder.info': ['remixed', 'ScrollHolder_Info'],
  'SeedPouch.name': {
    from: ['remixed', 'SeedPouch_Name'],
    edits: [['mag szütyő', 'magtarisznya']],
    reason: '对照英文改正，未经母语者审校',
  },
  'SeedPouch.info': {
    from: ['remixed', 'SeedPouch_Info'],
    edits: [
      [
        'Ez a kis bársony szütyő lehetővé teszi, hogy bármennyi magot magadnál tudj tartani. Nagyon kényelmes megoldás.',
        'Ebben a kis bársonyzacskóban bármennyi magot tárolhatsz. Nagyon kényelmes.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandHolster.name': {
    from: ['remixed', 'WandHolster_Name'],
    edits: [['Pálcatáska', 'pálcatok']],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandHolster.info': {
    from: ['remixed', 'WandHolster_Info'],
    edits: [
      [
        'Ez a vékony kis tartó valami egzotikus állat bőréből készült. Lehetővé teszi hogy kompakt módon tárolj maximum %d pálcát.',
        'Ez a karcsú tok valamilyen egzotikus állat bőréből készült. Legfeljebb {size} pálcát lehet benne kompaktan hordani.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
