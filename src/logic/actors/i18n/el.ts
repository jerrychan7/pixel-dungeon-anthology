// Ελληνικά。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 el.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Char: {
    name: 'τέρας',
    youMissed: '{enemy}: {verb} της επίθεσής σου',
    smbMissed: '{enemy}: {verb} της επίθεσης από: {attacker}',
    outOfParalysis: 'Ο πόνος έβγαλε από την παράλυση: {name}',
    hit: 'Χτύπημα: {attacker} → {defender}',
    kill: 'Εξοντώθηκες από: {name}...',
    defeat: 'Ήττα: {defender} (νικητής: {attacker})',
    dodged: 'αποφυγή',
    poisoned: 'δηλητηρίαση',
    amok: 'αμόκ',
    slowed: 'επιβράδυνση',
    mind: 'νοητική',
    vision: 'όραση',
    paralysed: 'παράλυση',
    frightened: 'τρομοκράτηση',
    rooted: 'ρίζωμα',
    crippled: 'σακάτεμα',
    bleeding: 'αιμορραγία',
    dizzy: 'ζαλάδα',
    invisible: 'αορατότητα',
  },
} satisfies Translation<typeof en, 'el'>;
