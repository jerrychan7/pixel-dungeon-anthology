// es 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 es.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Amok: {
    name: 'locura',
  },
  Barkskin: {
    name: 'piel de roble',
  },
  Bleeding: {
    name: 'sangrando',
    death: 'Te has desangrado hasta morir...',
  },
  Blindness: {
    name: 'cegado',
  },
  Burning: {
    burnsUp: '¡{item} se quema!',
    death: 'Te has quemado hasta la muerte...',
    name: 'ardiendo',
  },
  Charm: {
    name: 'encantado',
  },
  Combo: {
    hit: '¡Combo de {count} golpes!',
    name: 'combo',
  },
  Cripple: {
    name: 'lisiado',
  },
  Disguise: {
    warrior: 'disfraz de guerrero',
    mage: 'disfraz de mago',
    rogue: 'disfraz de pícaro',
    huntress: 'disfraz de cazadora',
  },
  Frost: {
    name: 'congelado',
  },
  Fury: {
    name: 'Furia',
  },
  GasesImmunity: {
    name: 'Inmune a los gases',
  },
  Hunger: {
    hungry: 'Tienes hambre.',
    starving: '¡Te mueres de hambre!',
    death: 'Moriste de hambre...',
    hungryName: 'hambriento',
    starvingName: 'famélico',
  },
  Invisibility: {
    name: 'Invisible',
  },
  Levitation: {
    name: 'levitando',
  },
  Light: {
    name: 'iluminado',
  },
  MindVision: {
    name: 'visión mental',
  },
  Ooze: {
    killed: '{name} te ha matado...',
    name: 'cieno cáustico',
  },
  Paralysis: {
    name: 'paralizado',
  },
  Poison: {
    name: 'envenenado',
    death: 'Has muerto por envenenamiento...',
  },
  Rage: {
    name: 'Cegado por la ira',
  },
  Roots: {
    name: 'enraizado',
  },
  Shadows: {
    name: 'fundido con las sombras',
  },
  Slow: {
    name: 'ralentizado',
  },
  SnipersMark: {
    name: 'En el punto de mira',
  },
  Terror: {
    name: 'Terror',
  },
  Vertigo: {
    name: 'vértigo',
  },
  Weakness: {
    name: 'debilitado',
  },
} satisfies Translation<typeof en, 'es'>;
