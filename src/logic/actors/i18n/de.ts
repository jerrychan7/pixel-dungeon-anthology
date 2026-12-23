// de 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 de.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Char: {
    name: 'Monster',
    youMissed: 'Angriff erfolglos. {enemy}: {verb}',
    smbMissed: '{attacker}: Angriff erfolglos. {enemy}: {verb}',
    outOfParalysis: '{name}: Der Schmerz hat die Lähmung gelöst',
    hit: '{defender} getroffen! Angreifer: {attacker}',
    kill: '{name} hat dich getötet...',
    defeat: '{defender} besiegt! Sieger: {attacker}',
    dodged: 'ausgewichen',
    poisoned: 'vergiftet',
    amok: 'Amok',
    slowed: 'verlangsamt',
    mind: 'Geist',
    vision: 'Vision',
    paralysed: 'gelähmt',
    frightened: 'verängstigt',
    rooted: 'verwurzelt',
    crippled: 'verkrüppelt',
    bleeding: 'blutend',
    dizzy: 'verwirrt',
    invisible: 'unsichtbar',
  },
} satisfies Translation<typeof en, 'de'>;
