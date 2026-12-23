// Italiano。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 it.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Boomerang: {
    name: 'boomerang',
    info: 'Lanciato contro un nemico, questo proiettile di legno piatto e ricurvo torna nelle mani di chi lo ha tirato.',
  },
  CurareDart: {
    name: 'dardo al curaro',
    info: "Questi piccoli dardi malefici fanno pochi danni, ma possono paralizzare il bersaglio e lasciarlo inerme e immobile per un po'.",
  },
  Dart: {
    name: 'dardo',
    info: 'Questi semplici aculei di metallo sono bilanciati per volare dritti e pungere la preda con un colpo di polso.',
  },
  IncendiaryDart: {
    name: 'dardo incendiario',
    info: "La punta di ciascuno di questi dardi è fatta per conficcarsi nel bersaglio, mentre i composti instabili legati all'asta esplodono in fiamme vivaci.",
  },
  Javelin: {
    name: 'giavellotto',
    info: "Questa asta di metallo è bilanciata in modo che la punta resti davanti mentre fende l'aria.",
  },
  MissileWeapon: {
    title: 'Arma da lancio',
    yes: 'Sì, so quel che sto facendo',
    no: 'No, ho cambiato idea',
    sure: 'Vuoi davvero equipaggiarla come arma da mischia?',
    average: "\n\nIl danno medio di quest'arma è di {damage} punti per colpo. ",
    encumbered:
      "Poiché non hai abbastanza forza, la precisione e la velocità dei tuoi attacchi con quest'arma ({name}) sono ridotte.",
    strong:
      "Poiché hai forza in eccesso, il danno dei tuoi attacchi con quest'arma ({name}) è aumentato.",
    held: "\n\nImpugni l'arma: {name}.",
  },
  Shuriken: {
    name: 'shuriken',
    info: 'Pezzi di metallo a forma di stella con lame affilatissime che fanno molti danni quando colpiscono. Si possono lanciare a gran velocità.',
  },
  Tamahawk: {
    name: 'tomahawk',
    info: 'Questa scure da lancio non è troppo pesante, ma richiede comunque molta forza per essere usata con efficacia.',
  },
} satisfies Translation<typeof en, 'it'>;
