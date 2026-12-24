// pl 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 pl.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ConfusionGas: {
    tileDesc: 'W tym miejscu unosi się chmura dezorientującego gazu.',
  },
  Fire: {
    tileDesc: 'W tym miejscu szaleje pożar.',
  },
  Foliage: {
    tileDesc: 'Promienie światła przenikają mrok podziemnego ogrodu.',
  },
  ParalyticGas: {
    tileDesc: 'W tym miejscu unosi się chmura gazu paraliżującego.',
  },
  SacrificialFire: {
    worthy: '„Twoja ofiara jest godna...” ',
    unworthy: '„Twoja ofiara jest niegodna...” ',
    reward: '„Twoja ofiara jest godna, a więc i ty!” ',
    tileDesc:
      'Płonie tu ogień ofiarny. Każda istota, której dotkną te płomienie, zostaje naznaczona jako ofiara dla duchów lochów.',
  },
  Marked: {
    name: 'piętno ofiary',
  },
  ToxicGas: {
    tileDesc: 'W tym miejscu unosi się zielonkawa chmura toksycznego gazu.',
    died: 'Zabił cię toksyczny gaz...',
  },
  WaterOfAwareness: {
    procced:
      'Bierzesz łyk i czujesz, jak wiedza napełnia twój umysł. Wiesz już wszystko o swoim wyposażeniu. Wyczuwasz też wszystkie przedmioty na tym piętrze i znasz wszystkie jego sekrety.',
    tileDesc:
      'Z wody w tej studni emanuje moc wiedzy. Napij się z niej, aby poznać wszystkie sekrety swojego wyposażenia.',
  },
  WaterOfHealth: {
    procced: 'Bierzesz łyk i czujesz, że twoje rany całkowicie się goją.',
    tileDesc:
      'Z wody w tej studni emanuje moc zdrowia. Napij się z niej, aby uleczyć rany i zaspokoić głód.',
  },
  WaterOfTransmutation: {
    procced: 'Bierzesz łyk i czujesz, że coś się w tobie zmienia.',
    tileDesc:
      'Z wody w tej studni emanuje moc przemiany. Wrzuć do studni przedmiot, aby zmienić go w coś innego.',
  },
  Web: {
    tileDesc: 'Wszystko tu pokrywa gęsta pajęczyna.',
  },
} satisfies Translation<typeof en, 'pl'>;
