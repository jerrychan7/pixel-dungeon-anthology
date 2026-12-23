// Bahasa Melayu（马来语）。取自 pd.ignore 下的 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 ms.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Char: {
    name: 'raksasa',
    youMissed: '{enemy} {verb} serangan anda',
    smbMissed: '{enemy} {verb} serangan {attacker}',
    outOfParalysis: 'Kesakitan menyentak {name} daripada kelumpuhan',
    hit: '{attacker} memukul {defender}',
    kill: '{name} telah membunuh anda...',
    defeat: '{attacker} menewaskan {defender}',
    dodged: 'mengelak',
    poisoned: 'diracun',
    amok: 'Mengamok',
    slowed: 'menjadi lembab',
    mind: 'minda',
    vision: 'penglihatan',
    paralysed: 'lumpuh',
    frightened: 'ketakutan',
    rooted: 'diakarkan',
    crippled: 'tempang',
    bleeding: 'berdarah',
    dizzy: 'pening',
    invisible: 'halimunan',
  },
} satisfies Translation<typeof en, 'ms'>;
