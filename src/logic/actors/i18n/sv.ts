// 瑞典语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 sv.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Char: {
    name: 'monster',
    youMissed: 'Din attack misslyckades. {enemy}: {verb}',
    smbMissed: 'Attacken misslyckades ({attacker}). {enemy}: {verb}',
    outOfParalysis: '{name}: smärtan bröt förlamningen',
    hit: 'Träff! Angripare: {attacker}, mål: {defender}',
    kill: 'Dödad av: {name}…',
    defeat: 'Seger! Segrare: {attacker}, besegrad: {defender}',
    dodged: 'undvek',
    poisoned: 'förgiftad',
    amok: 'amok',
    slowed: 'saktad',
    mind: 'sinne',
    vision: 'syn',
    paralysed: 'förlamad',
    frightened: 'skrämd',
    rooted: 'fastrotad',
    crippled: 'lemlästad',
    bleeding: 'blöder',
    dizzy: 'yr',
    invisible: 'osynlig',
  },
} satisfies Translation<typeof en, 'sv'>;
