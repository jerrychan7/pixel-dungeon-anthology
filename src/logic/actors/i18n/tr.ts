// Türkçe。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 tr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Char: {
    name: 'canavar',
    youMissed: '{enemy} saldırını boşa çıkardı ({verb})',
    smbMissed: '{attacker} saldırısı boşa gitti ({enemy}: {verb})',
    outOfParalysis: 'Acı felci çözdü ({name})',
    hit: 'İsabet! Saldıran: {attacker}, hedef: {defender}',
    kill: '{name} seni öldürdü...',
    defeat: 'Yenen: {attacker}, yenilen: {defender}',
    dodged: 'sıyrılma',
    poisoned: 'zehirlenmiş',
    amok: 'cinnet',
    slowed: 'yavaşlamış',
    mind: 'zihin',
    vision: 'görüş',
    paralysed: 'felç olmuş',
    frightened: 'korkmuş',
    rooted: 'köklenmiş',
    crippled: 'sakatlanmış',
    bleeding: 'kanama',
    dizzy: 'sersem',
    invisible: 'görünmez',
  },
} satisfies Translation<typeof en, 'tr'>;
