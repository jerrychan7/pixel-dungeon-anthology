// de 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 de.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ActionLabel: {
    drink: 'TRINKEN',
    drop: 'FALLEN LASSEN',
    throw: 'WERFEN',
    endTheGame: 'SPIEL BEENDEN',
    apply: 'ANWENDEN',
    equip: 'AUSRÜSTEN',
    unequip: 'ABLEGEN',
    shatter: 'ZERSCHMETTERN',
    set: 'FESTLEGEN',
    return: 'RÜCKKEHR',
    read: 'LESEN',
    light: 'ENTZÜNDEN',
    spectralBlades: 'GEISTER KLINGEN',
    moltenEarth: 'GESCHMOLZENE ERDE',
    smokeBomb: 'RAUCHBOMBE',
    heroicLeap: 'HELDENHAFTER SPRUNG',
    open: 'ÖFFNEN',
    eat: 'ESSEN',
    mine: 'ABBAUEN',
    zap: 'FEUERN',
    disenchant: 'ENTZAUBERN',
    reforge: 'WIEDERVERWERTEN',
    plant: 'PFLANZEN',
  },
} satisfies Translation<typeof en, 'de'>;
