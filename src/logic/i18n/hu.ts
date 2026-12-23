// 匈牙利语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 hu.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Badges: {
    endorsed: 'Medál elismerve: {badge}',
    newSuper: 'Új szupermedál: {badge}',
    new: 'Új medál: {badge}',
  },
  GameQueries: {
    itemGone: 'A tárgy eltűnt',
  },
  Journal: {
    wellOfHealth: 'gyógykút',
    wellOfAwareness: 'éberség kútja',
    wellOfTransmutation: 'átalakulás kútja',
    sacrificialFire: 'Áldozati kamra',
    alchemy: 'Alkimista üst',
    garden: 'kert',
    statue: 'élő szobor',
    ghost: 'bánatos kísértet',
    wandmaker: 'öreg pálcakészítő',
    troll: 'troll kovács',
    imp: 'törekvő törpeördög',
  },
  LevelChange: {
    welcome: 'Üdvözöl a Pixel Dungeon {depth}. emelete!',
    welcomeBack: 'Újra üdvözöl a Pixel Dungeon {depth}. emelete!',
    nightMode: 'Légy óvatos, mert a kazamata éjszaka még veszélyesebb!',
    chasm: 'A lépteid visszhangoznak a kazamatában.',
    water: 'Vízcsobogást hallasz magad körül.',
    grass: 'Növényillat terjeng a levegőben.',
    secrets: 'A hely hangulata azt sugallja, hogy számos rejtett titok van ezen az emeleten.',
  },
} satisfies Translation<typeof en, 'hu'>;
