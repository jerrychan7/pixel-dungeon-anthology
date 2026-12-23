// 捷克语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 cs.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Char: {
    name: 'nepřítel',
    youMissed: 'Tvůj útok neprošel. {enemy}: {verb}',
    smbMissed: 'Útok neprošel ({attacker}). {enemy}: {verb}',
    outOfParalysis: '{name}: bolest ruší paralýzu',
    hit: 'Zásah! Útočník: {attacker}, cíl: {defender}',
    kill: 'Zabíjí tě {name}...',
    defeat: 'Vítězství! Vítěz: {attacker}, poražený: {defender}',
    dodged: 'úhyb',
    poisoned: 'otrava',
    amok: 'amok',
    slowed: 'zpomalení',
    mind: 'mysl',
    vision: 'vidění',
    paralysed: 'paralýza',
    frightened: 'vystrašení',
    rooted: 'uvěznění',
    crippled: 'zmrzačení',
    bleeding: 'krvácení',
    dizzy: 'závrať',
    invisible: 'neviditelnost',
  },
} satisfies Translation<typeof en, 'cs'>;
