// 匈牙利语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 hu.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ChargrilledMeat: {
    name: 'rostélyos hús',
    info: 'Rendes sült húsnak tűnik.',
  },
  Food: {
    eaten: 'Ez finom volt!',
    name: 'ételcsomag',
    info: 'Semmi különös nincs benne: szárított hús, egy kis keksz - ilyesmi.',
  },
  FrozenCarpaccio: {
    name: 'fagyott carpaccio',
    invisible: 'Látod, ahogy a kezeid láthatatlanná válnak!',
    harden: 'Érzed, hogy megkeményedik a bőröd!',
    refresh: 'Frissítő!',
    better: 'Jobban érzed magad!',
    info: 'Egy darab fagyasztott nyers hús. Csak vékony szeletekre vágva lehet megenni, úgy viszont meglepően finom.',
  },
  MysteryMeat: {
    name: 'ismeretlen hús',
    eaten: 'Az étel... fura ízű volt.',
    hot: 'Hűha, ez csípős!',
    legs: 'Nem érzed a lábad!',
    notWell: 'Nem érzed jól magad.',
    stuffed: 'Tele vagy.',
    info: 'Saját felelősségedre fogyaszd!',
  },
  OverpricedRation: {
    name: 'túlárazott ételadag',
    eaten: 'Ez az étel rendben volt.',
    info: 'Épp úgy néz ki, mint a közönséges ételcsomag, csak kisebb.',
  },
  Pasty: {
    name: 'pástétom',
    info: 'Eredeti cornwalli pástétom, hagyományos marhahús- és krumplitöltelékkel.',
  },
} satisfies Translation<typeof en, 'hu'>;
