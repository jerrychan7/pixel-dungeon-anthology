// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Ring.identify': ['remixed', 'Ring_Identify'],
  'Ring.unequipTitle': {
    own: '自译，未经母语者审校',
  },
  'Ring.unequipMessage': {
    own: '自译，未经母语者审校',
  },
  'Ring.known': ['shattered', 'items.rings.ring.known'],
  'Ring.tightens': {
    from: ['remixed', 'Ring_Info2'],
    reason: '只差引号和空白',
  },
  'Ring.broken': {
    own: '自译，未经母语者审校',
  },
  'Ring.unknownName': ['remixed', 'Ring_Name'],
  'Ring.unknownInfo': {
    from: ['remixed', 'Ring_Info'],
    edits: [
      [
        '%s que brilla en la oscuridad. ¿Quién sabe que',
        '{gem} que brilla en la oscuridad. ¿Quién sabe qué',
      ],
    ],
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
  'Ring.gems.ruby': {
    from: ['remixed', 'Ring_Gems_3'],
    edits: [['rubí', 'de rubí']],
    reason: '对照英文改语法：填进去的词要接得通',
  },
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
  'RingOfElements.info': {
    from: ['remixed', 'RingOfElements_Info'],
    reason: '只差引号和空白',
  },
  'RingOfEvasion.name': ['shattered', 'items.rings.ringofevasion.name'],
  'RingOfEvasion.info': {
    from: ['remixed', 'RingOfEvasion_Info'],
    reason: '只差引号和空白',
  },
  'RingOfHaggler.name': ['remixed', 'RingOfHaggler_Name'],
  'RingOfHaggler.info': {
    from: ['remixed', 'RingOfHaggler_Info'],
    edits: [
      [
        'vendedores, que el dueño del anillo es miembro de El',
        'vendedores que el dueño del anillo es miembro del',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'RingOfHaste.name': ['shattered', 'items.rings.ringofhaste.name'],
  'RingOfHaste.info': {
    from: ['remixed', 'RingOfHaste_Info'],
    edits: [['mas', 'más']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'RingOfHerbalism.name': ['remixed', 'RingOfHerbalism_Name'],
  'RingOfHerbalism.info': ['remixed', 'RingOfHerbalism_Info'],
  'RingOfMending.name': ['remixed', 'RingOfMending_Name'],
  'RingOfMending.info': {
    from: ['remixed', 'RingOfMending_Info'],
    edits: [['decrecerán', 'disminuirán']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'RingOfPower.name': ['remixed', 'RingOfPower_Name'],
  'RingOfPower.info': {
    from: ['remixed', 'RingOfPower_Info'],
    edits: [['energia que irradia este anillo.', 'energía que irradia este Anillo de Poder.']],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'RingOfSatiety.name': ['remixed', 'RingOfSatiety_Name'],
  'RingOfSatiety.info': ['remixed', 'RingOfSatiety_Info'],
  'RingOfShadows.name': ['remixed', 'RingOfShadows_Name'],
  'RingOfShadows.info': {
    from: ['remixed', 'RingOfShadows_Info'],
    edits: [['este anillo.', 'un Anillo de Sombras.']],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'RingOfThorns.name': ['remixed', 'RingOfThorns_Name'],
  'RingOfThorns.info': ['remixed', 'RingOfThorns_Info'],
} satisfies TranslationSources<typeof en>;
