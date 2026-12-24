// 捷克语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 cs.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Amok: {
    name: 'Amok',
  },
  Barkskin: {
    name: 'Zdřevnatění',
  },
  Bleeding: {
    name: 'Krvácení',
    death: 'Zabilo tě vykrvácení...',
  },
  Blindness: {
    name: 'Oslepení',
  },
  Burning: {
    burnsUp: 'Shořel ti předmět: {item}!',
    death: 'Zabil tě oheň...',
    name: 'Hoření',
  },
  Charm: {
    name: 'Okouzlení',
  },
  Combo: {
    hit: 'Kombo! Zásahů: {count}',
    name: 'Kombo',
  },
  Cripple: {
    name: 'Zmrzačení',
  },
  Disguise: {
    warrior: 'Převlek za válečníka',
    mage: 'Převlek za mága',
    rogue: 'Převlek za zloděje',
    huntress: 'Převlek za lovkyni',
  },
  Frost: {
    name: 'Zmrazení',
  },
  Fury: {
    name: 'Zuřivost',
  },
  GasesImmunity: {
    name: 'Imunita vůči plynům',
  },
  Hunger: {
    hungry: 'Máš hlad.',
    starving: 'Umíráš hlady!',
    death: 'Zabil tě hlad...',
    hungryName: 'Hlad',
    starvingName: 'Hladovění',
  },
  Invisibility: {
    name: 'Neviditelnost',
  },
  Levitation: {
    name: 'Levitace',
  },
  Light: {
    name: 'Osvětlení',
  },
  MindVision: {
    name: 'Vidění mysli',
  },
  Ooze: {
    killed: 'Zabíjí tě {name}...',
    name: 'Žíravý sliz',
  },
  Paralysis: {
    name: 'Paralýza',
  },
  Poison: {
    name: 'Otrava',
    death: 'Zabil tě jed...',
  },
  Rage: {
    name: 'Zaslepení zuřivostí',
  },
  Roots: {
    name: 'Uvěznění',
  },
  Shadows: {
    name: 'Splynutí se stíny',
  },
  Slow: {
    name: 'Zpomalení',
  },
  SnipersMark: {
    name: 'Na mušce',
  },
  Terror: {
    name: 'Hrůza',
  },
  Vertigo: {
    name: 'Závrať',
  },
  Weakness: {
    name: 'Oslabení',
  },
} satisfies Translation<typeof en, 'cs'>;
