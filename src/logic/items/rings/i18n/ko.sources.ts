// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Ring.identify': {
    from: ['remixed', 'Ring_Identify'],
    edits: [
      ['당신은 %1$s 에', '%1$s에'],
      [
        '친숙해져서 그것의 정체를 알게 되었다. 그것은 %2$s이다.',
        '익숙해져 감정할 수 있게 되었습니다. 이것은 %2$s입니다.',
      ],
    ],
    reason: '按术语表统一用词；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Ring.unequipTitle': { own: '自译，未经母语者审校' },
  'Ring.unequipMessage': { own: '自译，未经母语者审校' },
  'Ring.known': ['shattered', 'items.rings.ring.known'],
  'Ring.tightens': {
    from: ['remixed', 'Ring_Info2'],
    edits: [['%s 이/가', '%s이(가)']],
    reason: '统一韩语助词写法',
  },
  'Ring.broken': { own: '自译，未经母语者审校' },
  'Ring.unknownName': ['remixed', 'Ring_Name'],
  'Ring.unknownInfo': ['remixed', 'Ring_Info'],
  'Ring.onFinger': { own: '自译，未经母语者审校' },
  'Ring.onFingerCursed': { own: '自译，未经母语者审校' },
  'Ring.lurking': {
    from: ['remixed', 'Ring_Info4'],
    edits: [['%2$s안에 ', '%2$s 안에 ']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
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
  'RingOfAccuracy.info': ['remixed', 'RingOfAccuracy_Info'],
  'RingOfDetection.name': ['remixed', 'RingOfDetection_Name'],
  'RingOfDetection.info': ['remixed', 'RingOfDetection_Info'],
  'RingOfElements.name': ['shattered', 'items.rings.ringofelements.name'],
  'RingOfElements.info': ['remixed', 'RingOfElements_Info'],
  'RingOfEvasion.name': ['shattered', 'items.rings.ringofevasion.name'],
  'RingOfEvasion.info': ['remixed', 'RingOfEvasion_Info'],
  'RingOfHaggler.name': ['remixed', 'RingOfHaggler_Name'],
  'RingOfHaggler.info': {
    from: ['remixed', 'RingOfHaggler_Info'],
    edits: [['상점주인에게', '상점 주인에게']],
    reason: '按术语表统一用词',
  },
  'RingOfHaste.name': ['shattered', 'items.rings.ringofhaste.name'],
  'RingOfHaste.info': ['remixed', 'RingOfHaste_Info'],
  'RingOfHerbalism.name': ['remixed', 'RingOfHerbalism_Name'],
  'RingOfHerbalism.info': ['remixed', 'RingOfHerbalism_Info'],
  'RingOfMending.name': ['remixed', 'RingOfMending_Name'],
  'RingOfMending.info': ['remixed', 'RingOfMending_Info'],
  'RingOfPower.name': ['remixed', 'RingOfPower_Name'],
  'RingOfPower.info': {
    from: ['remixed', 'RingOfPower_Info'],
    edits: [
      ['마법봉이 이', '마법 막대가 이'],
      ['마법봉의', '마법 막대의'],
    ],
    reason: '按术语表统一用词',
  },
  'RingOfSatiety.name': ['remixed', 'RingOfSatiety_Name'],
  'RingOfSatiety.info': ['remixed', 'RingOfSatiety_Info'],
  'RingOfShadows.name': ['remixed', 'RingOfShadows_Name'],
  'RingOfShadows.info': ['remixed', 'RingOfShadows_Info'],
  'RingOfThorns.name': ['remixed', 'RingOfThorns_Name'],
  'RingOfThorns.info': ['remixed', 'RingOfThorns_Info'],
} satisfies TranslationSources<typeof en>;
