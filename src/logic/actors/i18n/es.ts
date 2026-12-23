// es 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 es.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Char: {
    name: 'enemigo',
    youMissed: '{enemy} {verb} tu ataque',
    smbMissed: '{enemy} {verb} el ataque de {attacker}',
    outOfParalysis: 'El dolor sacó a {name} de la parálisis',
    hit: '{attacker} golpea a {defender}',
    kill: '{name} te ha matado...',
    defeat: '{attacker} derrotó a {defender}',
    dodged: 'esquivado',
    poisoned: 'envenenado',
    amok: 'locura',
    slowed: 'ralentizado',
    mind: 'mente',
    vision: 'visión',
    paralysed: 'paralizado',
    frightened: 'asustado',
    rooted: 'enraizado',
    crippled: 'lisiado',
    bleeding: 'sangrando',
    dizzy: 'mareado',
    invisible: 'invisible',
  },
} satisfies Translation<typeof en, 'es'>;
