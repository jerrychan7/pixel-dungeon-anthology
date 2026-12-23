// עברית。取用次序：remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 he.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Char: {
    name: 'מפלצת',
    youMissed: '{enemy}: {verb} מול ההתקפה שלך',
    smbMissed: '{enemy}: {verb} מול ההתקפה של {attacker}',
    outOfParalysis: 'הכאב חילץ משיתוק: {name}',
    hit: 'התוקף: {attacker}, הנפגע: {defender}',
    kill: 'מתת מידי {name}...',
    defeat: 'המנצח: {attacker}, המובס: {defender}',
    dodged: 'התחמקות',
    poisoned: 'מורעל',
    amok: 'טירוף',
    slowed: 'מואט',
    mind: 'תודעה',
    vision: 'ראייה',
    paralysed: 'משותק',
    frightened: 'מבוהל',
    rooted: 'מושרש',
    crippled: 'צליעה',
    bleeding: 'מדמם',
    dizzy: 'מסוחרר',
    invisible: 'בלתי נראה',
  },
} satisfies Translation<typeof en, 'he'>;
