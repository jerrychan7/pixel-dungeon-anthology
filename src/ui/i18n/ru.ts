// ru 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 ru.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ActionLabel: {
    drink: 'ВЫПИТЬ',
    drop: 'ВЫЛОЖИТЬ',
    throw: 'БРОСИТЬ',
    endTheGame: 'ЗАКОНЧИТЬ ИГРУ',
    apply: 'ПРИМЕНИТЬ',
    equip: 'НАДЕТЬ',
    unequip: 'СНЯТЬ',
    shatter: 'РАЗБИТЬ',
    set: 'УСТАНОВИТЬ',
    return: 'ВЕРНУТЬСЯ',
    read: 'ЧИТАТЬ',
    light: 'ЗАЖЕЧЬ',
    spectralBlades: 'ПРИЗРАЧНЫЕ КЛИНКИ',
    moltenEarth: 'РАСПЛАВЛЕННАЯ ЗЕМЛЯ',
    smokeBomb: 'ДЫМОВАЯ ШАШКА',
    heroicLeap: 'БОГАТЫРСКИЙ РЫВОК',
    open: 'ОТКРЫТЬ',
    eat: 'СЪЕСТЬ',
    mine: 'ДОБЫВАТЬ',
    zap: 'ИСПОЛЬЗОВАТЬ',
    disenchant: 'РАЗВОПЛОТИТЬ',
    reforge: 'ПЕРЕКОВАТЬ',
    plant: 'ПОСАДИТЬ',
  },
} satisfies Translation<typeof en, 'ru'>;
