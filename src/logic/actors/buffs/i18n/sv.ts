// 瑞典语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 sv.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Amok: {
    name: 'amok',
  },
  Barkskin: {
    name: 'barkhud',
  },
  Bleeding: {
    name: 'blöder',
    death: 'Du förblödde…',
  },
  Blindness: {
    name: 'bländad',
  },
  Burning: {
    burnsUp: 'Brinner upp: {item}!',
    death: 'Du brann ihjäl...',
    name: 'brinner',
  },
  Charm: {
    name: 'tjusad',
  },
  Combo: {
    hit: 'Kombination: {count} träffar!',
    name: 'kombination',
  },
  Cripple: {
    name: 'lemlästad',
  },
  Disguise: {
    warrior: 'utklädd till krigare',
    mage: 'utklädd till magiker',
    rogue: 'utklädd till skurk',
    huntress: 'utklädd till jägare',
  },
  Frost: {
    name: 'frusen',
  },
  Fury: {
    name: 'raseri',
  },
  GasesImmunity: {
    name: 'immun mot gaser',
  },
  Hunger: {
    hungry: 'Du är hungrig.',
    starving: 'Du är utsvulten!',
    death: 'Du svalt till döds…',
    hungryName: 'hungrig',
    starvingName: 'svälter',
  },
  Invisibility: {
    name: 'osynlig',
  },
  Levitation: {
    name: 'svävar',
  },
  Light: {
    name: 'upplyst',
  },
  MindVision: {
    name: 'sinnessyn',
  },
  Ooze: {
    killed: 'Dödad av: {name}…',
    name: 'frätande gyttja',
  },
  Paralysis: {
    name: 'förlamad',
  },
  Poison: {
    name: 'förgiftad',
    death: 'Du dog av giftet…',
  },
  Rage: {
    name: 'blind av ilska',
  },
  Roots: {
    name: 'fastrotad',
  },
  Shadows: {
    name: 'sammansmält med skuggorna',
  },
  Slow: {
    name: 'saktad',
  },
  SnipersMark: {
    name: 'i siktet',
  },
  Terror: {
    name: 'skräck',
  },
  Vertigo: {
    name: 'yrsel',
  },
  Weakness: {
    name: 'försvagad',
  },
} satisfies Translation<typeof en, 'sv'>;
