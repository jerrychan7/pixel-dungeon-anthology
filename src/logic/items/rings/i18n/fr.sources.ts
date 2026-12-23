// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Ring.identify': {
    from: ['remixed', 'Ring_Identify'],
    edits: [
      [
        "vous êtes assez familiarisé avec votre %1$s pour l'identifier. C'est %2$s",
        "connaissez maintenant assez bien cet anneau ({item}) pour l'identifier : {result}",
      ],
    ],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'Ring.unequipTitle': {
    own: '自译，未经母语者审校',
  },
  'Ring.unequipMessage': {
    own: '自译，未经母语者审校',
  },
  'Ring.known': {
    from: ['shattered', 'items.rings.ring.known'],
    edits: [[' une %s', ' : {item}']],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'Ring.tightens': {
    from: ['remixed', 'Ring_Info2'],
    edits: [['Votre %s', '{item}']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Ring.broken': {
    own: '自译，未经母语者审校',
  },
  'Ring.unknownName': {
    from: ['remixed', 'Ring_Name'],
    edits: [['anneau de %s', 'anneau %s']],
    reason: '对照英文改语法：填进去的词要接得通',
  },
  'Ring.unknownInfo': {
    from: ['remixed', 'Ring_Info'],
    edits: [
      [
        '%s qui scintille dans les ténèbres. Qui sait quels effets cela peut avoir mis au doigt ',
        '{gem} qui scintille dans les ténèbres. Qui sait quels effets cela peut avoir mis au doigt ',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Ring.onFinger': {
    own: '自译，未经母语者审校',
  },
  'Ring.onFingerCursed': {
    own: '自译，未经母语者审校',
  },
  'Ring.lurking': {
    from: ['remixed', 'Ring_Info4'],
    edits: [
      [
        "%1$s Vous ressentez une magie maléfique cachée dans l'%2$s",
        '{desc}\n\nVous ressentez une magie maléfique cachée dans cet anneau : {name}',
      ],
    ],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'Ring.gems.diamond': {
    from: ['remixed', 'Ring_Gems_0'],
    edits: [['diamant', 'de diamant']],
    reason: '对照英文改语法：填进去的词要接得通',
  },
  'Ring.gems.opal': {
    from: ['remixed', 'Ring_Gems_1'],
    edits: [['opale', "d'opale"]],
    reason: '对照英文改语法：填进去的词要接得通',
  },
  'Ring.gems.garnet': {
    from: ['remixed', 'Ring_Gems_2'],
    edits: [['grenat', 'de grenat']],
    reason: '对照英文改语法：填进去的词要接得通',
  },
  'Ring.gems.ruby': {
    from: ['remixed', 'Ring_Gems_3'],
    edits: [['rubis', 'de rubis']],
    reason: '对照英文改语法：填进去的词要接得通',
  },
  'Ring.gems.amethyst': {
    from: ['remixed', 'Ring_Gems_4'],
    edits: [['améthyste', "d'améthyste"]],
    reason: '对照英文改语法：填进去的词要接得通',
  },
  'Ring.gems.topaz': {
    from: ['remixed', 'Ring_Gems_5'],
    edits: [['topaze', 'de topaze']],
    reason: '对照英文改语法：填进去的词要接得通',
  },
  'Ring.gems.onyx': {
    from: ['remixed', 'Ring_Gems_6'],
    edits: [['onyx', "d'onyx"]],
    reason: '对照英文改语法：填进去的词要接得通',
  },
  'Ring.gems.tourmaline': {
    from: ['remixed', 'Ring_Gems_7'],
    edits: [['tourmaline', 'de tourmaline']],
    reason: '对照英文改语法：填进去的词要接得通',
  },
  'Ring.gems.emerald': {
    from: ['remixed', 'Ring_Gems_8'],
    edits: [['émeraude', "d'émeraude"]],
    reason: '对照英文改语法：填进去的词要接得通',
  },
  'Ring.gems.sapphire': {
    from: ['remixed', 'Ring_Gems_9'],
    edits: [['saphir', 'de saphir']],
    reason: '对照英文改语法：填进去的词要接得通',
  },
  'Ring.gems.quartz': {
    from: ['remixed', 'Ring_Gems_10'],
    edits: [['quartz', 'de quartz']],
    reason: '对照英文改语法：填进去的词要接得通',
  },
  'Ring.gems.agate': {
    from: ['remixed', 'Ring_Gems_11'],
    edits: [['agate', "d'agate"]],
    reason: '对照英文改语法：填进去的词要接得通',
  },
  'RingOfAccuracy.name': {
    from: ['shattered', 'items.rings.ringofaccuracy.name'],
    edits: [['bague', 'anneau']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'RingOfAccuracy.info': ['remixed', 'RingOfAccuracy_Info'],
  'RingOfDetection.name': ['remixed', 'RingOfDetection_Name'],
  'RingOfDetection.info': {
    from: ['remixed', 'RingOfDetection_Info'],
    edits: [
      [
        'Les anneaux de détection dégradés engourdiront vos sens, rendant la détection des pièges et des portes cachées plus difficiles',
        'Un anneau de détection dégradé engourdira vos sens, rendant la détection des pièges et des portes cachées plus difficile',
      ],
    ],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'RingOfElements.name': {
    from: ['shattered', 'items.rings.ringofelements.name'],
    edits: [['bague', 'anneau']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'RingOfElements.info': ['remixed', 'RingOfElements_Info'],
  'RingOfEvasion.name': {
    from: ['shattered', 'items.rings.ringofevasion.name'],
    edits: [['bague', 'anneau']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'RingOfEvasion.info': ['remixed', 'RingOfEvasion_Info'],
  'RingOfHaggler.name': ['remixed', 'RingOfHaggler_Name'],
  'RingOfHaggler.info': ['remixed', 'RingOfHaggler_Info'],
  'RingOfHaste.name': {
    from: ['shattered', 'items.rings.ringofhaste.name'],
    edits: [['bague', 'anneau']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'RingOfHaste.info': ['remixed', 'RingOfHaste_Info'],
  'RingOfHerbalism.name': ['remixed', 'RingOfHerbalism_Name'],
  'RingOfHerbalism.info': ['remixed', 'RingOfHerbalism_Info'],
  'RingOfMending.name': ['remixed', 'RingOfMending_Name'],
  'RingOfMending.info': ['remixed', 'RingOfMending_Info'],
  'RingOfPower.name': ['remixed', 'RingOfPower_Name'],
  'RingOfPower.info': {
    from: ['remixed', 'RingOfPower_Info'],
    edits: [['Les anneaux de pouvoir dégradés vont', 'Un Anneau de pouvoir dégradé va']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'RingOfSatiety.name': ['remixed', 'RingOfSatiety_Name'],
  'RingOfSatiety.info': {
    from: ['remixed', 'RingOfSatiety_Info'],
    edits: [['Les anneaux de satiété dégradés auront', 'Un Anneau de satiété dégradé aura']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'RingOfShadows.name': ['remixed', 'RingOfShadows_Name'],
  'RingOfShadows.info': {
    from: ['remixed', 'RingOfShadows_Info'],
    edits: [
      [
        'ténèbres dégradés vous feront remarquer par des ennemis qui en temps normal ne vous auraient pas vus.',
        'ombres dégradés vous feront remarquer par des ennemis qui, en temps normal, ne vous remarqueraient pas.',
      ],
    ],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'RingOfThorns.name': ['remixed', 'RingOfThorns_Name'],
  'RingOfThorns.info': {
    from: ['remixed', 'RingOfThorns_Info'],
    edits: [
      [
        'de donne pas de vraies épines, un ennemi qui vous attaque sera lui ',
        'ne donne pas de vraies épines, un ennemi qui vous attaque sera lui-',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
} satisfies TranslationSources<typeof en>;
