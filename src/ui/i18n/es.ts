// es 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 es.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ActionLabel: {
    drink: 'BEBER',
    drop: 'SOLTAR',
    throw: 'LANZAR',
    endTheGame: 'TERMINAR LA PARTIDA',
    apply: 'APLICAR',
    equip: 'EQUIPAR',
    unequip: 'DESEQUIPAR',
    shatter: 'ROMPER',
    set: 'COLOCAR',
    return: 'REGRESAR',
    read: 'LEER',
    light: 'ENCENDER',
    spectralBlades: 'CUCHILLAS ESPECTRALES',
    moltenEarth: 'TIERRA FUNDIDA',
    smokeBomb: 'BOMBA DE HUMO',
    heroicLeap: 'SALTO HEROICO',
    open: 'ABRIR',
    eat: 'COMER',
    mine: 'EXTRAER',
    zap: 'DISPARAR',
    disenchant: 'DESENCANTAR',
    reforge: 'REFORJAR',
    plant: 'PLANTAR',
  },
} satisfies Translation<typeof en, 'es'>;
