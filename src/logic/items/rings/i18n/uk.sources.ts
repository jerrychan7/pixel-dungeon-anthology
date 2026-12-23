// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Ring.identify': {
    own: '自译，未经母语者审校',
  },
  'Ring.unequipTitle': {
    own: '自译，未经母语者审校',
  },
  'Ring.unequipMessage': {
    own: '自译，未经母语者审校',
  },
  'Ring.known': {
    own: '自译，未经母语者审校',
  },
  'Ring.tightens': {
    own: '自译，未经母语者审校',
  },
  'Ring.broken': {
    own: '自译，未经母语者审校',
  },
  'Ring.unknownName': ['remixed', 'Ring_Name'],
  'Ring.unknownInfo': {
    own: '自译，未经母语者审校',
  },
  'Ring.onFinger': {
    own: '自译，未经母语者审校',
  },
  'Ring.onFingerCursed': {
    own: '自译，未经母语者审校',
  },
  'Ring.lurking': {
    own: '自译，未经母语者审校',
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
  'RingOfAccuracy.name': {
    from: ['shattered', 'items.rings.ringofaccuracy.name'],
    edits: [['точності', 'влучності']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'RingOfAccuracy.info': {
    own: '自译，未经母语者审校',
  },
  'RingOfDetection.name': ['remixed', 'RingOfDetection_Name'],
  'RingOfDetection.info': {
    own: '自译，未经母语者审校',
  },
  'RingOfElements.name': {
    from: ['shattered', 'items.rings.ringofelements.name'],
    edits: [['елементів', 'стихій']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'RingOfElements.info': {
    own: '自译，未经母语者审校',
  },
  'RingOfEvasion.name': ['shattered', 'items.rings.ringofevasion.name'],
  'RingOfEvasion.info': {
    own: '自译，未经母语者审校',
  },
  'RingOfHaggler.name': ['remixed', 'RingOfHaggler_Name'],
  'RingOfHaggler.info': {
    own: '自译，未经母语者审校',
  },
  'RingOfHaste.name': ['shattered', 'items.rings.ringofhaste.name'],
  'RingOfHaste.info': {
    own: '自译，未经母语者审校',
  },
  'RingOfHerbalism.name': {
    from: ['remixed', 'RingOfHerbalism_Name'],
    edits: [['травник', 'травництва']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'RingOfHerbalism.info': ['remixed', 'RingOfHerbalism_Info'],
  'RingOfMending.name': ['remixed', 'RingOfMending_Name'],
  'RingOfMending.info': {
    own: '自译，未经母语者审校',
  },
  'RingOfPower.name': ['remixed', 'RingOfPower_Name'],
  'RingOfPower.info': {
    own: '自译，未经母语者审校',
  },
  'RingOfSatiety.name': ['remixed', 'RingOfSatiety_Name'],
  'RingOfSatiety.info': {
    own: '自译，未经母语者审校',
  },
  'RingOfShadows.name': ['remixed', 'RingOfShadows_Name'],
  'RingOfShadows.info': {
    own: '自译，未经母语者审校',
  },
  'RingOfThorns.name': ['remixed', 'RingOfThorns_Name'],
  'RingOfThorns.info': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
