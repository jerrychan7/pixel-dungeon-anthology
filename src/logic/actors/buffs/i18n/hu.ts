// 匈牙利语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 hu.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Amok: {
    name: 'ámok',
  },
  Barkskin: {
    name: 'kéregbőr',
  },
  Bleeding: {
    name: 'vérzés',
    death: 'Elvéreztél...',
  },
  Blindness: {
    name: 'elvakított',
  },
  Burning: {
    burnsUp: 'Elégett: {item}!',
    death: 'Halálra égtél...',
    name: 'lángol',
  },
  Charm: {
    name: 'elbájolt',
  },
  Combo: {
    hit: '{count} ütéses kombó!',
    name: 'kombó',
  },
  Cripple: {
    name: 'lerokkant',
  },
  Disguise: {
    warrior: 'harcosnak álcázva',
    mage: 'mágusnak álcázva',
    rogue: 'zsiványnak álcázva',
    huntress: 'vadásznőnek álcázva',
  },
  Frost: {
    name: 'megfagyva',
  },
  Fury: {
    name: 'harag',
  },
  GasesImmunity: {
    name: 'gázokra immunis',
  },
  Hunger: {
    hungry: 'Megéheztél.',
    starving: 'Éhezel!',
    death: 'Éhen haltál...',
    hungryName: 'éhség',
    starvingName: 'éhezés',
  },
  Invisibility: {
    name: 'láthatatlan',
  },
  Levitation: {
    name: 'lebegés',
  },
  Light: {
    name: 'megvilágított',
  },
  MindVision: {
    name: 'belső látás',
  },
  Ooze: {
    killed: '{name} végzett veled...',
    name: 'maró váladék',
  },
  Paralysis: {
    name: 'bénult',
  },
  Poison: {
    name: 'mérgezett',
    death: 'Méreg végzett veled...',
  },
  Rage: {
    name: 'dühtől elvakult',
  },
  Roots: {
    name: 'meggyökerezett',
  },
  Shadows: {
    name: 'beárnyékolt',
  },
  Slow: {
    name: 'lelassított',
  },
  SnipersMark: {
    name: 'célba véve',
  },
  Terror: {
    name: 'rettegés',
  },
  Vertigo: {
    name: 'szédülés',
  },
  Weakness: {
    name: 'legyengítve',
  },
} satisfies Translation<typeof en, 'hu'>;
