// zh-Hans 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 zh-Hans.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Char: {
    name: '怪物',
    youMissed: '{enemy}{verb}了你的攻击',
    smbMissed: '{enemy}{verb}了{attacker}的攻击',
    outOfParalysis: '疼痛使{name}从麻痹中解脱出来。',
    hit: '{attacker}攻击了{defender}',
    kill: '{name}杀害了你....',
    defeat: '{attacker}击败了{defender}。',
    dodged: '闪避',
    poisoned: '中毒',
    amok: '狂乱',
    slowed: '迟缓',
    mind: '意念',
    vision: '全视',
    paralysed: '麻痹',
    frightened: '恐惧',
    rooted: '缠绕',
    crippled: '残废',
    bleeding: '流血',
    dizzy: '眩晕',
    invisible: '隐形',
  },
} satisfies Translation<typeof en, 'zh-Hans'>;
