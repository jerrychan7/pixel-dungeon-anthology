// pt-BR 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 pt-BR.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Char: {
    name: 'criatura',
    youMissed: '{enemy} {verb} seu ataque',
    smbMissed: '{enemy} {verb} o ataque de {attacker}',
    outOfParalysis: '{name}: a dor rompeu a paralisia',
    hit: '{attacker} bateu em {defender}',
    kill: '{name} matou você...',
    defeat: '{attacker} derrotou {defender}',
    dodged: 'desviou',
    poisoned: 'envenenado',
    amok: 'cólera',
    slowed: 'lentidão',
    mind: 'visão',
    vision: 'visão',
    paralysed: 'paralisado',
    frightened: 'assustado',
    rooted: 'enraizado',
    crippled: 'aleijado',
    bleeding: 'sangrando',
    dizzy: 'confuso',
    invisible: 'invisível',
  },
} satisfies Translation<typeof en, 'pt-BR'>;
