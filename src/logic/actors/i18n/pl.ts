// pl 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 pl.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Char: {
    name: 'potwór',
    youMissed: 'Pudło! {enemy}: {verb}',
    smbMissed: '{attacker} chybia. {enemy}: {verb}',
    outOfParalysis: '{name}: ból przerywa paraliż',
    hit: '{attacker} trafia. Cel: {defender}',
    kill: '{name}: to on cię zabija...',
    defeat: '{attacker} zwycięża! Pokonany przeciwnik: {defender}',
    dodged: 'unik',
    poisoned: 'zatrucie',
    amok: 'amok',
    slowed: 'spowolnienie',
    mind: 'telepatyczna',
    vision: 'wizja',
    paralysed: 'paraliż',
    frightened: 'strach',
    rooted: 'ukorzenienie',
    crippled: 'okaleczenie',
    bleeding: 'krwotok',
    dizzy: 'zawroty',
    invisible: 'niewidzialność',
  },
} satisfies Translation<typeof en, 'pl'>;
