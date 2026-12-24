// de 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 de.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Amok: {
    name: 'Amok',
  },
  Barkskin: {
    name: 'Rindenhaut',
  },
  Bleeding: {
    name: 'blutend',
    death: 'Du bist verblutet...',
  },
  Blindness: {
    name: 'geblendet',
  },
  Burning: {
    burnsUp: '{item} verbrennt!',
    death: 'Du bist verbrannt...',
    name: 'brennend',
  },
  Charm: {
    name: 'betört',
  },
  Combo: {
    hit: '{count}-Treffer-Kombi!',
    name: 'Kombi',
  },
  Cripple: {
    name: 'verkrüppelt',
  },
  Disguise: {
    warrior: 'als Krieger verkleidet',
    mage: 'als Magier verkleidet',
    rogue: 'als Schurke verkleidet',
    huntress: 'als Jägerin verkleidet',
  },
  Frost: {
    name: 'eingefroren',
  },
  Fury: {
    name: 'Wütend',
  },
  GasesImmunity: {
    name: 'immun gegen Gase',
  },
  Hunger: {
    hungry: 'Du hast Hunger.',
    starving: 'Du verhungerst!',
    death: 'Du bist verhungert...',
    hungryName: 'hungrig',
    starvingName: 'verhungernd',
  },
  Invisibility: {
    name: 'unsichtbar',
  },
  Levitation: {
    name: 'schwebend',
  },
  Light: {
    name: 'beleuchtet',
  },
  MindVision: {
    name: 'übersinnliche Wahrnehmung',
  },
  Ooze: {
    killed: '{name} hat dich getötet...',
    name: 'ätzender Schlamm',
  },
  Paralysis: {
    name: 'gelähmt',
  },
  Poison: {
    name: 'vergiftet',
    death: 'Du bist an der Vergiftung gestorben...',
  },
  Rage: {
    name: 'blind vor Wut',
  },
  Roots: {
    name: 'verwurzelt',
  },
  Shadows: {
    name: 'mit den Schatten verschmolzen',
  },
  Slow: {
    name: 'verlangsamt',
  },
  SnipersMark: {
    name: 'anvisiert',
  },
  Terror: {
    name: 'Terror',
  },
  Vertigo: {
    name: 'schwindelig',
  },
  Weakness: {
    name: 'geschwächt',
  },
} satisfies Translation<typeof en, 'de'>;
