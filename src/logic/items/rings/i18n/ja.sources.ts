// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Ring.identify': ['remixed', 'Ring_Identify'],
  'Ring.known': ['shattered', 'items.rings.ring.known'],
  'Ring.tightens': ['remixed', 'Ring_Info2'],
  'Ring.unknownName': {
    from: ['remixed', 'Ring_Name'],
    edits: [
      ['%s リング', '{gem} 指輪'],
      ['} ', '}の'],
    ],
    reason: '按术语表统一称呼和写法；对着英文复读后改正，统一用字、标点和术语',
  },
  'Ring.unknownInfo': ['remixed', 'Ring_Info'],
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
  'Ring.gems.onyx': ['remixed', 'Ring_Gems_6'],
  'Ring.gems.tourmaline': ['remixed', 'Ring_Gems_7'],
  'Ring.gems.emerald': ['remixed', 'Ring_Gems_8'],
  'Ring.gems.sapphire': ['remixed', 'Ring_Gems_9'],
  'Ring.gems.quartz': ['remixed', 'Ring_Gems_10'],
  'Ring.gems.agate': ['remixed', 'Ring_Gems_11'],
  'RingOfAccuracy.name': ['shattered', 'items.rings.ringofaccuracy.name'],
  'RingOfAccuracy.info': {
    from: ['remixed', 'RingOfAccuracy_Info'],
    edits: [['リング', '指輪']],
    reason: '按术语表统一称呼和写法',
  },
  'RingOfDetection.name': {
    from: ['remixed', 'RingOfDetection_Name'],
    edits: [['リング', '指輪']],
    reason: '按术语表统一称呼和写法',
  },
  'RingOfDetection.info': {
    from: ['remixed', 'RingOfDetection_Info'],
    edits: [
      ['リング', '指輪'],
      ['リング', '指輪'],
    ],
    reason: '按术语表统一称呼和写法',
  },
  'RingOfElements.name': ['shattered', 'items.rings.ringofelements.name'],
  'RingOfElements.info': {
    from: ['remixed', 'RingOfElements_Info'],
    edits: [['リング', '指輪']],
    reason: '按术语表统一称呼和写法',
  },
  'RingOfEvasion.name': ['shattered', 'items.rings.ringofevasion.name'],
  'RingOfEvasion.info': {
    from: ['remixed', 'RingOfEvasion_Info'],
    edits: [['リング', '指輪']],
    reason: '按术语表统一称呼和写法',
  },
  'RingOfHaggler.name': {
    from: ['remixed', 'RingOfHaggler_Name'],
    edits: [['リング', '指輪']],
    reason: '按术语表统一称呼和写法',
  },
  'RingOfHaggler.info': {
    from: ['remixed', 'RingOfHaggler_Info'],
    edits: [
      ['店主や行商人にリング', '小売店主や行商人に指輪'],
      ['このリング', 'この指輪'],
      ['このリング', 'この指輪'],
    ],
    reason: '按术语表统一称呼和写法',
  },
  'RingOfHaste.name': ['shattered', 'items.rings.ringofhaste.name'],
  'RingOfHaste.info': {
    from: ['remixed', 'RingOfHaste_Info'],
    edits: [['リング', '指輪']],
    reason: '按术语表统一称呼和写法',
  },
  'RingOfHerbalism.name': {
    from: ['remixed', 'RingOfHerbalism_Name'],
    edits: [['リング', '指輪']],
    reason: '按术语表统一称呼和写法',
  },
  'RingOfHerbalism.info': {
    from: ['remixed', 'RingOfHerbalism_Info'],
    edits: [['リング', '指輪']],
    reason: '按术语表统一称呼和写法',
  },
  'RingOfMending.name': {
    from: ['remixed', 'RingOfMending_Name'],
    edits: [['リング', '指輪']],
    reason: '按术语表统一称呼和写法',
  },
  'RingOfMending.info': {
    from: ['remixed', 'RingOfMending_Info'],
    edits: [
      ['リング', '指輪'],
      ['リング', '指輪'],
    ],
    reason: '按术语表统一称呼和写法；按术语表统一称呼和写法',
  },
  'RingOfPower.name': {
    from: ['remixed', 'RingOfPower_Name'],
    edits: [['リング', '指輪']],
    reason: '按术语表统一称呼和写法',
  },
  'RingOfPower.info': {
    from: ['remixed', 'RingOfPower_Info'],
    edits: [
      ['リング', '指輪'],
      ['リング', '指輪'],
    ],
    reason: '按术语表统一称呼和写法',
  },
  'RingOfSatiety.name': {
    from: ['remixed', 'RingOfSatiety_Name'],
    edits: [['リング', '指輪']],
    reason: '按术语表统一称呼和写法',
  },
  'RingOfSatiety.info': {
    from: ['remixed', 'RingOfSatiety_Info'],
    edits: [
      ['リング', '指輪'],
      ['リング', '指輪'],
    ],
    reason: '按术语表统一称呼和写法',
  },
  'RingOfShadows.name': {
    from: ['remixed', 'RingOfShadows_Name'],
    edits: [['リング', '指輪']],
    reason: '按术语表统一称呼和写法',
  },
  'RingOfShadows.info': {
    from: ['remixed', 'RingOfShadows_Info'],
    edits: [
      ['リング', '指輪'],
      ['リング', '指輪'],
    ],
    reason: '按术语表统一称呼和写法',
  },
  'RingOfThorns.name': {
    from: ['remixed', 'RingOfThorns_Name'],
    edits: [['リング', '指輪']],
    reason: '按术语表统一称呼和写法',
  },
  'RingOfThorns.info': {
    from: ['remixed', 'RingOfThorns_Info'],
    edits: [
      ['リング', '指輪'],
      ['リング', '指輪'],
    ],
    reason: '按术语表统一称呼和写法',
  },
  'Ring.unequipTitle': { own: '自译，未经母语者审校' },
  'Ring.unequipMessage': { own: '自译，未经母语者审校' },
  'Ring.broken': { own: '自译，未经母语者审校' },
  'Ring.onFinger': { own: '自译，未经母语者审校' },
  'Ring.onFingerCursed': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
