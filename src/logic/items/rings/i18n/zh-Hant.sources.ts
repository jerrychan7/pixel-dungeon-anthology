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
      ['t}', 't}。'],
    ],
    reason: '按术语表统一称呼和写法；对着英文复读后改正，统一用字、标点和术语',
  },
  'Ring.known': ['shattered', 'items.rings.ring.known'],
  'Ring.tightens': {
    from: ['remixed', 'Ring_Info2'],
    edits: [
      ['您的%s緊緊箍著您的手指，使您疼痛無比！', '你的{item}緊緊箍著你的手指，使你疼痛無比！'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Ring.unknownName': ['remixed', 'Ring_Name'],
  'Ring.unknownInfo': ['remixed', 'Ring_Info'],
  'Ring.onFinger': {
    own: '照简体对应句写：来源由几段拼成的句子不通顺，或意思和原版不符，未经母语者审校',
  },
  'Ring.onFingerCursed': {
    own: '照简体对应句写：来源由几段拼成的句子不通顺，或意思和原版不符，未经母语者审校',
  },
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
  'RingOfAccuracy.info': {
    from: ['remixed', 'RingOfAccuracy_Info'],
    edits: [['加您', '加你']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'RingOfDetection.name': ['remixed', 'RingOfDetection_Name'],
  'RingOfDetection.info': {
    from: ['remixed', 'RingOfDetection_Info'],
    edits: [
      ['偵查戒指', '探查之戒'],
      [
        '戴上這枚戒指，佩戴者就可更容易發現隱藏陷阱和密室之門無需花費額外時間進行搜索。當探查之戒降級會使您的感覺變鈍，即使主動搜索秘密也很難發現它們。',
        '戴上這枚戒指，佩戴者無需花時間搜索就能發現隱藏的秘密——陷阱和暗門。降級的探查之戒會讓感官變遲鈍，即使主動搜索也更難發現秘密。',
      ],
    ],
    reason: '按术语表统一称呼和写法；对着英文复读后改正，统一用字、标点和术语',
  },
  'RingOfElements.name': ['shattered', 'items.rings.ringofelements.name'],
  'RingOfElements.info': ['remixed', 'RingOfElements_Info'],
  'RingOfEvasion.name': ['shattered', 'items.rings.ringofevasion.name'],
  'RingOfEvasion.info': ['remixed', 'RingOfEvasion_Info'],
  'RingOfHaggler.name': {
    from: ['remixed', 'RingOfHaggler_Name'],
    edits: [
      ['哈格勒戒指', '哈格勒之戒'],
      ['哈格勒', '議價'],
    ],
    reason: '按术语表统一称呼和写法；对着英文复读后改正，统一用字、标点和术语',
  },
  'RingOfHaggler.info': {
    from: ['remixed', 'RingOfHaggler_Info'],
    edits: [['通常商人們', '通常店主們']],
    reason: '按术语表统一称呼和写法',
  },
  'RingOfHaste.name': ['shattered', 'items.rings.ringofhaste.name'],
  'RingOfHaste.info': ['remixed', 'RingOfHaste_Info'],
  'RingOfHerbalism.name': ['remixed', 'RingOfHerbalism_Name'],
  'RingOfHerbalism.info': {
    from: ['remixed', 'RingOfHerbalism_Info'],
    edits: [['了您', '了你']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'RingOfMending.name': {
    from: ['remixed', 'RingOfMending_Name'],
    edits: [['愈合', '癒合']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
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
    edits: [
      ['暗影戒指', '暗影之戒'],
      ['果您', '果你'],
      ['到您', '到你'],
      ['到您', '到你'],
    ],
    reason: '按术语表统一称呼和写法；对着英文复读后改正，统一用字、标点和术语',
  },
  'RingOfThorns.name': ['remixed', 'RingOfThorns_Name'],
  'RingOfThorns.info': ['remixed', 'RingOfThorns_Info'],
  'Ring.unequipTitle': { own: '自译，未经母语者审校' },
  'Ring.unequipMessage': { own: '自译，未经母语者审校' },
  'Ring.broken': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
