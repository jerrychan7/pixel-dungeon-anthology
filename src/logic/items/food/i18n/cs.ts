// 捷克语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 cs.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ChargrilledMeat: {
    name: 'Propečené maso',
    info: 'Vypadá jako docela slušný steak.',
  },
  Food: {
    eaten: 'Chutnalo to výborně!',
    name: 'Porce jídla',
    info: 'Nic zvláštního: sušené maso, pár sušenek - podobné věci.',
  },
  FrozenCarpaccio: {
    name: 'Zmražené maso',
    invisible: 'Ruce ti zmizely před očima!',
    harden: 'Cítíš, jak tvá kůže tvrdne!',
    refresh: 'Osvěžující!',
    better: 'Cítíš se lépe!',
    info: 'Kousek zmraženého syrového masa. Jíst se dá jedině tak, že z něj krájíš tenké plátky. A takhle je překvapivě dobrý.',
  },
  MysteryMeat: {
    name: 'Tajemné maso',
    eaten: 'Chutnalo to... zvláštně.',
    hot: 'Ou, je to horké!',
    legs: 'Necítíš své nohy!',
    notWell: 'Není ti příliš dobře.',
    stuffed: 'Cítíš se sytě.',
    info: 'Požití na vlastní riziko!',
  },
  OverpricedRation: {
    name: 'předražená porce jídla',
    eaten: 'Chutnalo to dobře.',
    info: 'Vypadá úplně stejně jako normální balíček jídla, jen je menší.',
  },
  Pasty: {
    name: 'Piroh',
    info: 'Pravý cornwallský piroh s tradiční náplní z hovězího masa a brambor.',
  },
} satisfies Translation<typeof en, 'cs'>;
