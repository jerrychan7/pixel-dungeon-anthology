// Italiano。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 it.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Char: {
    name: 'mostro',
    youMissed:
      '{enemy}: il tuo attacco è stato {verb} !con il verbo al participio la frase inglese non regge',
    smbMissed: '{enemy}: attacco di {attacker} {verb}',
    outOfParalysis: '{name}: il dolore interrompe la paralisi',
    hit: '{attacker} colpisce {defender}',
    kill: '{name} ti ha ucciso...',
    defeat: '{attacker} ha sconfitto {defender}',
    dodged: 'schivato',
    poisoned: 'avvelenato',
    amok: 'frenesia',
    slowed: 'rallentato',
    mind: 'mente',
    vision: 'visione',
    paralysed: 'paralizzato',
    frightened: 'terrorizzato',
    rooted: 'radicato',
    crippled: 'azzoppato',
    bleeding: 'sanguinante',
    dizzy: 'stordito',
    invisible: 'invisibile',
  },
} satisfies Translation<typeof en, 'it'>;
