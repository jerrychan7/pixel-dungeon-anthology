// Esperanto。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）（均为 GPLv3）。
// 每一条取自哪里见同目录的 eo.sources.ts。2026-12-24 整理。
// 来源里没有的条目是自译，未经母语者审校；改过旧译文的地方见出处。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Char: {
    name: 'monstro',
    youMissed: 'Vi → {enemy}: maltrafo ({verb})',
    smbMissed: '{attacker} → {enemy}: maltrafo ({verb})',
    outOfParalysis: '{name}: la doloro rompis la paralizon',
    hit: '{attacker} → {defender}: trafo',
    kill: '{name} mortigis vin…',
    defeat: '{attacker} → {defender}: venko',
    dodged: 'evitite',
    poisoned: 'venenita',
    amok: 'murdemo',
    slowed: 'malrapidigata',
    mind: 'menso',
    vision: 'vido',
    paralysed: 'paralizita',
    frightened: 'timigita',
    rooted: 'enradikigita',
    crippled: 'kripligita',
    bleeding: 'sangadanta',
    dizzy: 'kapturniĝo',
    invisible: 'nevidebla',
  },
} satisfies Translation<typeof en, 'eo'>;
