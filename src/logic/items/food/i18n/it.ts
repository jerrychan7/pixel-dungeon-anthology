// Italiano。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 it.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ChargrilledMeat: {
    name: 'carne alla griglia',
    info: 'Sembra una bistecca niente male.',
  },
  Food: {
    eaten: 'Il cibo era delizioso!',
    name: 'razione di cibo',
    info: 'Niente di particolare qui: carne essiccata, qualche biscotto... cose così.',
  },
  FrozenCarpaccio: {
    name: 'carpaccio congelato',
    invisible: 'Vedi le tue mani diventare invisibili!',
    harden: 'Senti la pelle indurirsi!',
    refresh: 'Rinfrescante!',
    better: 'Ti senti meglio!',
    info: "È un pezzo di carne cruda congelata. L'unico modo di mangiarla è tagliarla a fettine sottili. E così è sorprendentemente buona.",
  },
  MysteryMeat: {
    name: 'carne misteriosa',
    eaten: 'Questo cibo ha un sapore... strano.',
    hot: 'Oh, è caldo!',
    legs: 'Non ti senti più le gambe!',
    notWell: 'Non ti senti bene.',
    stuffed: 'Sei pieno da scoppiare.',
    info: 'Mangia a tuo rischio e pericolo!',
  },
  OverpricedRation: {
    name: 'razione di cibo troppo cara',
    eaten: 'Quel cibo era ok.',
    info: 'Sembra proprio una normale razione di cibo, ma più piccola.',
  },
  Pasty: {
    name: 'pasty',
    info: 'È un autentico pasty della Cornovaglia con il tradizionale ripieno di manzo e patate.',
  },
} satisfies Translation<typeof en, 'it'>;
