// ru 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 ru.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Char: {
    name: 'монстр',
    youMissed: 'Ты → {enemy}: мимо ({verb})',
    smbMissed: '{attacker} → {enemy}: мимо ({verb})',
    outOfParalysis: '{name}: боль снимает паралич',
    hit: '{attacker} → {defender}: удар',
    kill: '{name} убивает тебя...',
    defeat: '{attacker} → {defender}: смертельный удар',
    dodged: 'уклонение',
    poisoned: 'отравлен',
    amok: 'буйство',
    slowed: 'замедлен',
    mind: 'ясно',
    vision: 'видение',
    paralysed: 'парализован',
    frightened: 'испуган',
    rooted: 'укоренён',
    crippled: 'покалечен',
    bleeding: 'кровотечение',
    dizzy: 'ошеломлён',
    invisible: 'невидим',
  },
} satisfies Translation<typeof en, 'ru'>;
