// de 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 de.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Ring: {
    identify: 'Du kennst diesen Ring ({item}) nun gut genug, um ihn zu identifizieren: {result}.',
    unequipTitle: 'Einen Ring ablegen',
    unequipMessage:
      'Du kannst nur zwei Ringe gleichzeitig tragen. Lege einen deiner angelegten Ringe ab.',
    known: 'Dies ist ein {item}',
    tightens: '{item} schneidet dir schmerzhaft in den Finger',
    broken: '{item} (kaputt)',
    unknownName: '{gem}ring',
    unknownInfo:
      'Dieser metallene Ring ist mit einem großen Juwel ({gem}) verziert, das im Dunkeln glitzert. Was wird passieren, wenn du ihn anlegst?',
    onFinger: '{desc}\n\nAn deinem Finger: {name}.',
    onFingerCursed:
      '{desc}\n\nAn deinem Finger: {name}. Der Ring ist verflucht, du kannst ihn nicht ablegen.',
    lurking: '{desc}\n\nDu spürst einen bösartigen Zauber, der in diesem Ring lauert: {name}.',
    gems: {
      diamond: 'Diamant',
      opal: 'Opal',
      garnet: 'Granat',
      ruby: 'Rubin',
      amethyst: 'Amethyst',
      topaz: 'Topaz',
      onyx: 'Onyx',
      tourmaline: 'Turmalin',
      emerald: 'Smaragd',
      sapphire: 'Saphir',
      quartz: 'Quarz',
      agate: 'Achat',
    },
  },
  RingOfAccuracy: {
    name: 'Ring der Zielgenauigkeit',
    info: 'Dieser Ring erhöht deine Chance den Feind zu treffen.',
  },
  RingOfDetection: {
    name: 'Ring der Entdeckung',
    info: 'Das Tragen dieses Rings ermöglicht es dem Träger, versteckte Geheimnisse - Fallen und geheime Türen - zu erkennen, ohne sich Zeit für die Suche zu nehmen. Verschlechterte Ringe der Entdeckung trüben jedoch deine Sinne und erschweren es, Geheimnisse zu bemerken, selbst wenn du aktiv nach ihnen suchst.',
  },
  RingOfElements: {
    name: 'Ring der Elemente',
    info: 'Dieser Ring bietet Widerstand gegen verschiedene Elemente, wie Feuer, Elektrizität, Gase usw. Außerdem verringert er die Dauer der negativen Auswirkungen.',
  },
  RingOfEvasion: {
    name: 'Ring des Ausweichens',
    info: 'Dieser Ring erhöht deine Chance feindlichen Attacken auszuweichen.',
  },
  RingOfHaggler: {
    name: 'Ring des Feilschers',
    info: 'Eigentlich bietet dieser Ring keinen magischen Effekt, aber er demonstriert jedem Händler, dass der Besitzer des Rings Mitglied der Diebesgilde ist. Normalerweise sind sie froh, einen Rabatt im Austausch für eine vorübergehende Immunitätsgarantie zu gewähren. Eine Aufwertung des Rings bringt keine zusätzlichen Boni.',
  },
  RingOfHaste: {
    name: 'Ring der Eile',
    info: 'Dieser Ring beschleunigt die allgemeine Zeitwahrnehmung des Trägers wodurch jegliche Aktionen ein wenig schneller durchgeführt werden.',
  },
  RingOfHerbalism: {
    name: 'Ring der Kräuterkunde',
    info: 'Dieser Ring erhöht deine Chance Tautropfen und Samen in zertrampeltem Gras zu finden.',
  },
  RingOfMending: {
    name: 'Ring der Heilung',
    info: 'Dieser Ring erhöht die körpereigene Regeneration deiner Gesundheit wodurch sich Wunden schneller schließen. Verschlechterte Ringe hingegen bremsen bzw. stoppen die Regeneration.',
  },
  RingOfPower: {
    name: 'Ring der Kraft',
    info: 'Die Wirkung deiner Zauberstäbe wird durch das vom Ring ausgehende Energiefeld verstärkt. Ein verschlechterter Ring der Kraft schwächt deine Zauberstäbe jedoch erheblich.',
  },
  RingOfSatiety: {
    name: 'Ring der Sättigung',
    info: 'Mit dem Ring der Sättigung kannst du länger ohne Nahrung aushalten. Verschlechterte Ringe haben jedoch den gegenteiligen Effekt.',
  },
  RingOfShadows: {
    name: 'Ring der Schatten',
    info: 'Solange du den Ring der Schatten trägst, werden Gegner deine Anwesenheit später, oder gar nicht bemerken. Verschlechterte Ringe verraten dich jedoch sogar an Gegner die dich ansonsten womöglich nicht entdeckt hätten.',
  },
  RingOfThorns: {
    name: 'Ring der Dornen',
    info: 'Obwohl dieser Ring keine echten Dornen aufweist, wird ein Gegner, der dich angreift, um einen Bruchteil des verursachten Schadens verwundet. Eine Aufwertung dieses Rings bringt keine weiteren Vorteile.',
  },
} satisfies Translation<typeof en, 'de'>;
