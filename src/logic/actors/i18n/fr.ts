// fr 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 fr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Char: {
    name: 'ennemi',
    youMissed: 'Votre attaque échoue. {enemy} : {verb}',
    smbMissed: '{attacker} : attaque manquée. {enemy} : {verb}',
    outOfParalysis: '{name} : la douleur dissipe la paralysie',
    hit: '{attacker} contre {defender} : touché !',
    kill: '{name} vous a tué...',
    defeat: 'Victoire : {attacker} contre {defender}',
    dodged: 'esquivé',
    poisoned: 'empoisonné',
    amok: 'folie furieuse',
    slowed: 'ralenti',
    mind: 'esprit',
    vision: 'vision',
    paralysed: 'paralysé',
    frightened: 'effrayé',
    rooted: 'enraciné',
    crippled: 'ralenti',
    bleeding: 'saignement',
    dizzy: 'étourdi',
    invisible: 'invisible',
  },
} satisfies Translation<typeof en, 'fr'>;
