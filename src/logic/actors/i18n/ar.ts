// العربية。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 ar.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Char: {
    name: 'وحش',
    youMissed: 'هجومك على {enemy}: {verb}',
    smbMissed: 'المهاجم: {attacker}، {enemy}: {verb}',
    outOfParalysis: '{name}: زال الشلل بفعل الألم',
    hit: 'المهاجم: {attacker}، المصاب: {defender}',
    kill: 'لقيت حتفك على يد {name}...',
    defeat: 'المنتصر: {attacker}، المهزوم: {defender}',
    dodged: 'تفادٍ',
    poisoned: 'تسمم',
    amok: 'هياج',
    slowed: 'تباطؤ',
    mind: 'عقل',
    vision: 'رؤية',
    paralysed: 'شلل',
    frightened: 'رعب',
    rooted: 'تقيّد',
    crippled: 'عرج',
    bleeding: 'نزيف',
    dizzy: 'دوار',
    invisible: 'اختفاء',
  },
} satisfies Translation<typeof en, 'ar'>;
