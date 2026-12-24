// Nederlands。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 nl.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ConfusionGas: {
    tileDesc: 'Hier kolkt een wolk van verwarringsgas.',
  },
  Fire: {
    tileDesc: 'Hier woedt een hevige brand.',
  },
  Foliage: {
    tileDesc: 'Lichtstralen doorboren de duisternis van de ondergrondse tuin.',
  },
  ParalyticGas: {
    tileDesc: 'Hier kolkt een wolk verlammend gas.',
  },
  SacrificialFire: {
    worthy: '"Je offer is waardig..." ',
    unworthy: '"Je offer is onwaardig..." ',
    reward: '"Je offer is waardig, en jij dus ook!" ',
    tileDesc:
      'Hier brandt een offervuur. Elk wezen dat door dit vuur wordt geraakt, wordt gemerkt als offer voor de geesten van de kerker.',
  },
  Marked: {
    name: 'gemerkt',
  },
  ToxicGas: {
    tileDesc: 'Hier kolkt een groenige wolk giftig gas.',
    died: 'Je bent gestorven door giftig gas..',
  },
  WaterOfAwareness: {
    procced:
      'Terwijl je een slok neemt, voel je kennis je geest binnenstromen. Nu weet je alles over je uitrusting. Ook voel je alle voorwerpen op de verdieping en ken je al haar geheimen.',
    tileDesc:
      'Uit het water van deze put straalt de kracht van kennis. Neem er een slok van om alle geheimen van je uitrusting te onthullen.',
  },
  WaterOfHealth: {
    procced: 'Terwijl je een slok neemt, voel je dat je wonden volledig genezen.',
    tileDesc:
      'Uit het water van deze put straalt de kracht van gezondheid. Neem er een slok van om je wonden te genezen en je honger te stillen.',
  },
  WaterOfTransmutation: {
    procced: 'Terwijl je een slok neemt, voel je dat er iets in je verandert.',
    tileDesc:
      'Uit het water van deze put straalt de kracht van verandering. Gooi een voorwerp in de put om het in iets anders te veranderen.',
  },
  Web: {
    tileDesc: 'Alles is bedekt met een dik web.',
  },
} satisfies Translation<typeof en, 'nl'>;
