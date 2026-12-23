// Nederlands。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 nl.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  describeCell: {
    crystalChest: 'Kristallen kist',
    inside:
      'Je ziet erin iets liggen ({item}), maar om de kist te openen heb je een gouden sleutel nodig.',
    unknown: 'Je weet niet wat daar is.',
    nothing: 'Hier is niets.',
    sale: 'TE KOOP: {item} - {price}g',
    chest: 'Kist',
    lockedChest: 'Afgesloten kist',
    tomb: 'Graftombe',
    skeleton: 'Skeletresten',
    wontKnow: 'Je weet pas wat erin zit als je het opent!',
    owner:
      'Deze oude graftombe kan iets nuttigs bevatten, maar de eigenaar heeft zeker bezwaar tegen het controleren.',
    remains:
      'Dit is alles wat er over is van een van je voorgangers. Misschien is het de moeite waard om te controleren op waardevolle spullen.',
    needKey:
      'Je weet pas wat erin zit als je het opent! Maar om hem te openen heb je een gouden sleutel nodig.',
    mobStatus: '{status}.',
  },
  heroSheet: {
    title: '{className}, niveau {level}',
  },
} satisfies Translation<typeof en, 'nl'>;
