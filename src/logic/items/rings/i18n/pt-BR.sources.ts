// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Ring.identify': {
    from: ['remixed', 'Ring_Identify'],
    edits: [
      [
        'agora você está bastante familiarizado com seu %1$s e pode identificá-lo como %2$s.',
        'você já conhece bem este item e o identificou: {result}.',
      ],
      ['item e', 'item ({item}) e'],
    ],
    reason:
      '按术语对照表、对照英文核对意思，改错译、错字和语法；按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Ring.unequipTitle': {
    own: '自译，未经母语者审校',
  },
  'Ring.unequipMessage': {
    own: '自译，未经母语者审校',
  },
  'Ring.known': {
    from: ['shattered', 'items.rings.ring.known'],
    edits: [['Isto é um %s', 'Este item é: {item}']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Ring.tightens': {
    from: ['remixed', 'Ring_Info2'],
    edits: [
      [
        'Seu %s aperta em torno de seu dedo dolorosamente.',
        'este anel aperta seu dedo dolorosamente: {item}',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Ring.broken': {
    own: '自译，未经母语者审校',
  },
  'Ring.unknownName': ['remixed', 'Ring_Name'],
  'Ring.unknownInfo': {
    from: ['remixed', 'Ring_Info'],
    edits: [['jóia de %s', 'joia de {gem}']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Ring.onFinger': {
    own: '自译，未经母语者审校',
  },
  'Ring.onFingerCursed': {
    own: '自译，未经母语者审校',
  },
  'Ring.lurking': ['remixed', 'Ring_Info4'],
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
  'RingOfDetection.info': {
    from: ['remixed', 'RingOfDetection_Info'],
    edits: [
      [
        'este anel permitirá que o usuário note segredos escondidos -armadilhas e portas secretas- sem perder tempo para pesquisar. Anéis de detecção degradados são maçantes para seus sentidos, tornando-o mais difícil de encontrar segredos mesmo quando busca ativamente por eles.',
        'um Anel de Detecção permite notar segredos escondidos - armadilhas e portas secretas - sem perder tempo procurando. Anéis de detecção degradados embotam seus sentidos, tornando mais difícil encontrar segredos mesmo quando você os procura ativamente.',
      ],
    ],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'RingOfElements.name': ['shattered', 'items.rings.ringofelements.name'],
  'RingOfElements.info': ['remixed', 'RingOfElements_Info'],
  'RingOfEvasion.name': ['shattered', 'items.rings.ringofevasion.name'],
  'RingOfEvasion.info': ['remixed', 'RingOfEvasion_Info'],
  'RingOfHaggler.name': ['remixed', 'RingOfHaggler_Name'],
  'RingOfHaggler.info': {
    from: ['remixed', 'RingOfHaggler_Info'],
    edits: [
      ['Guild dos Ladrões. Normalmente, eles tem', 'Guilda dos Ladrões. Normalmente, eles têm'],
      ['Atualizar', 'Aprimorar'],
    ],
    reason:
      '按术语对照表、对照英文核对意思，改错译、错字和语法；按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'RingOfHaste.name': ['shattered', 'items.rings.ringofhaste.name'],
  'RingOfHaste.info': ['remixed', 'RingOfHaste_Info'],
  'RingOfHerbalism.name': ['remixed', 'RingOfHerbalism_Name'],
  'RingOfHerbalism.info': ['remixed', 'RingOfHerbalism_Info'],
  'RingOfMending.name': ['remixed', 'RingOfMending_Name'],
  'RingOfMending.info': {
    from: ['remixed', 'RingOfMending_Info'],
    edits: [['degradadas', 'degradados']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'RingOfPower.name': ['remixed', 'RingOfPower_Name'],
  'RingOfPower.info': {
    from: ['remixed', 'RingOfPower_Info'],
    edits: [
      [
        'a partir deste anel. Anéis de Poder degradados,',
        'deste Anel do Poder. Anéis de poder degradados',
      ],
    ],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'RingOfSatiety.name': ['remixed', 'RingOfSatiety_Name'],
  'RingOfSatiety.info': {
    from: ['remixed', 'RingOfSatiety_Info'],
    edits: [
      [
        'este anel, você pode ficar sem comida por mais tempo. Anéis de Saciedade',
        'um Anel de Saciedade, você pode ficar sem comida por mais tempo. Anéis de saciedade',
      ],
    ],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'RingOfShadows.name': ['remixed', 'RingOfShadows_Name'],
  'RingOfShadows.info': {
    from: ['remixed', 'RingOfShadows_Info'],
    edits: [
      [
        'Inimigos serão menos propensos a notar você se você usar este anel. Anéis das Sobras degradados irão alertar os',
        'Os inimigos terão menos chance de notar você se usar um Anel das Sombras. Anéis das sombras degradados alertarão',
      ],
    ],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'RingOfThorns.name': ['remixed', 'RingOfThorns_Name'],
  'RingOfThorns.info': {
    from: ['remixed', 'RingOfThorns_Info'],
    edits: [
      ['vai se ser', 'será'],
      ['Atualizar', 'Aprimorar'],
    ],
    reason:
      '按术语对照表、对照英文核对意思，改错译、错字和语法；按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
} satisfies TranslationSources<typeof en>;
