// 匈牙利语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 hu.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ConfusionGas: {
    tileDesc: 'Zavarógáz felhője örvénylik ezen a helyen.',
  },
  Fire: {
    tileDesc: 'Tűz tombol ezen a helyen.',
  },
  Foliage: {
    tileDesc: 'Fénysugarak hatolnak a föld alatti kert homályába.',
  },
  ParalyticGas: {
    tileDesc: 'Bénítógáz kavarog ezen a helyen.',
  },
  SacrificialFire: {
    worthy: '„Az áldozatod méltó...” ',
    unworthy: '„Az áldozatod méltatlan...” ',
    reward: '„Az áldozatod méltó, és te is az vagy!” ',
    tileDesc:
      'Itt az áldozati tűz ég. Minden lény, akit ez a tűz megérint, a kazamata szellemeinek szánt áldozatként lesz megjelölve.',
  },
  Marked: {
    name: 'Áldozatnak jelölve',
  },
  ToxicGas: {
    tileDesc: 'Mérgező gáz zöldes felhője kavarog ezen a helyen.',
    died: 'A mérgező gáztól haltál meg..',
  },
  WaterOfAwareness: {
    procced:
      'Ahogy belekortyolsz, érzed, hogy az elmédbe tudás árad. Most már mindent tudsz a viselt tárgyaidról. Érzed az emelet összes tárgyát is, és ismered minden titkát.',
    tileDesc:
      'A kút vizéből a tudás ereje sugárzik. Igyál egy kortyot, hogy feltáruljon a viselt tárgyaid minden titka.',
  },
  WaterOfHealth: {
    procced: 'Belekortyolva érzed, hogy a sebeid teljesen begyógyulnak.',
    tileDesc:
      'A kút vizéből az egészség ereje sugárzik. Igyál egy kortyot, hogy begyógyuljanak a sebeid és elmúljon az éhséged.',
  },
  WaterOfTransmutation: {
    procced: 'Belekortyolva érzed, hogy valami megváltozik benned.',
    tileDesc:
      'A kút vizéből sugárzik a változás ereje. Dobj bele egy tárgyat és a kút átváltoztatja azt valami mássá.',
  },
  Web: {
    tileDesc: 'Itt mindent vastag pókháló takar.',
  },
} satisfies Translation<typeof en, 'hu'>;
