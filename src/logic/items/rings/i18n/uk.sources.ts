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
    from: ['shattered', 'items.rings.ring.known'],
    edits: [['%s', '{item}']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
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
    own: '自译，未经母语者审校',
  },
  'RingOfAccuracy.info': {
    from: ['remixed', 'RingOfAccuracy_Info'],
    edits: [
      ['покращить ', 'збільшує '],
      ['попасти ', 'влучити '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'RingOfDetection.name': {
    from: ['remixed', 'RingOfDetection_Name'],
    edits: [['Перстень ', 'перстень ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'RingOfDetection.info': {
    own: '自译，未经母语者审校',
  },
  'RingOfElements.name': {
    own: '自译，未经母语者审校',
  },
  'RingOfElements.info': {
    own: '自译，未经母语者审校',
  },
  'RingOfEvasion.name': {
    own: '自译，未经母语者审校',
  },
  'RingOfEvasion.info': {
    from: ['remixed', 'RingOfEvasion_Info'],
    edits: [
      ['збільшить ', 'збільшує '],
      ['ворожої атаки.', 'атаки ворога.'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'RingOfHaggler.name': {
    own: '自译，未经母语者审校',
  },
  'RingOfHaggler.info': {
    own: '自译，未经母语者审校',
  },
  'RingOfHaste.name': {
    from: ['shattered', 'items.rings.ringofhaste.name'],
    edits: [['Перстень ', 'перстень ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'RingOfHaste.info': {
    own: '自译，未经母语者审校',
  },
  'RingOfHerbalism.name': {
    own: '自译，未经母语者审校',
  },
  'RingOfHerbalism.info': ['remixed', 'RingOfHerbalism_Info'],
  'RingOfMending.name': {
    from: ['remixed', 'RingOfMending_Name'],
    edits: [['Перстень ', 'перстень ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'RingOfMending.info': {
    own: '自译，未经母语者审校',
  },
  'RingOfPower.name': {
    own: '自译，未经母语者审校',
  },
  'RingOfPower.info': {
    own: '自译，未经母语者审校',
  },
  'RingOfSatiety.name': {
    own: '自译，未经母语者审校',
  },
  'RingOfSatiety.info': {
    own: '自译，未经母语者审校',
  },
  'RingOfShadows.name': {
    own: '自译，未经母语者审校',
  },
  'RingOfShadows.info': {
    own: '自译，未经母语者审校',
  },
  'RingOfThorns.name': {
    own: '自译，未经母语者审校',
  },
  'RingOfThorns.info': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
