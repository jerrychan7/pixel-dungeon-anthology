// ja 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 ja.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Char: {
    name: '敵',
    youMissed: '{enemy} {verb}あなたの攻撃',
    smbMissed: '{enemy} {verb} {attacker} の攻撃',
    outOfParalysis: '痛みが{name}を麻痺から解き放った',
    hit: '{attacker} は {defender} を攻撃した',
    kill: '{name}に殺された…',
    defeat: '{attacker} は {defender} を倒した',
    dodged: '避けた',
    poisoned: '毒',
    amok: '熱狂',
    slowed: 'スロー',
    mind: '精神',
    vision: '透視',
    paralysed: '麻痺',
    frightened: '恐怖',
    rooted: '束縛',
    crippled: '大怪我',
    bleeding: '流血',
    dizzy: '目眩',
    invisible: '不可視',
  },
} satisfies Translation<typeof en, 'ja'>;
