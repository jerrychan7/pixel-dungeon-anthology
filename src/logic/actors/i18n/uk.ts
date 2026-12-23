// uk 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 uk.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Char: {
    name: 'монстр',
    youMissed: 'Промах! {enemy}: {verb}',
    smbMissed: '{attacker} хибить. {enemy}: {verb}',
    outOfParalysis: '{name}: біль знімає параліч',
    hit: '{attacker} влучає. Ціль: {defender}',
    kill: '{name}: ось хто тебе вбиває...',
    defeat: '{attacker} перемагає! Переможений противник: {defender}',
    dodged: 'ухиляння',
    poisoned: 'отруєння',
    amok: 'шаленство',
    slowed: 'уповільнення',
    mind: 'ментальний',
    vision: 'зір',
    paralysed: 'параліч',
    frightened: 'страх',
    rooted: 'укорінення',
    crippled: 'каліцтво',
    bleeding: 'кровотеча',
    dizzy: 'запаморочення',
    invisible: 'невидимість',
  },
} satisfies Translation<typeof en, 'uk'>;
