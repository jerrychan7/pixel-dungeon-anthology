// Italiano。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 it.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  CorpseDust: {
    name: 'polvere di cadavere',
    info: 'La palla di polvere di cadavere non sembra diversa da un normale batuffolo di polvere. Eppure in qualche modo sai che è meglio liberartene al più presto.',
  },
  DarkGold: {
    name: "minerale d'oro oscuro",
    info: 'Questo metallo è chiamato oscuro non tanto per il suo colore (che non è diverso dal normale oro), ma perché si fonde alla luce del sole, rendendolo inutile in superficie.',
  },
  DriedRose: {
    name: 'rosa essiccata',
    info: 'La rosa si è seccata da tempo, ma chissà come ha conservato tutti i petali.',
  },
  DwarfToken: {
    name: 'gettone nanico',
    info: 'Molti nani e alcune delle loro creazioni più grandi recano con sé questi piccoli pezzi di metallo per chissà quale motivo. Forse sono gioielli o un qualche tipo di identificativo. I nani sono gente strana.',
  },
  PhantomFish: {
    name: 'pesce fantasma',
    invisible: 'Vedi le tue mani diventare invisibili!',
    info: 'Questo minuscolo pesce traslucido si vede a malapena in aria. In acqua diventa praticamente invisibile.',
  },
  Pickaxe: {
    noVein: "Non c'è nessuna vena d'oro oscuro da estrarre vicino a te",
    name: 'piccone',
    info: 'È un attrezzo grande e robusto per spaccare le rocce. Probabilmente si può usare anche come arma.',
  },
  RatSkull: {
    name: 'teschio di ratto gigante',
    info: 'Potrebbe essere un bel trofeo di caccia, ma puzza troppo per appenderlo ad un muro.',
  },
} satisfies Translation<typeof en, 'it'>;
