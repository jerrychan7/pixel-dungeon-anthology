// Italiano。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 it.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Keyring: {
    name: 'portachiavi',
    info: 'Questo è un portachiavi in rame, che ti permette di tenere tutte le tue chiavi separatamente dal resto dei tuoi averi.',
  },
  ScrollHolder: {
    name: 'tubo portapergamene',
    info: 'Puoi mettere un numero qualsiasi di pergamene in questo contenitore tubulare. Risparmia spazio nel tuo zaino e protegge le pergamene dal fuoco.',
  },
  SeedPouch: {
    name: 'sacchetto dei semi',
    info: 'Questo piccolo contenitore in velluto ti permette di conservare un numero qualsiasi di semi al suo interno. Molto comodo.',
  },
  WandHolster: {
    name: 'custodia per bacchette',
    info: 'Questa sottile custodia è fatta con la pelle di un animale esotico. Permette di portare comodamente fino a {size} bacchette.',
  },
} satisfies Translation<typeof en, 'it'>;
