// pt-BR 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 pt-BR.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ActionLabel: {
    drink: 'BEBER',
    drop: 'DESCARTAR',
    throw: 'JOGAR',
    endTheGame: 'TERMINAR O JOGO',
    apply: 'APLICAR',
    equip: 'EQUIPAR',
    unequip: 'DESEQUIPAR',
    shatter: 'QUEBRAR',
    set: 'ATIVAR',
    return: 'RETORNAR',
    read: 'LER',
    light: 'ACENDER',
    spectralBlades: 'SPECTRO DE BLADES',
    moltenEarth: 'TERRA DERRETIDA',
    smokeBomb: 'BOMBA DE FUMAÇA',
    heroicLeap: 'SALTO HERÓICO',
    open: 'ABRIR',
    eat: 'COMER',
    mine: 'MINERAR',
    zap: 'ATIRAR',
    disenchant: 'DESENCANTAR',
    reforge: 'REFORJAR',
    plant: 'PLANTAR',
  },
} satisfies Translation<typeof en, 'pt-BR'>;
