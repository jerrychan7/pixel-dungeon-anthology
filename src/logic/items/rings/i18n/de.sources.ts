// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Ring.identify': {
    from: ['remixed', 'Ring_Identify'],
    edits: [
      [
        'bist nun vertraut genug mit deinem %1$s, um ihn zu identifizieren. Es ist ein %2$s',
        'kennst diesen Ring ({item}) nun gut genug, um ihn zu identifizieren: {result}',
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Ring.unequipTitle': {
    own: '自译，未经母语者审校',
  },
  'Ring.unequipMessage': {
    own: '自译，未经母语者审校',
  },
  'Ring.known': ['shattered', 'items.rings.ring.known'],
  'Ring.tightens': {
    from: ['remixed', 'Ring_Info2'],
    edits: [
      [
        'Dein %s schneidet sich schmerzhaft ins Fleisch deines Fingers',
        '{item} schneidet dir schmerzhaft in den Finger',
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Ring.broken': {
    own: '自译，未经母语者审校',
  },
  'Ring.unknownName': ['remixed', 'Ring_Name'],
  'Ring.unknownInfo': {
    from: ['remixed', 'Ring_Info'],
    edits: [
      [
        '%s Juwel verziert, der im Dunkeln glitzert. Was wird passieren',
        'Juwel ({gem}) verziert, das im Dunkeln glitzert. Was wird passieren,',
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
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
        '%1$s Man spürt einen bösartigen Zauber, der in diesem %2$s lauert',
        '{desc}\n\nDu spürst einen bösartigen Zauber, der in diesem Ring lauert: {name}',
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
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
    edits: [[' den Feind', ', den Gegner']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'RingOfDetection.name': ['remixed', 'RingOfDetection_Name'],
  'RingOfDetection.info': {
    from: ['remixed', 'RingOfDetection_Info'],
    edits: [['Sie aktiv nach ihnen suchen', 'du aktiv nach ihnen suchst']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'RingOfElements.name': ['shattered', 'items.rings.ringofelements.name'],
  'RingOfElements.info': ['remixed', 'RingOfElements_Info'],
  'RingOfEvasion.name': ['shattered', 'items.rings.ringofevasion.name'],
  'RingOfEvasion.info': {
    from: ['remixed', 'RingOfEvasion_Info'],
    edits: [['ce', 'ce,']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'RingOfHaggler.name': ['remixed', 'RingOfHaggler_Name'],
  'RingOfHaggler.info': {
    from: ['remixed', 'RingOfHaggler_Info'],
    edits: [['Ladenbesitzern und Verkäufern', 'jedem Händler']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'RingOfHaste.name': ['shattered', 'items.rings.ringofhaste.name'],
  'RingOfHaste.info': {
    from: ['remixed', 'RingOfHaste_Info'],
    edits: [
      [
        'ie allgemeine Zeitwahrnehmung des Trägers wodurch jegliche Aktionen ein wenig schneller durchgeführt werden',
        'en Zeitfluss des Trägers, sodass er alle Aktionen ein wenig schneller ausführt',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'RingOfHerbalism.name': ['remixed', 'RingOfHerbalism_Name'],
  'RingOfHerbalism.info': {
    from: ['remixed', 'RingOfHerbalism_Info'],
    edits: [['ce', 'ce,']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'RingOfMending.name': ['remixed', 'RingOfMending_Name'],
  'RingOfMending.info': {
    from: ['remixed', 'RingOfMending_Info'],
    edits: [['n Regenerationskräfte', ' Regeneration deiner Gesundheit,']],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'RingOfPower.name': ['remixed', 'RingOfPower_Name'],
  'RingOfPower.info': {
    from: ['remixed', 'RingOfPower_Info'],
    edits: [
      [
        'erden durch das vom Ring ausgehende Energiefeld verstärkt. Verschlechterte Ringe der Kraft schwächen deine Zauberstäbe jedoch erhebli',
        'ird durch das vom Ring ausgehende Energiefeld verstärkt. Ein verschlechterter Ring der Kraft schwächt deine Zauberstäbe jedo',
      ],
    ],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'RingOfSatiety.name': ['remixed', 'RingOfSatiety_Name'],
  'RingOfSatiety.info': {
    from: ['remixed', 'RingOfSatiety_Info'],
    edits: [['iesem Ri', 'em Ring der Sättigu']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'RingOfShadows.name': ['remixed', 'RingOfShadows_Name'],
  'RingOfShadows.info': {
    from: ['remixed', 'RingOfShadows_Info'],
    edits: [
      [
        'iesen Ring trägst, werden Gegner deine Anwesenheit später, oder gar nicht bemerken. Verschlechterte Ringe verraten dich jedoch sogar an Gegner',
        'en Ring der Schatten trägst, werden Gegner deine Anwesenheit später oder gar nicht bemerken. Verschlechterte Ringe verraten dich jedoch sogar an Gegner,',
      ],
    ],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'RingOfThorns.name': {
    from: ['remixed', 'RingOfThorns_Name'],
    edits: [['d', 'g']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'RingOfThorns.info': {
    from: ['remixed', 'RingOfThorns_Info'],
    edits: [['weiter', 'zusätzlich']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
} satisfies TranslationSources<typeof en>;
