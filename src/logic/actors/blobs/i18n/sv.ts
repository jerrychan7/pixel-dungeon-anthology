// 瑞典语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 sv.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ConfusionGas: {
    tileDesc: 'Här virvlar ett moln av förvirringsgas.',
  },
  Fire: {
    tileDesc: 'Här härjar en eld.',
  },
  Foliage: {
    tileDesc: 'Här och var genomborrar ljusstrålar den underjordiska trädgårdens dunkel.',
  },
  ParalyticGas: {
    tileDesc: 'Här virvlar ett moln av förlamande gas.',
  },
  SacrificialFire: {
    worthy: '”Ditt offer är värdigt...” ',
    unworthy: '”Ditt offer är ovärdigt...” ',
    reward: '”Ditt offer är värdigt, och det är du också!” ',
    tileDesc:
      'Här brinner en offereld. Varje varelse som rör vid elden märks som ett offer till fängelsehålans andar.',
  },
  Marked: {
    name: 'märkt för offer',
  },
  ToxicGas: {
    tileDesc: 'Här virvlar ett moln av grönaktig giftgas.',
    died: 'Du dog av giftig gas..',
  },
  WaterOfAwareness: {
    procced:
      'När du tar en klunk känner du hur kunskap strömmar in i ditt sinne. Nu vet du allt om det du har på dig. Du förnimmer också alla föremål på våningen och känner alla dess hemligheter.',
    tileDesc:
      'Kunskapens kraft strålar från vattnet i denna brunn. Ta en klunk för att avslöja alla hemligheter hos det du har på dig.',
  },
  WaterOfHealth: {
    procced: 'Du dricker en klunk och vips så läker alla dina skador.',
    tileDesc:
      'Hälsans kraft strålar från vattnet i denna brunn. Ta en klunk för att läka dina sår och stilla hungern.',
  },
  WaterOfTransmutation: {
    procced: 'Du dricker en klunk och känner hur något förändras inom dig.',
    tileDesc:
      'Förvandlingens kraft strålar från vattnet i denna brunn. Kasta ett föremål i brunnen för att förvandla det till något annat.',
  },
  Web: {
    tileDesc: 'Allt är täckt av tjocka spindelnät här.',
  },
} satisfies Translation<typeof en, 'sv'>;
