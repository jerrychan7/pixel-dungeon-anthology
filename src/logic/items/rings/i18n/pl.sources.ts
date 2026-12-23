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
    edits: [['%s.', '{item}']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Ring.tightens': {
    own: '自译，未经母语者审校',
  },
  'Ring.broken': {
    own: '自译，未经母语者审校',
  },
  'Ring.unknownName': {
    from: ['remixed', 'Ring_Name'],
    edits: [],
    reason: '首尾空白照英文',
  },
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
  'Ring.gems.opal': {
    own: '自译，未经母语者审校',
  },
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
    edits: [['na trafienie ', 'trafienia ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'RingOfDetection.name': {
    own: '自译，未经母语者审校',
  },
  'RingOfDetection.info': {
    own: '自译，未经母语者审校',
  },
  'RingOfElements.name': ['shattered', 'items.rings.ringofelements.name'],
  'RingOfElements.info': {
    from: ['remixed', 'RingOfElements_Info'],
    edits: [
      ['zapewnia ', 'daje '],
      ['rodzaje żywiołów, takich ', 'żywioły, takie '],
      ['Zmniejsza również działanie ', 'Skraca też czas działania '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'RingOfEvasion.name': ['shattered', 'items.rings.ringofevasion.name'],
  'RingOfEvasion.info': {
    from: ['remixed', 'RingOfEvasion_Info'],
    edits: [['na udany unik ataku ', 'uniku przed atakiem ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'RingOfHaggler.name': {
    own: '自译，未经母语者审校',
  },
  'RingOfHaggler.info': {
    own: '自译，未经母语者审校',
  },
  'RingOfHaste.name': ['shattered', 'items.rings.ringofhaste.name'],
  'RingOfHaste.info': {
    own: '自译，未经母语者审校',
  },
  'RingOfHerbalism.name': {
    own: '自译，未经母语者审校',
  },
  'RingOfHerbalism.info': {
    from: ['remixed', 'RingOfHerbalism_Info'],
    edits: [
      ['na zebranie Rosy ', 'zebrania rosy '],
      ['ze stratowanej ', 'z podeptanej '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'RingOfMending.name': {
    own: '自译，未经母语者审校',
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
  'RingOfSatiety.info': ['remixed', 'RingOfSatiety_Info'],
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
