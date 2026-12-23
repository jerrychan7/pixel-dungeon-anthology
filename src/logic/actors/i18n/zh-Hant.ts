// zh-Hant 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 zh-Hant.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Char: {
    name: '怪物',
    youMissed: '{enemy} {verb}了您的攻擊',
    smbMissed: '{enemy}{verb}了{attacker} 的攻擊',
    outOfParalysis: '疼痛使{name}的麻痺解除了',
    hit: '{attacker}攻擊了{defender}',
    kill: '{name}殺害了你……',
    defeat: '{attacker}擊殺了{defender}',
    dodged: '閃避',
    poisoned: '中毒',
    amok: '狂亂',
    slowed: '遲緩',
    mind: '全視',
    vision: '意象',
    paralysed: '麻痹',
    frightened: '恐懼',
    rooted: '束縛',
    crippled: '殘廢',
    bleeding: '流血',
    dizzy: '眩暈',
    invisible: '隱形',
  },
} satisfies Translation<typeof en, 'zh-Hant'>;
