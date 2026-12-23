// Bahasa Indonesia（印尼语）。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 id.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Char: {
    name: 'monster',
    youMissed: '{enemy} {verb}, seranganmu meleset',
    smbMissed: '{enemy} {verb}, serangan {attacker} meleset',
    outOfParalysis: 'Rasa sakit menyentakkan {name} dari kelumpuhan',
    hit: '{attacker} mengenai {defender}',
    kill: '{name} membunuhmu...',
    defeat: '{attacker} mengalahkan {defender}',
    dodged: 'menghindar',
    poisoned: 'keracunan',
    amok: 'amuk',
    slowed: 'melambat',
    mind: 'batin',
    vision: 'penglihatan',
    paralysed: 'lumpuh',
    frightened: 'ketakutan',
    rooted: 'terjerat',
    crippled: 'pincang',
    bleeding: 'berdarah',
    dizzy: 'pusing',
    invisible: 'tak terlihat',
  },
} satisfies Translation<typeof en, 'id'>;
