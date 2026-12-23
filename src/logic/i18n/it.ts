// Italiano。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 it.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Badges: {
    endorsed: 'Medaglia confermata: {badge}',
    newSuper: 'Nuova super medaglia: {badge}',
    new: 'Nuova medaglia: {badge}',
  },
  GameQueries: {
    itemGone: "L'oggetto non c'è più",
  },
  Journal: {
    wellOfHealth: 'Pozzo della salute',
    wellOfAwareness: 'Pozzo della consapevolezza',
    wellOfTransmutation: 'Pozzo della trasmutazione',
    sacrificialFire: 'Camera sacrificale',
    alchemy: 'Calderone alchemico',
    garden: 'Giardino',
    statue: 'Statua animata',
    ghost: 'Fantasma triste',
    wandmaker: 'Vecchio fabbricante di bacchette',
    troll: 'Fabbro troll',
    imp: 'Diavoletto ambizioso',
  },
  LevelChange: {
    welcome: 'Benvenuto al piano {depth} di Pixel Dungeon!',
    welcomeBack: 'Bentornato al piano {depth} di Pixel Dungeon!',
    nightMode: 'Fai attenzione, il Dungeon è ancora più pericoloso di notte!',
    chasm: 'I tuoi passi rimbombano nel dungeon.',
    water: "Puoi udire l'acqua intorno a te.",
    grass: "C'è un forte odore di vegetazione nell'aria.",
    secrets: "L'atmosfera suggerisce che questo piano nasconde molti segreti.",
  },
} satisfies Translation<typeof en, 'it'>;
