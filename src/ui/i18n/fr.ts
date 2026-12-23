// fr 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 fr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ActionLabel: {
    drink: 'BOIRE',
    drop: 'POSER',
    throw: 'LANCER',
    endTheGame: 'FIN DU JEU',
    apply: 'APPLIQUER',
    equip: 'ÉQUIPER',
    unequip: 'DÉSÉQUIPER',
    shatter: 'BRISER',
    set: 'FIXER',
    return: 'RETOURNER',
    read: 'LIRE',
    light: 'ALLUMER',
    spectralBlades: 'LAMES SPECTRALES',
    moltenEarth: 'LAVE EN FUSION',
    smokeBomb: 'BOMBE DE FUMEE',
    heroicLeap: 'BOND HEROIQUE',
    open: 'OUVRIR',
    eat: 'MANGER',
    mine: 'MINER',
    zap: 'UTILISER',
    disenchant: 'DÉSENCHANTER',
    reforge: 'REFORGER',
    plant: 'PLANTER',
  },
} satisfies Translation<typeof en, 'fr'>;
