// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Ring.identify': {
    from: ['remixed', 'Ring_Identify'],
    edits: [
      [
        '你現在對於你的%1$s已經足夠熟悉到可以鑑識它。它是%2$s',
        '你現在對於你的{item}已經足夠熟悉到可以鑑定它。它是{result}',
      ],
    ],
    reason: '按术语表统一称呼和写法',
  },
  'Ring.known': ['shattered', 'items.rings.ring.known'],
  'Ring.tightens': ['remixed', 'Ring_Info2'],
  'Ring.unknownName': ['remixed', 'Ring_Name'],
  'Ring.unknownInfo': ['remixed', 'Ring_Info'],
  'Ring.onFinger': { own: '照简体对应句写：来源由几段拼成的句子不通顺，或意思和原版不符' },
  'Ring.onFingerCursed': { own: '照简体对应句写：来源由几段拼成的句子不通顺，或意思和原版不符' },
  'Ring.lurking': {
    from: ['remixed', 'Ring_Info4'],
    edits: [['s', 's ']],
    reason: '把 Ring_Info4 几段拼成整句',
  },
  'Ring.gems.diamond': ['remixed', 'Ring_Gems_0'],
  'Ring.gems.opal': ['remixed', 'Ring_Gems_1'],
  'Ring.gems.garnet': ['remixed', 'Ring_Gems_2'],
  'Ring.gems.ruby': ['remixed', 'Ring_Gems_3'],
  'Ring.gems.amethyst': ['remixed', 'Ring_Gems_4'],
  'Ring.gems.topaz': ['remixed', 'Ring_Gems_5'],
  'Ring.gems.onyx': {
    from: ['shattered', 'items.rings.ring.onyx'],
    edits: [['戒指', '']],
    reason: '和破碎版戒指名一致，去掉「戒指」',
  },
  'Ring.gems.tourmaline': ['remixed', 'Ring_Gems_7'],
  'Ring.gems.emerald': {
    from: ['shattered', 'items.rings.ring.emerald'],
    edits: [['戒指', '']],
    reason: '和破碎版戒指名一致，去掉「戒指」',
  },
  'Ring.gems.sapphire': ['remixed', 'Ring_Gems_9'],
  'Ring.gems.quartz': ['remixed', 'Ring_Gems_10'],
  'Ring.gems.agate': ['remixed', 'Ring_Gems_11'],
  'RingOfAccuracy.name': ['shattered', 'items.rings.ringofaccuracy.name'],
  'RingOfAccuracy.info': ['remixed', 'RingOfAccuracy_Info'],
  'RingOfDetection.name': ['remixed', 'RingOfDetection_Name'],
  'RingOfDetection.info': {
    from: ['remixed', 'RingOfDetection_Info'],
    edits: [['偵查戒指', '探查之戒']],
    reason: '按术语表统一称呼和写法',
  },
  'RingOfElements.name': ['shattered', 'items.rings.ringofelements.name'],
  'RingOfElements.info': ['remixed', 'RingOfElements_Info'],
  'RingOfEvasion.name': ['shattered', 'items.rings.ringofevasion.name'],
  'RingOfEvasion.info': ['remixed', 'RingOfEvasion_Info'],
  'RingOfHaggler.name': {
    from: ['remixed', 'RingOfHaggler_Name'],
    edits: [['哈格勒戒指', '哈格勒之戒']],
    reason: '按术语表统一称呼和写法',
  },
  'RingOfHaggler.info': {
    from: ['remixed', 'RingOfHaggler_Info'],
    edits: [['通常商人們', '通常店主們']],
    reason: '按术语表统一称呼和写法',
  },
  'RingOfHaste.name': ['shattered', 'items.rings.ringofhaste.name'],
  'RingOfHaste.info': ['remixed', 'RingOfHaste_Info'],
  'RingOfHerbalism.name': ['remixed', 'RingOfHerbalism_Name'],
  'RingOfHerbalism.info': ['remixed', 'RingOfHerbalism_Info'],
  'RingOfMending.name': ['remixed', 'RingOfMending_Name'],
  'RingOfMending.info': {
    from: ['remixed', 'RingOfMending_Info'],
    edits: [['健康', '生命']],
    reason: '按术语表统一称呼和写法',
  },
  'RingOfPower.name': ['remixed', 'RingOfPower_Name'],
  'RingOfPower.info': ['remixed', 'RingOfPower_Info'],
  'RingOfSatiety.name': ['remixed', 'RingOfSatiety_Name'],
  'RingOfSatiety.info': ['remixed', 'RingOfSatiety_Info'],
  'RingOfShadows.name': ['remixed', 'RingOfShadows_Name'],
  'RingOfShadows.info': {
    from: ['remixed', 'RingOfShadows_Info'],
    edits: [['暗影戒指', '暗影之戒']],
    reason: '按术语表统一称呼和写法',
  },
  'RingOfThorns.name': ['remixed', 'RingOfThorns_Name'],
  'RingOfThorns.info': ['remixed', 'RingOfThorns_Info'],
  'Ring.unequipTitle': { own: '自译，未经母语者审校' },
  'Ring.unequipMessage': { own: '自译，未经母语者审校' },
  'Ring.broken': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
